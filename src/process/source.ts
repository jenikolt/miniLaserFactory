// Экспонат «Источник» (модель x_source): диоды накачки → сумматор → активное волокно между решётками → выход → кабель.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { damp, lerp } from '../core/anim';
import { exhibit, Poly, spline, swap } from './model';
import { dim, dimTree, LASER, PUMP, type Dim, type U } from './glsl';
import { fibers, pathTexture, photons, type Line } from './paths';

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** Главная линия волокна в модели x_source (docs/MODELS.md, раздел А). */
const FY = 0.46,
  FZ = 0.4;
/** Модули накачки: низ корпуса. */
const DIODES = Array.from({ length: 6 }, (_, i) => v(-1.86 + (i % 2) * 0.46, 0.142 + (i % 2 ? 0 : 0.12), -0.5 + (i >> 1) * 0.4));
/** Волокно накачки i: от корпуса до сплавленного конуса. */
function pumpLine(i: number) {
  const { x, y, z } = DIODES[i],
    yy = FY + 0.034 * Math.sin((i * Math.PI) / 3),
    zz = FZ + 0.034 * Math.cos((i * Math.PI) / 3);
  return new Poly([
    ...spline(
      [
        [x + 0.24, y + 0.08, z + 0.05],
        [Math.max(x + 0.34, -1.12), y + 0.16, z + 0.08],
        [-1, lerp(y + 0.14, FY, 0.6), lerp(z + 0.05, FZ, 0.55)],
        [-0.93, FY + (yy - FY) * 1.6, FZ + (zz - FZ) * 1.6],
        [-0.84, yy, zz],
      ],
      8,
    ),
    v(-0.7, lerp(yy, FY, 0.3), lerp(zz, FZ, 0.3)),
    v(-0.5, FY, FZ),
  ]);
}
/** Активное волокно от глухой решётки через 5.5 витка до выходной: резонатор. */
function cavity() {
  const t = (62 * Math.PI) / 180,
    pts: THREE.Vector3[] = [v(-0.24, FY, FZ), v(-0.06, FY, FZ)],
    turn: THREE.Vector3[] = [];
  for (let i = 0; i <= 330; i++) {
    const r = lerp(0.63, 0.3, i / 330),
      a = -Math.PI * 0.62 + (Math.PI * 2 * 5.5 * i) / 330;
    turn.push(
      v(
        0.42 + r * Math.cos(a),
        0.92 + r * Math.sin(a) * Math.sin(t) + 0.045 * Math.cos(t),
        -0.22 - r * Math.sin(a) * Math.cos(t) + 0.045 * Math.sin(t),
      ),
    );
  }
  const a0 = turn[0],
    e = turn[330];
  pts.push(...spline([[-0.06, FY, FZ], [0.02, FY, FZ], [0.1, FY - 0.02, 0.36], a0.toArray()], 6).slice(1), ...turn);
  pts.push(
    ...spline(
      [
        e.toArray(),
        [e.x + 0.05, e.y - 0.04 + 0.05 * Math.cos(t), e.z + 0.05 * Math.sin(t)],
        [e.x + 0.25, e.y - 0.12, e.z + 0.25],
        [1.06, 0.62, 0.34],
        [1.18, FY, FZ],
      ],
      8,
    ).slice(1),
    v(1.36, FY, FZ),
  );
  return new Poly(pts);
}
const cable = () =>
  spline(
    [
      [1.98, FY, 0.4],
      [2.1, FY + 0.03, 0.38],
      [2.14, 0.7, 0.2],
      [2.08, 0.98, -0.1],
      [1.9, 1.05, -0.38],
      [1.62, 0.96, -0.5],
      [1.42, 0.76, -0.42],
      [1.38, 0.62, -0.2],
      [1.42, 0.56, -0.02],
    ],
    10,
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
    // насечка решёток и кристаллы диодов: сам материал тёмный, светит наш слой
    const mark = ctx.mats.get('chrome');
    swap(root, 'glowBlue', mark);
    swap(root, 'glowRed', mark);
    // волокно без света — сероватое стекло: на белом цвет луча вымывается
    swap(root, 'glassFrost', new THREE.MeshStandardMaterial({ name: 'fiber', color: 0x4c5a60, roughness: 0.25, metalness: 0 }));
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
      pre = new Poly([v(-0.5, FY, FZ), v(-0.24, FY, FZ)]),
      out = new Poly([v(1.36, FY, FZ), v(1.98, FY, FZ)]),
      pumps = DIODES.map((_, i) => pumpLine(i)),
      full = new Poly([v(1.36, FY, FZ), v(1.6, FY, FZ), v(1.8, FY, FZ), ...S, v(1.42, 0.56, 0.2)]);
    const lines: Line[] = [
      ...pumps.map(curve => ({ curve, r: 0.017, kind: 0, n: 44 })),
      { curve: pre, r: 0.02, kind: 1, n: 4 },
      { curve: cav, r: 0.0265, kind: 2, n: 420 },
      { curve: out, r: 0.024, kind: 3, n: 4 },
    ];
    this.u = {
      uT: { value: 0 },
      uK: { value: 0.7 },
      uD: { value: [1, 1, 1, 1, 1] },
      uPump: { value: PUMP },
      uLaser: { value: LASER },
      uPath: { value: pathTexture([...pumps, pre, cav, full]) },
      uDio: { value: DIODES.map(p => v(p.x, p.y + 0.08, p.z)) },
      uFb: { value: [v(-0.24, FY, FZ), v(1.36, FY, FZ), v(1.76, FY, FZ), v(-0.6, FY, FZ), v(1.42, 0.56, 0.22)] },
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
    // жила в бронерукаве видна «рентгеном», сквозь оболочку
    const xray = fibers([{ curve: new Poly([...S, v(1.42, 0.56, 0.16)]), r: 0.02, kind: 4, n: 60 }], this.u, light);
    (xray.material as THREE.ShaderMaterial).depthTest = false;
    root.add(
      xray,
      fibers(lines, this.u, light),
      photons(
        500,
        this.u,
        /* glsl */ `${head} uniform vec3 uDio[6],uFb[5];
        void dot4(vec4 s,float i,out vec3 p,out float size,out vec3 col){
          size=0.; p=vec3(0.); col=vec3(0.);
          if(i<18.){ int d=int(mod(i,6.)); int c=int(i/6.); p=uDio[d]+vec3(-.14+float(c)*.12,-.01+float(c)*.024,-.04); size=.05+.03*uK; col=uPump*uK*1.5*uD[0]*(.92+.08*sin(uT*30.+i)); return; }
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
