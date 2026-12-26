// Экспонат «Источник»: диоды накачки → сумматор → активное волокно между решётками → выход → кабель.
import * as THREE from 'three';
import type { Ctx, V3 } from '../core/types';
import { Kit } from '../world/kit';
import { bake } from '../core/bake';
import { damp } from '../core/anim';
import { dim, dimTree, LASER, PUMP, type Dim, type U } from './glsl';
import { fibers, pathTexture, photons, type Line } from './paths';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** Места узлов: главная линия идёт вдоль переднего края, катушка — вокруг оси Y. */
export const SRC = {
  diodes: [-1.9, -1.36].flatMap(x => [-0.52, -0.06, 0.4].map(z => [x, 0.18, z] as V3)),
  y0: 0.44,
  y1: 0.8,
  z: 0.6,
  comb: -0.82,
  fbgA: -0.2,
  coil: 0.55,
  R: 0.6,
  turns: 5,
  fbgB: 1.32,
  out: 1.74,
};
class Coil extends THREE.Curve<THREE.Vector3> {
  constructor(private o: typeof SRC) {
    super();
  }
  override getPoint(t: number, p = new THREE.Vector3()) {
    const o = this.o,
      L = o.R * Math.PI * 2 * o.turns,
      a0 = o.coil - (o.fbgA + 0.14),
      a1 = o.fbgB - 0.14 - o.coil,
      s = t * (L + a0 + a1);
    if (s < a0) return p.set(o.fbgA + 0.14 + s, o.y0, o.z);
    if (s > a0 + L) return p.set(o.coil + (s - a0 - L), o.y1, o.z);
    const q = (s - a0) / L,
      an = q * Math.PI * 2 * o.turns,
      e = q + (Math.sin(q * Math.PI * 2) / (Math.PI * 2)) * -0.35;
    return p.set(o.coil + Math.sin(an) * o.R, o.y0 + (o.y1 - o.y0) * e, o.z - o.R + Math.cos(an) * o.R);
  }
}
const curve = (...p: THREE.Vector3[]) => new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0.4);

export class SourceExhibit {
  root = new THREE.Group();
  private dims: Dim[] = Array.from({ length: 5 }, dim);
  private k = 0.7;
  private kTo = 0.7;
  private stage: number | null = null;
  private u: U;
  constructor(ctx: Ctx) {
    const { root } = this,
      o = SRC;
    root.userData.dynamic = true;
    const nodes = Array.from({ length: 5 }, () => {
        const g = new THREE.Group();
        g.userData.dynamic = true;
        root.add(g);
        return g;
      }),
      kits = nodes.map(g => new Kit(ctx, g)),
      base = new THREE.Group(),
      b = new Kit(ctx, base);
    root.add(base);
    // водоохлаждаемая плита с трубками
    b.box('deep', [4.4, 0.08, 1.6], [0, 0, 0], { r: 0.03 });
    b.box('alu', [4.3, 0.09, 1.5], [0, 0.075, 0], { r: 0.015 });
    for (const z of [-0.6, -0.36, -0.12]) b.box('steel', [4.1, 0.012, 0.05], [0, 0.16, z + 0.02], { r: 0.004, cast: false });
    b.pipe(
      'hoseBlue',
      [
        [-2.32, 0.12, -0.55],
        [-2.12, 0.12, -0.55],
        [-2.12, 0.12, -0.7],
        [-1.9, 0.12, -0.7],
      ],
      0.035,
    );
    b.pipe(
      'hoseRed',
      [
        [2.32, 0.12, -0.55],
        [2.12, 0.12, -0.55],
        [2.12, 0.12, -0.7],
        [1.9, 0.12, -0.7],
      ],
      0.035,
    );
    // модули накачки: открытый корпус, лесенка кристаллов, золочёные выводы
    const D = kits[0];
    for (const [x, y, z] of o.diodes) {
      D.box('dark', [0.42, 0.05, 0.32], [x, y - 0.015, z], { r: 0.008 });
      for (const s of [-1, 1]) {
        D.box('brass', [0.42, 0.13, 0.025], [x, y + 0.03, z + s * 0.148], { r: 0.006 });
        for (let i = 0; i < 4; i++)
          D.cyl('brass', [0.009, 0.009, 0.07, 6], [x - 0.14 + i * 0.09, y + 0.07, z + s * 0.2 - (s < 0 ? 0 : 0.045)], { axis: 'z' });
      }
      D.box('brass', [0.025, 0.13, 0.3], [x - 0.2, y + 0.03, z], { r: 0.006 });
      D.box('brass', [0.025, 0.13, 0.3], [x + 0.2, y + 0.03, z], { r: 0.006 });
      for (let i = 0; i < 3; i++) {
        D.box('alu', [0.07, 0.022 + i * 0.02, 0.08], [x - 0.12 + i * 0.085, y + 0.03, z - 0.07], { r: 0.003 });
        D.box('chrome', [0.03, 0.05, 0.012], [x - 0.12 + i * 0.085, y + 0.03, z + 0.06], { rot: [0, 0.78, 0] });
      }
      D.cyl('steel', [0.022, 0.03, 0.07, 10], [x + 0.2, y + 0.095, z + 0.05], { axis: 'x' });
    }
    // сумматор: стеклянный конус в стальной ложе
    const C = kits[1];
    C.box('steel', [0.5, 0.05, 0.2], [o.comb, 0.165, o.z], { r: 0.01 });
    for (const s of [-1, 1]) C.box('steel', [0.05, o.y0 - 0.14, 0.13], [o.comb + s * 0.19, 0.2, o.z], { r: 0.01 });
    C.cyl('glassLens', [0.03, 0.095, 0.44, 24], [o.comb - 0.22, o.y0, o.z], { axis: 'x' });
    C.ring('brass', 0.1, 0.014, [o.comb - 0.2, o.y0, o.z], { rot: [0, Math.PI / 2, 0] });
    C.ring('brass', 0.04, 0.012, [o.comb + 0.21, o.y0, o.z], { rot: [0, Math.PI / 2, 0] });
    // решётки: прозрачная втулка с насечкой, и барабан катушки
    const F = kits[2];
    for (const [x, y] of [
      [o.fbgA, o.y0],
      [o.fbgB, o.y1],
    ]) {
      F.box('steel', [0.3, 0.04, 0.16], [x, y - 0.12, o.z], { r: 0.01 });
      F.box('steel', [0.06, y - 0.12 - 0.16, 0.08], [x, 0.16, o.z], { r: 0.01 });
      for (const s of [-1, 1]) F.box('brass', [0.03, 0.12, 0.12], [x + s * 0.13, y - 0.08, o.z], { r: 0.008 });
      F.many(
        'chrome',
        new THREE.CylinderGeometry(0.036, 0.036, 0.006, 20).rotateZ(Math.PI / 2),
        Array.from({ length: 9 }, (_, i) => ({ p: [x - 0.08 + i * 0.02, y, o.z] as V3 })),
        { cast: false },
      );
    }
    const cz = o.z - o.R;
    F.cyl('alu', [0.5, 0.5, 0.05, 48], [o.coil, 0.165, cz], { r: 0.01 });
    F.cyl('alu', [0.43, 0.43, 0.7, 48], [o.coil, 0.2, cz], { r: 0.012 });
    F.cyl('deep', [0.3, 0.3, 0.012, 40], [o.coil, 0.9, cz]);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      F.box('steel', [0.03, 0.62, 0.17], [o.coil + Math.sin(a) * 0.5, 0.2, cz + Math.cos(a) * 0.5], { rot: [0, a, 0], r: 0.006 });
    }
    // выход: коллиматор торца и жёлтый бронерукав с просветами, чтобы была видна жила
    const O = kits[3];
    O.box('steel', [0.3, o.y1 - 0.24, 0.16], [o.out, 0.16, o.z], { r: 0.012 });
    O.box('vermil', [0.32, 0.05, 0.24], [o.out, o.y1 - 0.12, o.z], { r: 0.012 });
    O.box('vermil', [0.32, 0.22, 0.03], [o.out, o.y1 - 0.11, o.z - 0.11], { r: 0.01 });
    for (const s of [-1, 1]) O.ring('chrome', 0.06, 0.018, [o.out + s * 0.13, o.y1, o.z], { rot: [0, Math.PI / 2, 0] });
    const cableC = curve(
        v(o.out + 0.1, o.y1, o.z),
        v(1.98, o.y1 - 0.01, o.z),
        v(2.17, o.y1 - 0.16, o.z),
        v(2.24, 0.42, o.z - 0.02),
        v(2.26, 0.06, o.z - 0.04),
      ),
      pts = cableC.getSpacedPoints(16);
    for (let i = 1; i < 16; i++) {
      const p = pts[i],
        m = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.022, 8, 20), ctx.mats.get(i === 1 || i === 15 ? 'chrome' : 'cableYellow'));
      m.position.copy(p);
      m.quaternion.setFromUnitVectors(
        v(0, 0, 1),
        pts[i + 1]
          .clone()
          .sub(pts[i - 1])
          .normalize(),
      );
      m.castShadow = true;
      nodes[4].add(m);
    }
    // свет
    const lines: Line[] = o.diodes.map(([x, y, z], i) => ({
        curve: curve(
          v(x + 0.24, y + 0.095, z + 0.05),
          v(x + 0.36, y + 0.14 + (x < -1.6 ? 0.2 : 0), z + 0.06),
          v(o.comb - 0.44, o.y0 + 0.1 - i * 0.012, o.z - 0.2 + z * 0.3),
          v(o.comb - 0.2, o.y0 + Math.sin(i * 1.05) * 0.055, o.z + Math.cos(i * 1.05) * 0.055),
          v(o.comb + 0.2, o.y0, o.z),
        ),
        r: 0.017,
        kind: 0,
        n: 44,
      })),
      coil = new Coil(o);
    lines.push({ curve: new THREE.LineCurve3(v(o.comb + 0.2, o.y0, o.z), v(o.fbgA + 0.14, o.y0, o.z)), r: 0.02, kind: 1, n: 4 });
    lines.push({ curve: coil, r: 0.026, kind: 2, n: 300 });
    const outC = new THREE.CurvePath<THREE.Vector3>();
    outC.add(new THREE.LineCurve3(v(o.fbgB - 0.14, o.y1, o.z), v(o.out + 0.1, o.y1, o.z)));
    outC.add(cableC);
    lines.push({ curve: new THREE.LineCurve3(v(o.fbgB - 0.14, o.y1, o.z), v(o.out + 0.1, o.y1, o.z)), r: 0.024, kind: 3, n: 4 });
    lines.push({ curve: cableC, r: 0.03, kind: 4, n: 40 });
    this.u = {
      uT: { value: 0 },
      uK: { value: 0.7 },
      uD: { value: this.dims.map(() => 1) },
      uPump: { value: PUMP },
      uLaser: { value: LASER },
      uPath: { value: pathTexture([...lines.slice(0, 6).map(l => l.curve), lines[6].curve, coil, outC]) },
      uDio: { value: o.diodes.map(p => v(p[0], p[1] + 0.09, p[2])) },
      uFb: { value: [v(o.fbgA, o.y0, o.z), v(o.fbgB, o.y1, o.z), v(o.out, o.y1, o.z), v(o.comb + 0.1, o.y0, o.z)] },
    };
    const head = /* glsl */ `uniform float uT,uK,uD[5]; uniform vec3 uPump,uLaser;
      float lase(){ return smoothstep(.13,.9,uK); }`;
    root.add(
      fibers(
        lines,
        this.u,
        /* glsl */ `${head}
        vec3 light(float kind,float s,float row){
          vec3 glass=vec3(.10,.13,.14);
          if(kind<.5){ float p=.55+.45*sin(s*26.-uT*9.+row*2.); return glass*uD[0]+uPump*uK*(.45+.75*p*p)*mix(uD[0],uD[1],smoothstep(.7,.85,s)); }
          if(kind<1.5) return glass*uD[1]+uPump*uK*(1.0+.3*sin(s*9.-uT*12.))*uD[1]+uLaser*lase()*.25*uD[2];
          if(kind<2.5){ float ab=exp(-s*2.2), sh=.8+.35*vn(vec2(s*60.-uT*5.,uT*2.))+.2*sin(s*70.+uT*11.);
            return (glass+uPump*uK*ab*.85+uLaser*(uK*.12*(1.-ab)+lase()*(.35+.75*s)*sh))*uD[2]; }
          if(kind<3.5) return glass*uD[3]+(uLaser*1.25+vec3(.25,.12,.05))*lase()*uD[3];
          return glass*uD[4]+(uLaser*1.35+vec3(.3,.14,.06))*lase()*(.92+.08*sin(s*40.-uT*18.))*uD[4]; }`,
      ),
      photons(
        500,
        this.u,
        /* glsl */ `${head} uniform vec3 uDio[6],uFb[4];
        void dot4(vec4 s,float i,out vec3 p,out float size,out vec3 col){
          size=0.; p=vec3(0.); col=vec3(0.);
          if(i<18.){ int d=int(mod(i,6.)); int c=int(i/6.); p=uDio[d]+vec3(-.12+float(c)*.085,.0+float(c)*.015,-.05); size=.055+.03*uK; col=uPump*uK*1.5*uD[0]*(.92+.08*sin(uT*30.+i)); return; }
          if(i<22.){ int f=int(i-18.); p=uFb[f]; float on=f==3?uK*.6:lase(); size=(f==2?.17:.14)*(.4+.6*on); col=(f==3?uPump:uLaser)*on*.55*(f<2?uD[2]:f==2?uD[3]:uD[1]); return; }
          if(i<150.){ float r=floor(s.x*5.999), k=fract(s.y+uT*(.42+.12*s.z)); if(s.w>.15+.85*uK) return; p=along(r,k)+(vec3(h1(s.z,1.),h1(s.z,2.),h1(s.z,3.))-.5)*.03; size=.022; col=uPump*(.5+.9*uK)*1.4*mix(uD[0],uD[1],smoothstep(.75,.9,k)); return; }
          if(i<180.){ float k=fract(s.y+uT*.55); if(s.w>.15+.85*uK) return; if(k<.25) p=along(6.,k*4.); else p=along(7.,(k-.25)*.45); size=.022*(1.-smoothstep(.5,1.,k)); col=uPump*1.6*uK*mix(uD[1],uD[2],step(.25,k)); return; }
          if(i<420.){ float j=i-180., b=floor(j/24.), m=j-b*24.; float ph=uT*.085*(1.+.25*uK)+b*.1+h1(b,3.); float cyc=fract(ph)*5., pass=floor(cyc), f=fract(cyc);
            if(m>=pow(2.,pass)*mix(.6,1.5,uK)) return; if(lase()<=.0&&pass>1.) return;
            float x=mod(pass,2.)<.5?f:1.-f; x+=(s.x-.5)*.022*sqrt(m); x=abs(x); x=x>1.?2.-x:x; p=along(7.,x); float r=.012*step(1.,m); p+=(vec3(s.x,s.y,s.z)-.5)*r*2.; size=.03; col=(uLaser*1.5+vec3(.35,.2,.08))*(.35+.65*lase()+.1)*uD[2]; return; }
          float j=i-420., k=fract(j/80.+uT*.16); if(lase()<.01||mod(j,2.)>lase()*2.) return; p=along(8.,k); size=.026; col=(uLaser*1.2+vec3(.5,.3,.12))*lase()*mix(uD[3],uD[4],step(.32,k)); }`,
      ),
    );
    nodes.forEach((g, i) => {
      bake(g);
      dimTree(g, this.dims[i]);
    });
    bake(base);
  }
  set(o: { k: number; stage: number | null }) {
    this.kTo = o.k;
    this.stage = o.stage;
  }
  update(dt: number) {
    this.k = damp(this.k, this.kTo, 5, dt);
    this.u.uK.value = this.k;
    this.u.uT.value = (this.u.uT.value + dt) % 1000;
    updateDims(this.dims, this.stage, dt);
    const a = this.u.uD.value as number[];
    for (let i = 0; i < 5; i++) a[i] = 0.18 + 0.82 * this.dims[i].value.x;
  }
}
/** Выделенный узел — в полную силу, остальные приглушены, но видны. */
export function updateDims(d: Dim[], sel: number | null, dt: number) {
  for (let i = 0; i < d.length; i++) {
    const v = d[i].value;
    v.x = damp(v.x, sel === null || sel === i ? 1 : 0.22, 7, dt);
    v.y = damp(v.y, sel === i ? 1 : 0, 7, dt);
  }
}
