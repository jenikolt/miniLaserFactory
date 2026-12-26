// Лист в работе: заготовка → каркас, выпадающие обрезки, светящийся и остывающий шов; прогиб на кране, смятие в ломе.
import * as THREE from 'three';
import { COUPON, SHEET } from '../core/layout';
import { rng } from '../core/anim';
import type { Ctx, SheetSpec } from '../core/types';
import type { Item, Plan, Pt, Shape } from '../game/schema';
/** Толщина листа в сцене: чуть больше настоящей, чтобы 1 и 10 мм различались глазом. */
export const thick = (t: number) => 0.01 + t * 0.0042;
type Ring = new () => THREE.Path;
export function poly<T extends THREE.Path>(pts: Pt[], S: new () => T): T {
  const s = new S();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}
const ext = (s: THREE.Shape, d: number) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
export function partGeometry(p: Shape, d: number) {
  const s = poly(p.outline, THREE.Shape);
  s.holes.push(...p.holes.map(h => poly(h, THREE.Path as Ring)));
  return ext(s, d);
}
/** Прямоугольник с частыми точками по краю: каркас гнётся плавно. */
function rim(w: number, h: number, step: number): Pt[] {
  const out: Pt[] = [],
    side = (x0: number, y0: number, x1: number, y1: number) => {
      const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / step));
      for (let i = 0; i < n; i++) out.push([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]);
    };
  side(-w / 2, -h / 2, w / 2, -h / 2);
  side(w / 2, -h / 2, w / 2, h / 2);
  side(w / 2, h / 2, -w / 2, h / 2);
  side(-w / 2, h / 2, -w / 2, -h / 2);
  return out;
}
interface Fall {
  part: number;
  hole: number;
  v: number;
  z: number;
}
const M = new THREE.Matrix4();
export class Plate {
  /** Начало в середине нижней грани, местная ось Z — вверх. */
  readonly root = new THREE.Group();
  readonly w: number;
  readonly h: number;
  readonly d: number;
  readonly mat: THREE.Material;
  /** Смещение от середины стола (купон). */
  ox = 0;
  oy = 0;
  items: Item[] = [];
  plan: Plan | null = null;
  through = true;
  private body: THREE.Mesh;
  private base: Float32Array;
  private slugs: THREE.InstancedMesh[] = [];
  private kerf: THREE.Mesh | null = null;
  private ranges: [number, number][][] = [];
  private u = { uT: { value: -1 }, uBurn: { value: 0.2 }, uRest: { value: 0 }, uFrom: { value: 0 } };
  private falling: Fall[] = [];
  private seg = 0;
  private fresh = false;
  constructor(
    ctx: Ctx,
    readonly spec: SheetSpec,
    readonly coupon = false,
  ) {
    const s = coupon ? COUPON : SHEET;
    this.w = s.w;
    this.h = s.h;
    this.d = thick(spec.t);
    this.mat = ctx.mats.sheet(spec.mat);
    this.root.userData.dynamic = true;
    this.root.rotation.x = -Math.PI / 2;
    const g = new THREE.BoxGeometry(s.w, s.h, this.d, coupon ? 1 : 26, coupon ? 1 : 14, 1).translate(0, 0, this.d / 2),
      p = g.attributes.position,
      uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getY(i));
    this.body = this.solid(g);
    this.base = (p.array as Float32Array).slice();
  }
  private solid(g: THREE.BufferGeometry) {
    const m = new THREE.Mesh(g, this.mat);
    m.castShadow = m.receiveShadow = true;
    this.root.add(m);
    return m;
  }
  get cut() {
    return this.plan !== null;
  }
  /** Заготовка превращается в каркас; детали хранит Batch, здесь — отверстия под них, обрезки и шов. */
  prepare(shape: Shape, items: Item[], plan: Plan, burn: number, through: boolean) {
    this.reset();
    this.plan = plan;
    this.items = items;
    this.through = through;
    this.body.geometry.dispose();
    this.body.removeFromParent();
    const s = poly(rim(this.w, this.h, this.coupon ? 9 : 0.1), THREE.Shape);
    for (const i of items)
      s.holes.push(
        poly(
          shape.outline.map(([x, y]): Pt => [x + i.x, y + i.y]),
          THREE.Path as Ring,
        ),
      );
    this.body = this.solid(ext(s, this.d));
    this.base = (this.body.geometry.attributes.position.array as Float32Array).slice();
    this.slugs = shape.holes.map(c => {
      const m = new THREE.InstancedMesh(ext(poly(c, THREE.Shape), this.d), this.mat, items.length);
      m.receiveShadow = true;
      m.frustumCulled = false;
      items.forEach((it, i) => m.setMatrixAt(i, M.makeTranslation(it.x, it.y, 0)));
      this.root.add(m);
      return m;
    });
    this.kerf = this.ribbon(plan, items.length);
    this.u.uBurn.value = burn;
    this.root.add(this.kerf);
  }
  private reset() {
    for (const m of this.slugs) {
      m.removeFromParent();
      m.geometry.dispose();
      m.dispose();
    }
    if (this.kerf) {
      this.kerf.removeFromParent();
      this.kerf.geometry.dispose();
      (this.kerf.material as THREE.Material).dispose();
    }
    this.slugs = [];
    this.kerf = null;
    this.falling = [];
    this.seg = 0;
    this.u.uT.value = -1;
    this.u.uRest.value = this.u.uFrom.value = 0;
  }
  /** Лента вдоль траектории: по времени реза шейдер открывает её и остужает. */
  private ribbon(plan: Plan, parts: number) {
    const W = 0.034,
      P: number[] = [],
      S: number[] = [],
      T: number[] = [],
      I: number[] = [],
      z = this.d + 0.0016;
    this.ranges = Array.from({ length: parts }, () => []);
    for (const s of plan.segs) {
      if (s.k !== 'cut') continue;
      const p = s.pts,
        n = p.length,
        b = P.length / 3,
        L = s.cum[n - 1] || 1;
      for (let i = 0; i < n; i++) {
        const a = p[Math.max(0, i - 1)],
          c = p[Math.min(n - 1, i + 1)],
          l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1,
          x = (c[0] - a[0]) / l,
          y = (c[1] - a[1]) / l,
          t = s.t0 + (s.t1 - s.t0) * (s.cum[i] / L);
        for (const q of [-1, 1]) {
          P.push(p[i][0] - y * W * q, p[i][1] + x * W * q, z);
          S.push(q);
          T.push(t);
        }
        if (i) {
          const k = b + i * 2;
          I.push(k - 2, k - 1, k, k, k - 1, k + 1);
        }
      }
      this.ranges[s.part]?.push([b * 3, P.length]);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 1));
    g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 1));
    g.setIndex(I);
    const m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        uniforms: this.u,
        transparent: true,
        depthWrite: false,
        premultipliedAlpha: true,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        vertexShader:
          'attribute float aS,aT; varying float vS,vT; void main(){ vS=aS; vT=aT; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: `uniform float uT,uBurn,uRest,uFrom; varying float vS,vT; void main(){
          float age=uT-vT; if(age<0.) discard; if(vT<uFrom) age+=uRest;
          float s=abs(vS), hot=exp(-age*1.5), core=1.-smoothstep(.1,.2,s), halo=pow(1.-s,2.);
          vec3 h=mix(vec3(1.,.2,.02),vec3(1.,.8,.45),hot)*hot;
          float a=clamp(core*.88+halo*uBurn*.75,0.,1.);
          vec3 burn=mix(vec3(.02,.018,.02),vec3(.09,.05,.07),halo*uBurn);
          gl_FragColor=vec4(burn*a+h*(core*3.2+halo*.9),a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      }),
    );
    m.frustumCulled = false;
    m.renderOrder = 2;
    return m;
  }
  /** Продвинуть рез до момента t; cut(i) — деталь i отделилась. */
  advance(t: number, cut: (i: number) => void): ('slug' | 'part')[] {
    const out: ('slug' | 'part')[] = [];
    if (!this.plan) return out;
    if (t < this.u.uT.value) this.seg = 0;
    this.u.uT.value = t;
    this.fresh = true;
    const S = this.plan.segs;
    while (this.seg < S.length && S[this.seg].t1 <= t + 1e-6) {
      const s = S[this.seg++];
      if (s.k !== 'cut' || !this.through) continue;
      if (s.hole >= 0) this.falling.push({ part: s.part, hole: s.hole, v: 0, z: 0 });
      else cut(s.part);
      out.push(s.hole >= 0 ? 'slug' : 'part');
    }
    return out;
  }
  /** Деталь забрали: гасим её отрезок шва, чтобы он не висел в воздухе. */
  release(i: number) {
    if (!this.kerf || !this.ranges[i]) return;
    const a = this.kerf.geometry.attributes.position as THREE.BufferAttribute;
    for (const [f, t] of this.ranges[i]) (a.array as Float32Array).fill(0, f, t);
    a.needsUpdate = true;
  }
  /** Точка листа под изгибом: края между присосками свисают. */
  private sag(x: number, y: number, k: number) {
    const ax = Math.max(0, Math.abs(x) - 0.95),
      ay = Math.max(0, Math.abs(y) - 0.42);
    return -k * (ax * ax * 0.85 + ay * ay * 0.7 + 0.01 * (1 - Math.cos(x * 5.7)));
  }
  private bent = 0;
  /** Прогиб 0..1. */
  bend(k: number) {
    if (Math.abs(k - this.bent) < 0.002) return;
    this.bent = k;
    const p = this.body.geometry.attributes.position as THREE.BufferAttribute,
      a = p.array as Float32Array,
      b = this.base;
    for (let i = 0; i < a.length; i += 3) a[i + 2] = b[i + 2] + this.sag(b[i], b[i + 1], k);
    p.needsUpdate = true;
    if (this.kerf) this.kerf.visible = Math.abs(k) < 0.05 && this.kerf.visible;
  }
  /** Каркас упал в контейнер: сминается. k 0..1; сид делает каждый каркас своим. */
  crumple(k: number, seed: number) {
    const r = rng(seed),
      f = Array.from({ length: 5 }, () => [2 + r() * 5, 2 + r() * 5, r() * 6.3, 0.02 + r() * 0.035]),
      p = this.body.geometry.attributes.position as THREE.BufferAttribute,
      a = p.array as Float32Array,
      b = this.base;
    if (this.kerf) this.kerf.visible = false;
    for (let i = 0; i < a.length; i += 3) {
      const x = b[i],
        y = b[i + 1];
      let z = 0;
      for (const [u, v, ph, h] of f) z += Math.sin(x * u + y * v + ph) * h;
      a[i] = x * (1 - 0.06 * k) + z * 0.12 * k;
      a[i + 1] = y * (1 - 0.13 * k);
      a[i + 2] = b[i + 2] + (z + 0.1) * k;
    }
    p.needsUpdate = true;
    if (k >= 1) this.body.geometry.computeVertexNormals();
  }
  update(dt: number) {
    // рез стоит — шов продолжает остывать
    if (this.fresh) {
      this.fresh = false;
      if (this.u.uRest.value > 0 && this.u.uT.value - this.u.uFrom.value > 5) this.u.uRest.value = 0;
    } else if (this.u.uT.value >= 0 && this.u.uRest.value < 20) {
      if (this.u.uFrom.value !== this.u.uT.value + 1e-4) this.u.uFrom.value = this.u.uT.value + 1e-4;
      this.u.uRest.value += dt;
    }
    if (!this.falling.length) return;
    let n = 0;
    for (const f of this.falling) {
      f.v += 6 * dt;
      f.z -= f.v * dt;
      const it = this.items[f.part],
        m = this.slugs[f.hole],
        end = f.z < -0.5;
      if (it && m) {
        M.makeTranslation(it.x, it.y, end ? -60 : f.z);
        m.setMatrixAt(f.part, M);
        m.instanceMatrix.needsUpdate = true;
      }
      if (!end) this.falling[n++] = f;
    }
    this.falling.length = n;
  }
  /** Обрезки больше не нужны (каркас уехал). */
  dropSlugs() {
    for (const m of this.slugs) m.visible = false;
  }
  dispose() {
    this.reset();
    this.root.removeFromParent();
    this.body.geometry.dispose();
  }
}
