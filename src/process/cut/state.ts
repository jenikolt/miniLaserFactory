// Зона реза ×50: общее состояние для всех слоёв (металл, луч, газ, капли) и общая геометрия реза на GLSL.
// Начало координат — верх подставки. Плоскость разреза z = 0 идёт по оси реза: ближняя половина металла снята.
// Луч стоит на x = XB, металл едет вправо (+X): слева целый лист, справа готовая кромка.
import * as THREE from 'three';
import type { CutResult, CutSet, HeadState, MatId } from '../../game/schema';
import { MATERIALS } from '../../game/data';
import { clamp, damp } from '../../core/anim';
import { LASER, type U } from '../glsl';

export const XB = -0.28,
  XL = -1.24,
  XR = 1.24,
  ZB = -0.6,
  /** Верх листа и кончик сопла: неподвижны, лист растёт вниз. */
  TOP = 1.44,
  TIP = 1.66,
  /** Верх основания: сюда падают капли. */
  FLOOR = 0.3;
/** История кромки: столбец — участок металла, HL метров на HN столбцов. */
const HN = 128,
  HL = 2;
export interface CutIn {
  set: CutSet;
  mat: MatId;
  t: number;
  result: CutResult;
  head: HeadState;
  run: boolean;
}
/** Условный размер: мм → метры макета. Толщина сжата корнем, чтобы 1 и 10 мм помещались рядом. */
export const thick = (t: number) => 0.13 + 0.225 * Math.sqrt(t);

/** Геометрия реза; d — глубина 0..1, h0/h1 — запись истории (lag, heat, dross, ox) и (skew, ширина, глубина прорезания, рваность). */
export const CUT = /* glsl */ `
#define XB ${XB.toFixed(3)}
#define XL ${XL.toFixed(3)}
#define XR ${XR.toFixed(3)}
#define ZB ${ZB.toFixed(3)}
#define TOP ${TOP.toFixed(3)}
#define TIP ${TIP.toFixed(3)}
#define FLOOR ${FLOOR.toFixed(3)}
uniform float uTime,uRun,uHot,uX,uTh,uW,uLag,uQ,uHeat,uDross,uOx,uSkew,uRough,uGas,uTurb,uFoc,uPow,uHaze,uBar; uniform vec2 uOff; uniform vec3 uCol;
uniform sampler2D uHist;
float lagc(float d){ return d*d*(.55+.45*d); }
float frontX(float d){ float e=min(1.,d/max(.05,uQ)), b=1.-smoothstep(.93,.99,uQ); return XB-uW+uLag*lagc(e)+b*.3*pow(e,5.); }
vec4 hist0(float x){ return texture2D(uHist,vec2((x-uX)/${HL.toFixed(1)},.25)); }
vec4 hist1(float x){ return texture2D(uHist,vec2((x-uX)/${HL.toFixed(1)},.75)); }
/** Рядом с фронтом — текущий режим, дальше — то, что записано в металле. */
void hist(float x,out vec4 a,out vec4 b){ float k=smoothstep(.05,.2,x-XB-uLag*.5); a=mix(vec4(uLag/.6,uHeat,uDross,uOx),hist0(x),k); b=mix(vec4(uSkew*.5+.5,uW*4.,uQ,uRough),hist1(x),k); }
/** Грат по сторонам: side 1 — видимая стенка (справа по ходу луча, skew > 0), -1 — снятая половина. */
float sideDross(float dross,float sk,float side){ float k=side*(sk*2.-1.); return min(1.,dross*(k<0.?max(0.,1.+k*1.4):1.+.5*k)); }
float halfW(vec4 a,vec4 b,float d,float mx){
  float w=b.g*.25; w*=1.12-.24*d; w+=(b.r-.5)*2.*(d-.3)*.30;
  float n=h1(floor(mx*26.),2.)*.5+.5*sin(mx*61.)*.5+.5;
  w+=a.g*(.085*pow(max(0.,1.-d*5.5),2.)*(.6+.5*sin(mx*23.)+.3*sin(mx*51.)) + .045*pow(d,3.)*n);
  w-=sideDross(a.b,b.r,1.)*.05*smoothstep(.86,1.,d)*(.5+.5*sin(mx*47.));
  return max(.012,w); }
float opened(float q){ return smoothstep(.93,.99,q); }
`;

export class CutState {
  u: U;
  /** Текущие и целевые числа, всё плавно. */
  private cur: Record<string, number> = {};
  private to: Record<string, number> = {};
  private col = new THREE.Color(0x8d969c);
  private data = new Uint8Array(HN * 2 * 4);
  private tex = new THREE.DataTexture(this.data, HN, 2, THREE.RGBAFormat);
  private fill = 1;
  private x = 0;
  run = true;
  gas: CutSet['g'] = 'n2';
  through = true;
  head: HeadState = { glass: 0, off: [0, 0], d: 1.5, kind: 'single' };
  constructor() {
    this.tex.wrapS = THREE.RepeatWrapping;
    this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter;
    this.u = {
      uHist: { value: this.tex },
      uCol: { value: this.col.clone() },
      uOff: { value: new THREE.Vector2() },
      uLaser: { value: LASER },
    };
    for (const k of ['uTime', 'uX', ...KEYS]) this.u[k] = { value: 0 };
  }
  set(o: CutIn, now = false) {
    const { set: s, result: r, head: h, t } = o,
      T = thick(t),
      hard = r.through ? 0 : 1,
      wide = clamp(r.kerf || 0.2, 0.1, 0.8);
    this.gas = s.g;
    this.through = r.through;
    this.head = h;
    this.run = o.run;
    const need = s.g === 'o2' ? 'double' : 'single',
      off = Math.hypot(...h.off),
      over = s.g === 'o2' ? clamp((s.bar - 1.4) / 1.2, 0, 1) : clamp((s.bar - 19) / 4, 0, 1),
      weak = s.g === 'o2' ? 0 : clamp((8 - s.bar) / 6, 0, 1),
      depth = s.f > 0 ? s.f * Math.min(0.12, T / t) : -Math.min(-s.f, t) * (T / t) - 0.35 * (1 - Math.exp(-Math.max(0, -s.f - t) * 0.3));
    this.to = {
      uTh: T,
      uW: clamp(0.03 + wide * 0.26, 0.045, 0.19),
      uLag: clamp(T * (0.05 + r.lag * 0.75), 0, 0.55),
      uQ: hard ? clamp(0.7 - r.lag * 0.22, 0.35, 0.68) : 1,
      uHeat: r.heat,
      uDross: r.through ? r.dross : 0,
      // кислород всегда оставляет тёмную плёнку окалины
      uOx: Math.max(r.ox, s.g === 'o2' ? 0.36 : 0),
      uSkew: r.skew,
      uRough: clamp(r.lag * 0.7 + r.dross * 0.35 + off * 0.8 + hard * 0.5, 0, 1),
      uTurb: clamp(off * 1.6 + (h.kind === need ? 0 : 0.35) + over * 0.7 + weak * 0.3 + hard * 0.4, 0, 1),
      uGas: s.g === 'o2' ? 1 : s.g === 'n2' ? 0 : 0.5,
      uFoc: Math.min(TIP - 0.04, TOP + depth),
      uPow: clamp(0.35 + (s.p / 6) * 0.65, 0.3, 1) * (1 - h.glass * 0.35),
      uHaze: clamp(h.glass * 0.8 + Math.abs(r.focus) * 0.08, 0, 1),
      uV: 0.13 + 0.5 * Math.sqrt(s.v / 30),
      uOffX: clamp(h.off[0] * 0.34, -0.17, 0.17),
      uOffZ: clamp(h.off[1] * 0.34, -0.17, 0.17),
      uBar: clamp(s.bar / 18, 0.1, 1),
    };
    this.col.setHex(MATERIALS[o.mat].color);
    if (now) {
      Object.assign(this.cur, this.to, { uRun: +o.run, uHot: +o.run });
      this.u.uCol.value.copy(this.col);
      this.fill = 1;
    } else if (!o.run) this.fill = Math.max(this.fill, 0.02);
  }
  get(k: string) {
    return this.cur[k];
  }
  update(dt: number) {
    const c = this.cur,
      w = 1 - Math.exp(-7 * dt);
    let moved = 0;
    for (const k in this.to) {
      const a = c[k] ?? this.to[k],
        b = a + (this.to[k] - a) * w;
      if (Math.abs(b - a) > 1e-4) moved = 1;
      c[k] = b;
    }
    c.uRun = damp(c.uRun ?? 1, +this.run, 9, dt);
    c.uHot = damp(c.uHot ?? 1, +this.run, this.run ? 5 : 1.1, dt);
    if (c.uRun < 0.002) c.uRun = 0;
    if (c.uHot < 0.004) c.uHot = 0;
    this.x += dt * c.uV * c.uRun;
    if (this.x > 1000 * HL) this.x -= 1000 * HL;
    const u = this.u;
    for (const k of KEYS) u[k].value = c[k];
    u.uTime.value = (u.uTime.value + dt) % 600;
    u.uX.value = this.x;
    u.uOff.value.set(c.uOffX, c.uOffZ);
    u.uCol.value.lerp(this.col, w);
    this.record(c, dt, moved);
  }
  /** Пишет режим в металл под лучом; на стоящем металле вся кромка плавно принимает новый вид. */
  private record(c: Record<string, number>, dt: number, moved: number) {
    const live = c.uRun > 0.02;
    if (!live && !moved && this.fill <= 0) return;
    const row = [c.uLag / 0.6, c.uHeat, c.uDross, c.uOx, c.uSkew * 0.5 + 0.5, c.uW * 4, c.uQ, c.uRough],
      put = (i: number, k: number) => {
        i = ((i % HN) + HN) % HN;
        for (let j = 0; j < 8; j++) {
          const at = (j < 4 ? 0 : HN * 4) + i * 4 + (j & 3),
            v = clamp(row[j], 0, 1) * 255;
          this.data[at] =
            k >= 1 ? v : Math.round(this.data[at] + clamp((v - this.data[at]) * k, -255, 255) + Math.sign(v - this.data[at]) * 0.4);
        }
      };
    if (this.fill >= 1) for (let i = 0; i < HN; i++) put(i, 1);
    else if (!live && (moved || this.fill > 0)) for (let i = 0; i < HN; i++) put(i, 1 - Math.exp(-9 * dt));
    this.fill = this.fill >= 1 ? 0 : Math.max(0, this.fill - dt * 0.015);
    if (live) {
      const n = Math.floor(((XB - this.x) / HL) * HN);
      for (let i = -4; i <= 0; i++) put(n + i, 1);
    }
    this.tex.needsUpdate = true;
  }
}
const KEYS = [
  'uRun',
  'uHot',
  'uTh',
  'uW',
  'uLag',
  'uQ',
  'uHeat',
  'uDross',
  'uOx',
  'uSkew',
  'uRough',
  'uGas',
  'uTurb',
  'uFoc',
  'uPow',
  'uHaze',
  'uBar',
];
