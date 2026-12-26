// Непрерывные звуки: какие петли, где стоят, как меняются от силы k и характера tone.
import type { Ctx, LoopName } from '../core/types';
import { AT, CRANE, EXHIBIT_AT, MACHINE } from '../core/layout';
import type { Bank } from './bank';
import type { BedName } from './beds';
import { db } from './dsp';
import { Glide, Spot, at3, clamp, hear, type Bus, type Engine, type Heard } from './engine';
interface P3 {
  x: number;
  y: number;
  z: number;
}
/** Что сейчас делать петле: уровни слоёв, скорость, срез. */
interface Mix {
  g: [number, number];
  rate: number;
  lp: number;
}
interface LoopDef {
  beds: BedName[];
  /** null — весь цех вокруг. */
  pos: P3 | 'arc' | null;
  /** Поправка громкости, дБ (к громкости петли из beds.ts). */
  gain?: number;
  /** Скорость отклика, с. */
  tau: number;
  /** Глохнет без питания. */
  power?: boolean;
  /** В музее звучит у экспоната, а не за стеной. */
  exhibit?: P3;
  mix(k: number, tone: number | undefined, m: Mix, power: number): void;
}
const plain = (from: number, to: number) => (k: number, _: number | undefined, m: Mix) => {
  m.g[0] = k;
  m.rate = from + (to - from) * k;
  m.lp = 17000;
};
export const LOOPS: Record<LoopName, LoopDef> = {
  hall: {
    beds: ['air', 'hum'],
    pos: null,
    tau: 0.5,
    mix(k, _, m, power) {
      m.g[0] = k * (0.45 + 0.55 * power);
      m.g[1] = k * power;
      m.rate = 1;
      m.lp = 17000;
    },
  },
  // машины раскручиваются: скорость растёт вместе с силой
  chiller: { beds: ['chiller'], pos: at3(AT.chiller), tau: 0.8, power: true, mix: plain(0.62, 1) },
  filter: { beds: ['filter'], pos: at3(AT.filter), tau: 1, power: true, mix: plain(0.5, 1) },
  laser: {
    beds: ['silk', 'rough'],
    pos: 'arc',
    tau: 0.05,
    power: true,
    exhibit: at3(EXHIBIT_AT.cut),
    mix(k, tone = 0, m) {
      const q = clamp(tone, 0, 1);
      m.g[0] = k * Math.cos(q * 1.42);
      m.g[1] = k * Math.sin(q * 1.57) ** 1.3;
      m.rate = 0.93 + 0.1 * k - 0.1 * q;
      m.lp = 17000 - 8500 * q;
    },
  },
  gas: {
    beds: ['gas'],
    pos: 'arc',
    tau: 0.1,
    exhibit: at3(EXHIBIT_AT.cut),
    // давление: доля 0..1 или сразу бары (до 20)
    mix(k, tone = 0.5, m) {
      const p = tone > 1 ? clamp(tone / 20, 0.05, 1) : clamp(tone, 0, 1);
      m.g[0] = k * (0.3 + 0.7 * p);
      m.rate = 0.7 + 0.5 * p;
      m.lp = 1900 * 8 ** p;
    },
  },
  crane: { beds: ['crane'], pos: { x: CRANE.x + 1.5, y: CRANE.y, z: CRANE.z }, tau: 0.12, power: true, mix: plain(0.82, 1.04) },
  servo: {
    beds: ['servo'],
    pos: at3(MACHINE.bed),
    tau: 0.05,
    power: true,
    exhibit: at3(EXHIBIT_AT.motion),
    mix(k, tone = k, m) {
      const v = clamp(tone, 0, 1);
      m.g[0] = k * (0.35 + 0.65 * v);
      m.rate = 0.45 + 1.15 * v;
      m.lp = 2500 + 9000 * v;
    },
  },
  conveyor: { beds: ['conveyor'], pos: at3(AT.crate), tau: 0.12, power: true, mix: plain(0.7, 1.05) },
  grinder: {
    beds: ['grinder'],
    pos: { x: AT.deburr[0], y: 0.9, z: AT.deburr[2] },
    tau: 0.15,
    power: true,
    mix(k, tone = k, m) {
      const v = clamp(tone, 0, 1);
      m.g[0] = k;
      m.rate = 0.6 + 0.4 * Math.min(1, k * 1.5) - 0.05 * v;
      m.lp = 3200 + 11000 * v;
    },
  },
};
/** Одна петля. Источники живут, только пока слышны. */
class Loop {
  k = 0;
  tone: number | undefined;
  private spot: Spot | null = null;
  private src: { s: AudioBufferSourceNode; g: GainNode; level: Glide; rate: Glide }[] = [];
  private bus: Bus = 'shop';
  private idle = 0;
  constructor(readonly def: LoopDef) {}
  update(e: Engine, bank: Bank, ctx: Ctx, dt: number, m: Mix, w: Heard) {
    const { def } = this,
      { env } = ctx,
      now = e.ac.currentTime,
      k = clamp(this.k, 0, 1.5) * (def.power ? env.power : 1);
    if (k <= 0.001 && !this.spot) return;
    const show = !!def.exhibit && env.studio > 0.5,
      bus: Bus = show ? 'near' : 'shop';
    if (k > 0.001) {
      this.idle = 0;
      if (this.spot && bus !== this.bus) this.stop(e);
      if (!this.spot && !this.start(e, bank, bus)) return;
    } else if ((this.idle += dt) > def.tau * 5 + 0.1) return this.stop(e);
    m.g[0] = m.g[1] = 0;
    def.mix(k, this.tone, m, env.power);
    const p = show ? def.exhibit! : def.pos === 'arc' ? env.arc.pos : def.pos;
    w.gain = 1;
    w.pan = 0;
    w.lp = 17000;
    if (p) hear(ctx.camera, p.x, p.y, p.z, w);
    const s = this.spot!;
    s.gain.to(w.gain * db(def.gain ?? 0), now, 0.08);
    s.pan.to(w.pan, now, 0.08);
    s.lp.to(Math.min(w.lp, m.lp), now, 0.08);
    for (let i = 0; i < this.src.length; i++) {
      this.src[i].level.to(m.g[i], now, def.tau);
      this.src[i].rate.to(m.rate, now, def.tau);
    }
  }
  private start(e: Engine, bank: Bank, bus: Bus) {
    const { ac } = e,
      now = ac.currentTime,
      bufs = this.def.beds.map(b => bank.bed(ac, b));
    if (bufs.some(b => !b)) return false;
    this.bus = bus;
    this.spot = new Spot(ac, e.bus[bus]);
    for (const b of bufs) {
      const s = ac.createBufferSource(),
        g = ac.createGain(),
        level = new Glide(g.gain),
        rate = new Glide(s.playbackRate);
      s.buffer = b;
      s.loop = true;
      level.to(0, now, 0);
      s.connect(g).connect(this.spot.in);
      s.start(now, Math.random() * b!.duration);
      this.src.push({ s, g, level, rate });
    }
    e.held += bufs.length;
    return true;
  }
  /** Убрать с коротким спадом, узлы отсоединить. */
  stop(e: Engine) {
    if (!this.spot) return;
    const now = e.ac.currentTime,
      spot = this.spot;
    e.held -= this.src.length;
    this.src.forEach((q, i) => {
      q.g.gain.setTargetAtTime(0, now, 0.015);
      q.s.stop(now + 0.1);
      q.s.onended = () => {
        q.s.disconnect();
        q.g.disconnect();
        if (!i) spot.free();
      };
    });
    this.src = [];
    this.spot = null;
  }
  get on() {
    return !!this.spot;
  }
}
export class Loops {
  private all = {} as Record<LoopName, Loop>;
  private list: Loop[] = [];
  private m: Mix = { g: [0, 0], rate: 1, lp: 17000 };
  private w: Heard = { gain: 1, pan: 0, lp: 17000 };
  constructor() {
    for (const n in LOOPS) this.list.push((this.all[n as LoopName] = new Loop(LOOPS[n as LoopName])));
    this.all.hall.k = 1;
  }
  set(n: LoopName, k: number, tone?: number) {
    const l = this.all[n];
    if (!l) return;
    l.k = Number.isFinite(k) ? k : 0;
    l.tone = tone;
  }
  k(n: LoopName) {
    return this.all[n].k;
  }
  update(e: Engine, bank: Bank, ctx: Ctx, dt: number) {
    for (const l of this.list) l.update(e, bank, ctx, dt, this.m, this.w);
  }
}
