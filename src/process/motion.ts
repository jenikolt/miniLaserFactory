// Экспонат «Портал»: шестерня катится по рейке, каретка — по направляющим, ёмкостный датчик держит зазор над волной листа.
import * as THREE from 'three';
import type { Ctx, V3 } from '../core/types';
import { Kit } from '../world/kit';
import { bake } from '../core/bake';
import { damp } from '../core/anim';
import { additive, dim, dimTree, OUT, type Dim, type U } from './glsl';
import { glow } from './fx';
import { updateDims } from './source';

const TEETH = 18,
  /** Делительный радиус шестерни и шаг зубьев. */
  R = 0.17,
  PITCH = (Math.PI * 2 * R) / TEETH,
  RACK = 0.86,
  GAP = 0.085,
  SPAN = 1.12,
  HZ = 0.52;
/** Волна листа; та же формула в шейдере. */
const wave = (x: number) => 0.2 + 0.055 * Math.sin(x * 2.7 + 0.6) + 0.022 * Math.sin(x * 6.1);
const WAVE = 'float wave(float x){ return .2+.055*sin(x*2.7+.6)+.022*sin(x*6.1); }';

function gear() {
  const s = new THREE.Shape(),
    n = TEETH;
  for (let i = 0; i < n; i++)
    for (const [a, r] of [
      [-0.29, R - 0.018],
      [-0.13, R + 0.014],
      [0.13, R + 0.014],
      [0.29, R - 0.018],
    ]) {
      const an = ((i + a) / n) * Math.PI * 2;
      i || a > -0.29 ? s.lineTo(Math.cos(an) * r, Math.sin(an) * r) : s.moveTo(Math.cos(an) * r, Math.sin(an) * r);
    }
  s.closePath();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2,
      h = new THREE.Path();
    h.absarc(Math.cos(a) * 0.098, Math.sin(a) * 0.098, 0.025, 0, Math.PI * 2);
    s.holes.push(h);
  }
  return new THREE.ExtrudeGeometry(s, {
    depth: 0.09,
    bevelEnabled: true,
    bevelSize: 0.004,
    bevelThickness: 0.004,
    bevelSegments: 1,
    curveSegments: 10,
  });
}
export class MotionExhibit {
  root = new THREE.Group();
  private dims: Dim[] = Array.from({ length: 4 }, dim);
  private car = new THREE.Group();
  private pinion = new THREE.Group();
  private probe = new THREE.Group();
  private u: U = { uTip: { value: new THREE.Vector3() }, uT: { value: 0 }, uD: { value: 1 }, uErr: { value: 0 } };
  private ph = 0.9;
  private k = 0.5;
  private to = { k: 0.5, part: null as number | null };
  private h = 0.4;
  private bar: THREE.Mesh;
  private lamp = glow(0x66ffb0, 0.16);
  private col = new THREE.Color();
  constructor(ctx: Ctx) {
    const { root, car, pinion, probe } = this,
      base = new THREE.Group(),
      rack = new THREE.Group(),
      rail = new THREE.Group(),
      cars = new THREE.Group(),
      b = new Kit(ctx, base),
      r = new Kit(ctx, rack),
      l = new Kit(ctx, rail);
    for (const g of [root, rack, rail, car, cars, pinion, probe]) g.userData.dynamic = true;
    root.add(base, rack, rail, car);
    car.add(cars, pinion, probe);
    b.box('deep', [3.6, 0.07, 1.8], [0, 0, 0], { r: 0.025 });
    b.box('brass', [3.62, 0.014, 1.82], [0, 0.03, 0], { r: 0.005 });
    // балка портала на двух опорах
    b.box('vermil', [3.5, 0.3, 0.3], [0, 0.5, -0.2], { r: 0.025 });
    for (const x of [-1.6, 1.6]) {
      b.box('ivory', [0.2, 0.44, 0.42], [x, 0.07, -0.2], { r: 0.02 });
      b.box('dark', [0.3, 0.05, 0.52], [x, 0.065, -0.2], { r: 0.012 });
      b.box('dark', [0.06, 0.12, 0.2], [x * 1.05, 0.83, -0.12], { r: 0.01 });
    }
    // рейка зубьями вверх
    const RL = 3.3,
      n = Math.floor(RL / PITCH);
    r.box('steel', [RL, 0.06, 0.12], [0, RACK - 0.078, 0.02], { r: 0.004 });
    const tooth = new THREE.ExtrudeGeometry(
      new THREE.Shape(
        [
          [-0.29, -0.02],
          [0.29, -0.02],
          [0.13, 0.013],
          [-0.13, 0.013],
        ].map(p => new THREE.Vector2(p[0] * PITCH, p[1])),
      ),
      { depth: 0.12, bevelEnabled: false },
    ).translate(0, 0, -0.04);
    r.many(
      'steel',
      tooth,
      Array.from({ length: n }, (_, i) => ({ p: [(i - (n - 1) / 2) * PITCH, RACK, 0] as V3 })),
    );
    for (let i = 0; i < 9; i++) r.cyl('dark', [0.014, 0.014, 0.01, 8], [-1.5 + i * 0.375, RACK - 0.05, 0.08], { axis: 'z', cast: false });
    // направляющие на лицевой стороне балки
    for (const y of [0.55, 0.71]) {
      l.box('chrome', [3.4, 0.05, 0.035], [0, y, -0.05], { r: 0.008 });
      l.box('steel', [3.4, 0.022, 0.055], [0, y + 0.014, -0.028], { r: 0.004 });
      for (let i = 0; i < 12; i++) l.cyl('dark', [0.009, 0.009, 0.006, 8], [-1.6 + i * 0.29, y + 0.025, 0.0], { axis: 'z', cast: false });
    }
    // каретка: плита, четыре бачка на направляющих, серводвигатель
    const c = new Kit(ctx, cars);
    for (const x of [-0.17, 0.17]) for (const y of [0.55, 0.71]) c.box('green', [0.15, 0.085, 0.06], [x, y - 0.018, 0.0], { r: 0.008 });
    c.box('ivory', [0.56, 0.36, 0.04], [0, 0.46, 0.05], { r: 0.015 });
    c.box('ivory', [0.5, 0.05, 0.36], [0, 1.2, -0.13], { r: 0.012 });
    for (const s of [-0.23, 0.23]) c.box('ivory', [0.04, 0.42, 0.06], [s, 0.8, 0.0], { r: 0.01 });
    c.box('dark', [0.22, 0.22, 0.34], [0, RACK + R - 0.11, -0.44], { r: 0.02 });
    c.box('steel', [0.24, 0.24, 0.03], [0, RACK + R - 0.12, -0.11], { r: 0.01 });
    c.box('blue', [0.12, 0.05, 0.1], [0, RACK + R + 0.1, -0.5], { r: 0.012 });
    c.cyl('steel', [0.03, 0.03, 0.18, 14], [0, RACK + R, -0.1], { axis: 'z' });
    // стойка головы
    c.box('grey', [0.17, 0.5, 0.3], [0, 0.55, 0.19], { r: 0.015 });
    c.box('chrome', [0.03, 0.46, 0.02], [-0.05, 0.57, 0.345], { r: 0.004 });
    c.box('chrome', [0.03, 0.46, 0.02], [0.05, 0.57, 0.345], { r: 0.004 });
    c.pipe(
      'cable',
      [
        [0.18, 1.24, -0.1],
        [0.18, 1.42, -0.1],
        [0.0, 1.42, 0.3],
        [0.0, 1.1, 0.4],
      ],
      0.02,
      { bend: 0.12 },
    );
    // шестерня
    const p = new Kit(ctx, pinion);
    p.geo('brass', gear(), [0, 0, 0]);
    p.cyl('dark', [0.045, 0.045, 0.11, 20], [0, 0, 0], { axis: 'z' });
    p.box('chrome', [0.018, 0.05, 0.006], [0, 0.02, 0.108], { cast: false });
    p.cyl('vermil', [0.014, 0.014, 0.012, 12], [0, 0.14, 0.09], { axis: 'z', cast: false });
    pinion.position.set(0, RACK + R, 0.005);
    // голова с датчиком: кончик сопла в начале координат узла
    const q = new Kit(ctx, probe);
    q.box('dark', [0.13, 0.16, 0.05], [0, 0.4, -0.15], { r: 0.01 });
    q.cyl('ivory', [0.1, 0.1, 0.36, 28], [0, 0.3, 0], { r: 0.012 });
    q.cyl('vermil', [0.104, 0.104, 0.05, 28], [0, 0.42, 0], { r: 0.008 });
    q.cyl('plasticWhite', [0.088, 0.088, 0.03, 28], [0, 0.27, 0]);
    q.cyl('steel', [0.09, 0.08, 0.05, 28], [0, 0.22, 0], { r: 0.006 });
    q.cyl('copper', [0.075, 0.032, 0.14, 28], [0, 0.08, 0]);
    q.cyl('copper', [0.032, 0.024, 0.08, 24], [0, 0, 0]);
    q.cyl('cableYellow', [0.022, 0.022, 0.2, 12], [0, 0.65, 0]);
    probe.position.z = HZ;
    // волнистый лист
    const sheet = new THREE.PlaneGeometry(3.2, 0.62, 90, 1).rotateX(-Math.PI / 2),
      a = sheet.attributes.position;
    for (let i = 0; i < a.count; i++) a.setY(i, wave(a.getX(i)));
    sheet.computeVertexNormals();
    const edge = new THREE.PlaneGeometry(3.2, 0.025, 90, 1),
      e = edge.attributes.position;
    for (let i = 0; i < e.count; i++) e.setXYZ(i, e.getX(i), wave(e.getX(i)) + e.getY(i) - 0.0125, 0.31);
    b.geo(ctx.mats.sheet('inox'), sheet, [0, 0, HZ]);
    b.geo('steel', edge, [0, 0, HZ]);
    for (const x of [-1.35, -0.45, 0.45, 1.35]) b.box('iron', [0.03, wave(x) - 0.1, 0.5], [x, 0.07, HZ], { r: 0.005 });
    // поле датчика и столбик зазора
    root.add(this.field());
    this.bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 1, 0.022).translate(0, 0.5, 0),
      new THREE.MeshBasicMaterial({ color: 0x66ffb0 }),
    );
    const ticks = new Kit(ctx, probe);
    ticks.box('white', [0.09, 0.006, 0.02], [0.13, -0.003, 0.03], { cast: false });
    root.add(this.bar, this.lamp);
    const D = this.dims;
    for (const [g, i] of [
      [rack, 0],
      [pinion, 1],
      [rail, 2],
      [cars, 2],
      [probe, 3],
    ] as [THREE.Group, number][]) {
      bake(g);
      dimTree(g, D[i]);
    }
    bake(base);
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
        /* glsl */ `uniform float uT,uD,uErr; varying float vS,vW,vJ; void main(){ float p=fract(vS*2.-uT*1.4+abs(vJ)*.5), a=(1.-vW*vW)*(.4+.9*smoothstep(.6,1.,p))*(1.-.45*abs(vJ)); vec3 c=mix(vec3(.12,.85,.6),vec3(1.,.55,.1),uErr); gl_FragColor=vec4(c*a*uD,1.); ${OUT} }`,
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
    const x = Math.sin(this.ph) * SPAN,
      want = wave(x) + GAP;
    this.h = damp(this.h, want, 16, dt);
    const gap = this.h - wave(x),
      err = Math.min(1, Math.abs(gap - GAP) / 0.03);
    this.car.position.x = x;
    this.pinion.rotation.z = -x / R + Math.PI / 2 - Math.PI / TEETH;
    this.probe.position.y = this.h;
    u.uTip.value.set(x, this.h, HZ);
    u.uT.value = (u.uT.value + dt) % 1000;
    u.uErr.value = err;
    updateDims(this.dims, to.part, dt);
    u.uD.value = 0.25 + 0.75 * this.dims[3].value.x;
    this.bar.position.set(x + 0.13, wave(x + 0.13), HZ + 0.03);
    this.bar.scale.y = Math.max(0.002, this.h - wave(x + 0.13));
    this.col.setRGB(0.12 + 0.9 * err, 0.85 - 0.35 * err, 0.55 - 0.45 * err);
    (this.bar.material as THREE.MeshBasicMaterial).color.copy(this.col).multiplyScalar(0.3 + 0.7 * this.dims[3].value.x);
    this.lamp.position.set(x, this.h + 0.02, HZ + 0.05);
    this.lamp.material.color.copy(this.col);
    this.lamp.material.opacity = 0.35 * this.dims[3].value.x;
  }
}
