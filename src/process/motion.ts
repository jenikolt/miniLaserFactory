// Экспонат «Портал» (модель x_motion): шестерня катится по рейке, каретка — по направляющим, ёмкостный датчик держит зазор над волной листа.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { Kit } from '../world/kit';
import { exhibit, meshes, swap } from './model';
import { bake } from '../core/bake';
import { damp } from '../core/anim';
import { additive, dim, dimTree, OUT, type Dim, type U } from './glsl';
import { glow } from './fx';
import { updateDims } from './source';

/** Радиус шестерни модели, рабочий зазор, середина и размах хода, место сопла относительно каретки. */
const R = 0.2387,
  GAP = 0.075,
  MID = -0.1,
  SPAN = 0.84,
  PX = 0.72,
  PZ = 0.62;
/** Волна листа; та же формула в шейдере. Лист рисуем свой: волна модели слишком мелкая для глаза. */
const wave = (x: number) => 0.285 + 0.045 * Math.sin(x * 2.7 + 0.6) + 0.014 * Math.sin(x * 6.1);
const WAVE = 'float wave(float x){ return .285+.045*sin(x*2.7+.6)+.014*sin(x*6.1); }';

export class MotionExhibit {
  root: THREE.Object3D;
  private dims: Dim[] = Array.from({ length: 4 }, dim);
  /** Едут вдоль рейки. */
  private riders: THREE.Object3D[];
  private pinion: THREE.Object3D;
  private probe: THREE.Object3D;
  private u: U = { uTip: { value: new THREE.Vector3() }, uT: { value: 0 }, uD: { value: 1 }, uErr: { value: 0 } };
  private ph = 0.9;
  private k = 0.5;
  private to = { k: 0.5, part: null as number | null };
  private h = 0.4;
  private bar: THREE.Mesh;
  private lamp = glow(0x66ffb0, 0.16);
  private col = new THREE.Color();
  constructor(ctx: Ctx) {
    const m = exhibit(ctx, 'x_motion'),
      root = (this.root = m.root),
      part = (n: string, i: number) => {
        const o = m.node(n);
        dimTree(o, this.dims[i]);
        return o;
      };
    // шестерня — латунь, рейка — светлая сталь: зацепление видно издалека
    swap(m.node('pinion'), 'steel', ctx.mats.get('brass'));
    swap(m.node('rackbar'), 'steel', ctx.mats.get('inox'));

    // лист модели — единственная стальная сетка вне узлов
    for (const q of meshes(root, 'steel')) if (!this.inNode(q, root)) q.visible = false;
    part('rackbar', 0);
    part('rail', 2);
    this.pinion = part('pinion', 1);
    this.probe = part('probe', 3);
    this.riders = [this.pinion, part('servo', 1), part('carriage', 2)];
    // волнистый лист
    const base = new THREE.Group(),
      b = new Kit(ctx, base),
      sheet = new THREE.PlaneGeometry(3.3, 0.46, 90, 1).rotateX(-Math.PI / 2),
      a = sheet.attributes.position,
      edge = new THREE.PlaneGeometry(3.3, 0.022, 90, 1),
      e = edge.attributes.position;
    for (let i = 0; i < a.count; i++) a.setY(i, wave(a.getX(i)));
    sheet.computeVertexNormals();
    for (let i = 0; i < e.count; i++) e.setXYZ(i, e.getX(i), wave(e.getX(i)) + e.getY(i) - 0.011, 0.23);
    b.geo(ctx.mats.sheet('inox'), sheet, [0, 0, PZ]);
    b.geo('zinc', edge, [0, 0, PZ]);
    root.add(base);
    bake(base);
    // поле датчика и столбик зазора
    this.bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 1, 0.022).translate(0, 0.5, 0),
      new THREE.MeshBasicMaterial({ color: 0x66ffb0 }),
    );
    root.add(this.field(), this.bar, this.lamp);
  }
  private inNode(q: THREE.Object3D, root: THREE.Object3D) {
    for (let o: THREE.Object3D | null = q; o && o !== root; o = o.parent)
      if (['rail', 'rackbar', 'carriage', 'pinion', 'servo', 'probe'].includes(o.name)) return true;
    return false;
  }
  /** Силовые линии от сопла к листу: ленты лицом к камере. */
  private field() {
    const n = 11,
      m = 14,
      P: number[] = [],
      I: number[] = [];
    for (let j = 0; j < n; j++)
      for (let i = 0; i <= m; i++) {
        P.push((j / (n - 1)) * 2 - 1, i / m, -1, (j / (n - 1)) * 2 - 1, i / m, 1);
        const k = P.length / 3 - 2;
        if (i) I.push(k - 2, k - 1, k, k, k - 1, k + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    const mesh = new THREE.Mesh(
      g,
      additive(
        this.u,
        /* glsl */ `uniform vec3 uTip; uniform float uT; varying float vS,vW,vJ; ${WAVE}
        vec3 line(float j,float s){ float w=j*(.03+.20*pow(s,1.3)+.03*sin(s*3.14)), y0=uTip.y+.02+.07*abs(j)*abs(j), x=uTip.x+w; float y=mix(y0,wave(x)+.004,s*s*(1.-.25*(1.-s))); return vec3(x,y,uTip.z+.035*(1.-abs(j))); }
        void main(){ float j=position.x,s=position.y; vS=s; vW=position.z; vJ=j; vec3 a=line(j,s),b=line(j,min(1.,s+.02)),c=line(j,max(0.,s-.02)); vec4 q=modelViewMatrix*vec4(a,1.); vec3 d=(modelViewMatrix*vec4(b-c,0.)).xyz; vec2 t=normalize(d.xy+1e-6); q.xy+=vec2(-t.y,t.x)*position.z*.0055; q.z+=.01; gl_Position=projectionMatrix*q; }`,
        /* glsl */ `uniform float uT,uD,uErr; varying float vS,vW,vJ; void main(){ float p=fract(vS*2.-uT*1.4+abs(vJ)*.5), a=(1.-vW*vW)*(.4+.9*smoothstep(.6,1.,p))*(1.-.45*abs(vJ)); vec3 c=mix(vec3(.12,.85,.6),vec3(1.,.55,.1),uErr); gl_FragColor=vec4(c*a*uD,0.); ${OUT} }`,
        THREE.DoubleSide,
      ),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 6;
    return mesh;
  }
  set(o: { k: number; part: number | null }) {
    this.to = { k: o.k, part: o.part };
  }
  update(dt: number) {
    const { u, to } = this;
    this.k = damp(this.k, to.k, 4, dt);
    this.ph += dt * this.k * 1.5;
    if (this.ph > Math.PI * 200) this.ph -= Math.PI * 200;
    const car = MID + Math.sin(this.ph) * SPAN,
      x = car + PX,
      want = wave(x) + GAP;
    this.h = damp(this.h, want, 16, dt);
    const gap = this.h - wave(x),
      err = Math.min(1, Math.abs(gap - GAP) / 0.03);
    for (const o of this.riders) o.position.x = car;
    this.pinion.rotation.z = -car / R;
    this.probe.position.set(x, this.h, PZ);
    u.uTip.value.set(x, this.h, PZ);
    u.uT.value = (u.uT.value + dt) % 1000;
    u.uErr.value = err;
    updateDims(this.dims, to.part, dt);
    u.uD.value = 0.25 + 0.75 * this.dims[3].value.x;
    this.bar.position.set(x + 0.2, wave(x + 0.2), PZ + 0.03);
    this.bar.scale.y = Math.max(0.002, this.h - wave(x + 0.2));
    this.col.setRGB(0.12 + 0.9 * err, 0.85 - 0.35 * err, 0.55 - 0.45 * err);
    (this.bar.material as THREE.MeshBasicMaterial).color.copy(this.col).multiplyScalar(0.3 + 0.7 * this.dims[3].value.x);
    this.lamp.position.set(x, this.h + 0.02, PZ + 0.05);
    this.lamp.material.color.copy(this.col);
    this.lamp.material.opacity = 0.35 * this.dims[3].value.x;
  }
}
