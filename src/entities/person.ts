// Фигурка с суставами: походка без проскальзывания, позы, взгляд на камеру. Поза — 16 чисел, к цели тянется плавно.
import * as THREE from 'three';
import { NODES, STAND, type StationId } from '../core/layout';
import { route } from '../core/nav';
import { clamp, damp } from '../core/anim';
import type { Ctx } from '../core/types';
import { dyn, node, take, wrap } from './kit';
import { rough } from './rough';
import { fuse } from './fuse';
import { reflective, stripe, tone } from './wear';
export type P2 = [number, number];
/** Суставы: плечи (вперёд, в сторону), локти, бёдра, колени, корпус, голова, подъём таза. Вперёд — плюс. */
export const J = {
  aL: 0,
  aR: 1,
  oL: 2,
  oR: 3,
  eL: 4,
  eR: 5,
  hL: 6,
  hR: 7,
  kL: 8,
  kR: 9,
  lean: 10,
  twist: 11,
  nod: 12,
  turn: 13,
  y: 14,
  tilt: 15,
} as const;
export type Act = 'idle' | 'work' | 'look' | 'wave' | 'valve' | 'carry' | 'type' | 'sip' | 'push' | 'drive' | 'clip' | 'lean';
/** Обходы: между стойкой стола и контейнером лома, через дверь конторы. */
export const VIA: Partial<Record<StationId | 'rest', P2[]>> = {
  storage: [[-5.5, 0.32]],
  loading: [[-5.5, 0.32]],
  office: [[8.5, -4.3]],
};
const LEG = 0.43,
  PI = Math.PI;
export class Person {
  readonly root: THREE.Group;
  x = 0;
  z = 0;
  face = 0;
  /** Поверхность под ногами или сиденье. */
  floor = 0;
  sit = 0;
  act: Act = 'idle';
  private left = 0;
  private to = new Float32Array(16);
  private cur = new Float32Array(16);
  private n: Record<string, THREE.Object3D> = {};
  private hip = 0.46;
  private way: { p: P2; node?: string }[] = [];
  private goal = 0;
  private at: string;
  private done: (() => void) | null = null;
  private v = 0;
  private want = 1.9;
  private phase = 0;
  private stare = 0;
  private t: number;
  private steps = 0;
  stepSound = false;
  /** Каждому своё дыхание и привычки. */
  constructor(
    private ctx: Ctx,
    model: string,
    parent: THREE.Object3D,
    readonly seed: number,
    start = 'mid',
  ) {
    this.at = start;
    this.t = seed * 7.3;
    this.root = dyn(new THREE.Group());
    const m = take(ctx, model, rough(ctx, model));
    this.root.add(m);
    for (const k of ['body', 'head', 'armL', 'armR', 'foreL', 'foreR', 'legL', 'legR', 'shinL', 'shinR']) this.n[k] = node(m, k);
    this.hip = this.n.body.position.y || 0.46;
    // спецовка кладовщика: полосы на груди, рукавах и голенях; у оператора они есть в модели
    if (model === 'storeman')
      for (const [k, y] of [
        ['body', 0.25],
        ['armL', -0.12],
        ['armR', -0.12],
        ['shinL', -0.11],
        ['shinR', -0.11],
      ] as const)
        stripe(ctx, this.n[k], 'green', y, y + 0.034, 'white');
    fuse(m, [], 1.5);
    if (model === 'storeman' || model === 'operator') tone(m, reflective);
    parent.add(this.root);
  }
  node(n: string) {
    return this.n[n];
  }
  get walking() {
    return this.way.length > 0;
  }
  /** Идёт, тормозит или доделывает жест со сроком. */
  get busy() {
    return this.walking || this.left !== Infinity || this.v > 0.02;
  }
  place(x: number, z: number, face: number, at?: string) {
    this.finish();
    this.back = this.after = null;
    this.way = [];
    this.x = x;
    this.z = z;
    this.face = this.goal = face;
    this.v = 0;
    if (at) this.at = at;
    this.root.rotation.y = face;
    this.show();
  }
  private finish() {
    const f = this.done;
    this.done = null;
    f?.();
  }
  /** По проходам к точке; прежний поход обрывается, его обещание выполняется сразу. */
  walk(p: P2, face: number, to: string, via: P2[] = []): Promise<void> {
    this.finish();
    const from = this.at,
      d0 = Math.hypot(p[0] - this.x, p[1] - this.z);
    if (d0 < 0.06) {
      this.way = [];
      this.goal = face;
      return Promise.resolve();
    }
    this.way = (this.back ?? []).map(q => ({ p: q }));
    if (!(from === to && d0 < 1.2)) for (const n of route(from, to)) this.way.push({ p: NODES[n], node: n });
    for (const q of via) this.way.push({ p: q });
    this.way.push({ p, node: to });
    this.trim();
    this.goal = face;
    this.back = null;
    this.after = via.length ? [...via].reverse() : null;
    // длинный путь — быстрее, чтобы не ждать
    let L = 0,
      a: P2 = [this.x, this.z];
    for (const w of this.way) {
      L += Math.hypot(w.p[0] - a[0], w.p[1] - a[1]);
      a = w.p;
    }
    this.want = clamp(L / 3.4, 1.7, 3.7);
    if (this.act !== 'carry' && this.act !== 'push') this.act = 'idle';
    return new Promise(ok => (this.done = ok));
  }
  /** Ход сквозь заданные точки без узлов карты. */
  follow(pts: P2[], face: number, speed: number, at?: string): Promise<void> {
    this.finish();
    this.back = null;
    this.way = pts.map(p => ({ p }));
    if (at) this.way[this.way.length - 1].node = at;
    this.goal = face;
    this.want = speed;
    return new Promise(ok => (this.done = ok));
  }
  /** Обратная дорога от места, куда ведёт обход. */
  private back: P2[] | null = null;
  private after: P2[] | null = null;
  /** Не возвращаться к узлу, если следующий ближе по прямой. */
  private trim() {
    while (this.way.length > 1) {
      const [a, b] = this.way,
        ab = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1]),
        cb = Math.hypot(b.p[0] - this.x, b.p[1] - this.z),
        ca = Math.hypot(a.p[0] - this.x, a.p[1] - this.z);
      if (ca < 0.05 || (cb < ab && Math.abs(ca + cb - ab) < 0.02)) {
        if (a.node) this.at = a.node;
        this.way.shift();
      } else break;
    }
  }
  /** Тело ведёт опора (тележка, сиденье): скорость шага берётся из движения. */
  drag(x: number, z: number, face: number) {
    if (this.way.length) {
      this.way = [];
      this.finish();
    }
    const d = Math.hypot(x - this.x, z - this.z);
    this.pull = d < 0.6 ? d : 0;
    this.x = x;
    this.z = z;
    this.face = this.goal = face;
    this.pulled = true;
  }
  private pull = 0;
  private pulled = false;
  station(s: StationId | 'rest') {
    const q = STAND[s];
    this.place(q.p[0], q.p[1], q.face, q.node);
    this.back = VIA[s] ? [...VIA[s]!].reverse() : null;
  }
  do(a: Act, sec?: number) {
    this.act = a;
    this.left = sec ?? (a === 'wave' ? 1.9 : Infinity);
  }
  /** Посмотреть на зрителя. */
  greet(sec = 3) {
    this.stare = sec;
  }
  over(o: THREE.Vector3, up = 1.62) {
    return o.set(this.x, this.floor + up, this.z);
  }
  private pose(dt: number) {
    const o = this.to.fill(0),
      t = this.t,
      s = Math.sin;
    o[J.oL] = o[J.oR] = 0.1;
    o[J.eL] = o[J.eR] = 0.22;
    if (this.v > 0.05) {
      const k = clamp(this.v / 1.9, 0, 1),
        A = 0.36 + 0.2 * Math.min(1.6, this.v / 1.9);
      // скорость стопы на опоре равна скорости тела
      this.phase += (this.v * dt) / (LEG * A);
      const p = this.phase,
        a = s(p),
        b = Math.cos(p);
      o[J.hL] = a * A * k;
      o[J.hR] = -a * A * k;
      o[J.kL] = 0.12 + Math.max(0, Math.cos(p + 0.35)) ** 1.4 * 1.05 * k;
      o[J.kR] = 0.12 + Math.max(0, -Math.cos(p + 0.35)) ** 1.4 * 1.05 * k;
      o[J.y] = -LEG * (1 - Math.cos(a * A)) * 0.8 - 0.004;
      o[J.lean] = 0.05 + this.v * 0.022;
      o[J.twist] = a * 0.11 * k;
      o[J.tilt] = b * 0.035 * k;
      o[J.nod] = -0.03;
      o[J.turn] = a * 0.07;
      if (this.act === 'carry') this.hold(o);
      else if (this.act === 'push') this.grab(o);
      else {
        o[J.aL] = -a * 0.72 * k;
        o[J.aR] = a * 0.72 * k;
        o[J.eL] = 0.45 - a * 0.22;
        o[J.eR] = 0.45 + a * 0.22;
      }
      const n = Math.floor(p / PI);
      if (n !== this.steps) {
        this.steps = n;
        if (this.stepSound) this.ctx.audio.play('step', { pos: this.over(TMP, 0), gain: 0.65 });
      }
      return;
    }
    // дыхание и перенос веса
    const w = s(t * 0.37 + this.seed);
    o[J.y] = s(t * 1.7) * 0.003 - 0.004;
    o[J.lean] = s(t * 1.7) * 0.008;
    o[J.tilt] = w * 0.022;
    o[J.hL] = o[J.hR] = 0.02;
    o[J.kL] = Math.max(0, w) * 0.1;
    o[J.kR] = Math.max(0, -w) * 0.1;
    // взгляд гуляет: задержался, перевёл
    const g = Math.floor(t * 0.45 + this.seed * 3);
    o[J.turn] = s(g * 12.9898) * 0.42;
    o[J.nod] = s(g * 78.233) * 0.09;
    if (this.sit) {
      o[J.hL] = o[J.hR] = 1.5;
      o[J.kL] = 1.45 + s(t * 0.9) * 0.03;
      o[J.kR] = 1.4;
      o[J.y] = 0;
      o[J.tilt] = 0;
    }
    switch (this.act) {
      case 'work':
        o[J.aL] = 1.02 + s(t * 6.1) * 0.14;
        o[J.aR] = 1.05 + Math.cos(t * 7.3) * 0.17;
        o[J.eL] = 0.62 + s(t * 6.1 + 1) * 0.16;
        o[J.eR] = 0.58 + s(t * 7.3) * 0.2;
        o[J.oL] = o[J.oR] = -0.08;
        o[J.lean] = 0.13;
        o[J.nod] = 0.26 + s(t * 0.8) * 0.05;
        o[J.turn] = s(t * 0.9) * 0.16;
        break;
      case 'look':
        o[J.lean] = 0.42;
        o[J.nod] = 0.2;
        o[J.turn] = s(t * 0.8) * 0.2;
        o[J.aL] = 0.62;
        o[J.eL] = 0.75;
        o[J.aR] = 1.35 + s(t * 1.3) * 0.05;
        o[J.eR] = 1.75;
        o[J.kL] = o[J.kR] = 0.2;
        o[J.hL] = o[J.hR] = 0.1;
        break;
      case 'wave':
        o[J.aR] = 0.35;
        o[J.oR] = 2.45 + s(t * 11) * 0.3;
        o[J.eR] = 0.28;
        o[J.tilt] = -0.05;
        this.stare = Math.max(this.stare, 0.3);
        break;
      case 'valve': {
        const q = t * 3.4;
        o[J.aL] = 1.2 + s(q) * 0.2;
        o[J.aR] = 1.2 - s(q) * 0.2;
        o[J.oL] = Math.cos(q) * 0.16;
        o[J.oR] = -Math.cos(q) * 0.16;
        o[J.eL] = 0.42 - s(q) * 0.16;
        o[J.eR] = 0.42 + s(q) * 0.16;
        o[J.lean] = 0.12;
        o[J.twist] = Math.cos(q) * 0.08;
        o[J.nod] = 0.12;
        o[J.turn] = 0;
        break;
      }
      case 'carry':
        this.hold(o);
        break;
      case 'push':
        this.grab(o);
        break;
      case 'type':
        o[J.aL] = 0.62 + s(t * 13) * 0.025;
        o[J.aR] = 0.62 + s(t * 11 + 2) * 0.025;
        o[J.eL] = 0.95 + s(t * 17) * 0.06;
        o[J.eR] = 0.95 + s(t * 15 + 1) * 0.06;
        o[J.oL] = o[J.oR] = -0.06;
        o[J.lean] = 0.07;
        o[J.nod] = s(t * 0.5) > 0.7 ? 0.32 : 0.04;
        o[J.turn] = s(t * 0.31) * 0.3;
        break;
      case 'sip': {
        const q = clamp(s(t * 0.9) * 1.8, 0, 1);
        o[J.aR] = 0.55 + q * 0.62;
        o[J.eR] = 1.25 + q * 0.95;
        o[J.oR] = -0.12;
        o[J.nod] = -0.16 * q;
        break;
      }
      case 'drive':
        o[J.aL] = 1.0 + s(t * 1.4) * 0.14;
        o[J.aR] = 0.95 - s(t * 1.4) * 0.14;
        o[J.eL] = o[J.eR] = 0.5;
        o[J.lean] = 0.02;
        break;
      case 'clip':
        // планшет у груди, вторая рука отмечает
        o[J.aL] = 0.62;
        o[J.eL] = 1.5;
        o[J.oL] = -0.1;
        o[J.aR] = 0.6 + s(t * 5) * 0.05 * (s(t * 0.7) > 0 ? 1 : 0);
        o[J.eR] = 1.35;
        o[J.oR] = -0.2;
        o[J.nod] = s(t * 0.7) > 0 ? 0.35 : -0.05;
        break;
      case 'lean':
        o[J.aL] = o[J.aR] = 0.42;
        o[J.eL] = o[J.eR] = 1.9;
        o[J.oL] = o[J.oR] = -0.32;
        o[J.lean] = -0.05;
        break;
      default:
        break;
    }
  }
  private hold(o: Float32Array) {
    o[J.aL] = o[J.aR] = 0.82;
    o[J.eL] = o[J.eR] = 0.72;
    o[J.oL] = o[J.oR] = 0.02;
  }
  private grab(o: Float32Array) {
    o[J.aL] = o[J.aR] = 1.0;
    o[J.eL] = o[J.eR] = 0.42;
    o[J.oL] = o[J.oR] = 0.04;
    o[J.lean] += 0.1;
  }
  update(dt: number) {
    this.t += dt;
    if (this.left !== Infinity && (this.left -= dt) <= 0) {
      this.act = 'idle';
      this.left = Infinity;
    }
    this.move(dt);
    this.pose(dt);
    if (this.stare > 0) {
      this.stare -= dt;
      const c = this.ctx.camera.position,
        yaw = wrap(Math.atan2(c.x - this.x, c.z - this.z) - this.root.rotation.y),
        far = Math.hypot(c.x - this.x, c.z - this.z);
      // голова поворачивается насколько может, остальное добирает корпус
      this.to[J.turn] = clamp(yaw, -1.05, 1.05);
      this.to[J.twist] += clamp(yaw - this.to[J.turn], -0.5, 0.5) * (this.sit ? 0.4 : 1);
      this.to[J.nod] = -clamp(Math.atan2(c.y - this.floor - 1.2, far), -0.3, 0.55);
    }
    const c = this.cur,
      o = this.to,
      fast = this.v > 0.05 ? 24 : 11;
    for (let i = 0; i < 16; i++) c[i] = damp(c[i], o[i], i === J.turn || i === J.nod ? 5.5 : fast, dt);
    this.show();
  }
  private move(dt: number) {
    let v = 0;
    if (this.way.length) {
      let step = 0;
      const rest = this.remain();
      v = Math.min(this.want, 0.5 + rest * 3.2);
      this.v = damp(this.v, v, 7, dt);
      step = this.v * dt;
      while (step > 0 && this.way.length) {
        const { p, node } = this.way[0],
          dx = p[0] - this.x,
          dz = p[1] - this.z,
          d = Math.hypot(dx, dz);
        if (d > 0.02) this.face = Math.atan2(dx, dz);
        if (d <= step) {
          this.x = p[0];
          this.z = p[1];
          step -= d;
          this.way.shift();
          if (node) this.at = node;
        } else {
          this.x += (dx / d) * step;
          this.z += (dz / d) * step;
          step = 0;
        }
      }
      this.ctx.shadowsDirty();
      if (!this.way.length) {
        this.back = this.after;
        this.after = null;
        this.finish();
      }
    } else {
      this.v = damp(this.v, this.pulled && !this.sit ? this.pull / Math.max(dt, 1e-3) : 0, 14, dt);
      this.pulled = false;
      this.face = this.goal;
    }
    const da = wrap(this.face - this.root.rotation.y);
    this.root.rotation.y += da * Math.min(1, dt * (this.way.length ? 10 : 7));
  }
  private remain() {
    let L = 0,
      x = this.x,
      z = this.z;
    for (const w of this.way) {
      L += Math.hypot(w.p[0] - x, w.p[1] - z);
      x = w.p[0];
      z = w.p[1];
    }
    return L;
  }
  private show() {
    const c = this.cur,
      n = this.n;
    this.root.position.set(this.x, this.floor, this.z);
    n.body.position.y = this.hip + c[J.y];
    n.legL.position.y = n.legR.position.y = this.hip + c[J.y];
    n.body.rotation.set(c[J.lean], c[J.twist], c[J.tilt]);
    n.head.rotation.set(c[J.nod] - c[J.lean] * 0.6, c[J.turn], 0, 'YXZ');
    n.armL.rotation.set(-c[J.aL], 0, c[J.oL], 'ZXY');
    n.armR.rotation.set(-c[J.aR], 0, -c[J.oR], 'ZXY');
    n.foreL.rotation.x = -c[J.eL];
    n.foreR.rotation.x = -c[J.eR];
    n.legL.rotation.x = -c[J.hL];
    n.legR.rotation.x = -c[J.hR];
    n.shinL.rotation.x = c[J.kL];
    n.shinR.rotation.x = c[J.kR];
  }
}
const TMP = new THREE.Vector3();
