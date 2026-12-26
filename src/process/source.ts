// Экспонат «Источник» (модель x_source): диоды накачки → сумматор → активное волокно между решётками → выход → кабель.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { damp, lerp } from '../core/anim';
import { exhibit, Poly, spline } from './model';
import { dim, dimTree, LASER, PUMP, type Dim, type U } from './glsl';
import { fibers, pathTexture, photons, type Line } from './paths';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** Места узлов модели x_source: те же числа — SRC в tools/blender/a_exh_source.py, менять вместе. */
const SRC = { y0: 0.44, y1: 0.8, z: 0.6, comb: -0.82, fbgA: -0.2, coil: 0.55, R: 0.6, turns: 5, fbgB: 1.32, out: 1.74 };
const { y0, y1, z: FZ, comb, fbgA, fbgB, out: OUTX } = SRC;
/** Модули накачки: низ корпуса. */
const DIODES = [-1.9, -1.36].flatMap(x => [-0.52, -0.06, 0.4].map(z => v(x, 0.18, z)));
/** Волокно накачки i: от линзы корпуса к широкому торцу сумматора, дальше конус сплавляет их в одно. */
function pumpLine(i: number) {
  const { x, y, z } = DIODES[i],
    a = (i * Math.PI) / 3,
    far = i < 3,
    dy = Math.sin(a) * 0.05,
    dz = Math.cos(a) * 0.05;
  return new Poly([
    ...spline(
      [
        [x + 0.25, y + 0.095, z + 0.05],
        [x + 0.33, y + 0.13 + (far ? 0.09 : 0.02), z + 0.05],
        ...(far ? ([[-1.42, y + 0.3, lerp(z, FZ, 0.25) + 0.05]] as [number, number, number][]) : []),
        [comb - 0.36, y0 + dy * 1.5 + 0.02, FZ + dz * 1.5 - 0.03],
        [comb - 0.24, y0 + dy, FZ + dz],
      ],
      10,
    ),
    v(comb + 0.1, y0 + dy * 0.3, FZ + dz * 0.3),
    v(comb + 0.24, y0, FZ),
  ]);
}
/** Активное волокно от глухой решётки через пять витков на барабане до выходной: резонатор. */
function cavity() {
  const pts = [v(fbgA, y0, FZ)],
    n = 320;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 * SRC.turns;
    pts.push(v(SRC.coil + Math.sin(a) * SRC.R, lerp(y0, y1, i / n), FZ - SRC.R + Math.cos(a) * SRC.R));
  }
  pts.push(v(fbgB, y1, FZ));
  return new Poly(pts);
}
const cable = () =>
  spline(
    [
      [OUTX + 0.1, y1, FZ],
      [1.98, y1 - 0.01, FZ],
      [2.17, y1 - 0.16, FZ],
      [2.24, 0.42, FZ - 0.02],
      [2.26, 0.06, FZ - 0.04],
    ],
    12,
  );

export class SourceExhibit {
  root: THREE.Object3D;
  private dims: Dim[] = Array.from({ length: 6 }, dim);
  private k = 0.7;
  private kTo = 0.7;
  private stage: number | null = null;
  private u: U;
  constructor(ctx: Ctx) {
    const m = exhibit(ctx, 'x_source'),
      root = (this.root = m.root);
    for (const [n, i] of [
      ['diodes', 0],
      ['combiner', 1],
      ['fbgA', 2],
      ['coil', 2],
      ['fbgB', 2],
      ['output', 3],
      ['cable', 4],
      ['plate', 5],
    ] as [string, number][])
      dimTree(m.node(n), this.dims[i]);
    const S = cable(),
      cav = cavity(),
      pre = new Poly([v(comb + 0.22, y0, FZ), v(fbgA, y0, FZ)]),
      out = new Poly([v(fbgB, y1, FZ), v(OUTX + 0.1, y1, FZ)]),
      pumps = DIODES.map((_, i) => pumpLine(i));
    const lines: Line[] = [
      ...pumps.map(curve => ({ curve, r: 0.016, kind: 0, n: 48 })),
      { curve: pre, r: 0.02, kind: 1, n: 4 },
      { curve: cav, r: 0.021, kind: 2, n: 420 },
      { curve: out, r: 0.022, kind: 3, n: 4 },
      // жила видна в просветах между кольцами брони
      { curve: new Poly(S), r: 0.03, kind: 4, n: 40 },
    ];
    this.u = {
      uT: { value: 0 },
      uK: { value: 0.7 },
      uD: { value: [1, 1, 1, 1, 1] },
      uPump: { value: PUMP },
      uLaser: { value: LASER },
      uPath: { value: pathTexture([...pumps, pre, cav, new Poly([v(fbgB, y1, FZ), v(1.58, y1, FZ), ...S])]) },
      uDio: { value: DIODES.map(p => v(p.x, p.y + 0.08, p.z)) },
      uFb: { value: [v(fbgA, y0, FZ), v(fbgB, y1, FZ), v(OUTX, y1, FZ), v(comb + 0.1, y0, FZ), S[S.length - 1]] },
    };
    const head = /* glsl */ `uniform float uT,uK,uD[5]; uniform vec3 uPump,uLaser;
      float lase(){ return smoothstep(.13,.9,uK); }`;
    const light = /* glsl */ `${head}
        vec3 light(float kind,float s,float row){
          vec3 glass=vec3(.10,.13,.14);
          if(kind<.5){ float p=.55+.45*sin(s*26.-uT*9.+row*2.); return glass*uD[0]+uPump*uK*(.45+.75*p*p)*mix(uD[0],uD[1],smoothstep(.7,.85,s)); }
          if(kind<1.5) return glass*uD[1]+uPump*uK*(1.0+.3*sin(s*9.-uT*12.))*uD[1]+uLaser*lase()*.25*uD[2];
          if(kind<2.5){ float ab=exp(-s*2.2), sh=.8+.35*vn(vec2(s*60.-uT*5.,uT*2.))+.2*sin(s*70.+uT*11.);
            return (glass+uPump*uK*ab*.85+uLaser*(uK*.12*(1.-ab)+lase()*(.35+.75*s)*sh))*uD[2]; }
          if(kind<3.5) return glass*uD[3]+(uLaser*1.25+vec3(.25,.12,.05))*lase()*uD[3];
          return glass*uD[4]+(uLaser*1.35+vec3(.3,.14,.06))*lase()*(.92+.08*sin(s*40.-uT*18.))*uD[4]; }`;
    root.add(
      fibers(lines, this.u, light),
      photons(
        500,
        this.u,
        /* glsl */ `${head} uniform vec3 uDio[6],uFb[5];
        void dot4(vec4 s,float i,out vec3 p,out float size,out vec3 col){
          size=0.; p=vec3(0.); col=vec3(0.);
          if(i<18.){ int d=int(mod(i,6.)); int c=int(i/6.); p=uDio[d]+vec3(-.14+float(c)*.116,-.005+float(c)*.024,-.06); size=.045+.03*uK; col=uPump*uK*1.5*uD[0]*(.92+.08*sin(uT*30.+i)); return; }
          if(i<23.){ int f=int(i-18.); p=uFb[f]; float on=f==3?uK*.6:lase(); size=(f==2?.17:f==4?.22:.15)*(.4+.6*on); col=(f==3?uPump:uLaser)*on*.5*(f<2?uD[2]:f==2?uD[3]:f==4?uD[4]:uD[1]); return; }
          if(i<150.){ float r=floor(s.x*5.999), k=fract(s.y+uT*(.42+.12*s.z)); if(s.w>.15+.85*uK) return; p=along(r,k)+(vec3(h1(s.z,1.),h1(s.z,2.),h1(s.z,3.))-.5)*.03; size=.022; col=uPump*(.5+.9*uK)*1.4*mix(uD[0],uD[1],smoothstep(.75,.9,k)); return; }
          if(i<180.){ float k=fract(s.y+uT*.55); if(s.w>.15+.85*uK) return; if(k<.25) p=along(6.,k*4.); else p=along(7.,(k-.25)*.45); size=.022*(1.-smoothstep(.5,1.,k)); col=uPump*1.6*uK*mix(uD[1],uD[2],step(.25,k)); return; }
          if(i<420.){ float j=i-180., b=floor(j/24.), m=j-b*24.; float ph=uT*.06*(1.+.25*uK)+b*.1+h1(b,3.); float cyc=fract(ph)*5., pass=floor(cyc), f=fract(cyc);
            if(m>=pow(2.,pass)*mix(.6,1.5,uK)) return; if(lase()<=.0&&pass>1.) return;
            float x=mod(pass,2.)<.5?f:1.-f; x+=(s.x-.5)*.016*sqrt(m); x=abs(x); x=x>1.?2.-x:x; p=along(7.,x); float r=.012*step(1.,m); p+=(vec3(s.x,s.y,s.z)-.5)*r*2.; size=.03; col=(uLaser*1.5+vec3(.35,.2,.08))*(.35+.65*lase()+.1)*uD[2]; return; }
          float j=i-420., k=fract(j/80.+uT*.14); if(lase()<.01||mod(j,2.)>lase()*2.) return; p=along(8.,k); size=.026; col=(uLaser*1.2+vec3(.5,.3,.12))*lase()*mix(uD[3],uD[4],step(.22,k)); }`,
      ),
    );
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
