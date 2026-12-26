// Приёмник в углу отдыха: включили — шорох эфира, потом музыка. Проходы пишутся заранее и сменяют друг друга встык.
import type * as THREE from 'three';
import { AT } from '../core/layout';
import type { Bank } from './bank';
import { Spot, at3, hear, type Engine, type Heard, type Voice } from './engine';
import { RSR, STATIONS, play, type Pass } from './tunes';
const HERE = at3(AT.coffee);
/** Громкость у приёмника: музыка — фон, а не концерт. С расстоянием слабеет вдвое медленнее прочего, иначе из общего вида её нет. */
const LEVEL = 0.031;
export class Radio {
  on = false;
  station = -1;
  private key = 0;
  private job: Generator<void, Pass> | null = null;
  private ready: Pass | null = null;
  private src: AudioBufferSourceNode | null = null;
  private old: AudioBufferSourceNode | null = null;
  /** Когда начнётся следующий проход. */
  private next = 0;
  private spot: Spot | null = null;
  private tail: AudioNode[] = [];
  private w: Heard = { gain: 1, pan: 0, lp: 17000 };
  private quiet = 0;
  /** Шорох эфира: обрывается вместе с выключением. */
  private hiss: Voice | null = null;
  constructor(private bank: Bank) {}
  set(on: boolean, e: Engine | null) {
    if (on === this.on) return;
    this.on = on;
    if (!on) return this.stop(e);
    this.station = (this.station + 1) % STATIONS.length;
    this.key = Math.floor(Math.random() * 5) - 2;
    this.next = 0;
    this.ready = null;
    this.write();
    if (e) this.noise(e);
  }
  private write() {
    this.job = play(STATIONS[this.station], (Math.random() * 1e9) | 0, this.key);
  }
  private noise(e: Engine) {
    const b = this.bank.shot(e.ac, 'tuning');
    if (b) this.hiss = e.shot(b, { bus: 'shop', gain: 1, rate: 1, pos: HERE });
    this.next = e.ac.currentTime + 0.95;
  }
  /** duck 0..1 — работает станок, музыка уступает. */
  update(e: Engine, cam: THREE.PerspectiveCamera, dt: number, duck: number) {
    if (!this.on) {
      if (this.quiet > 0 && (this.quiet -= dt) <= 0) this.free();
      return;
    }
    if (!this.next) this.noise(e);
    if (this.job) {
      const end = performance.now() + (this.src ? 1 : 3);
      do {
        const r = this.job.next();
        if (r.done) {
          this.ready = r.value;
          this.job = null;
          break;
        }
      } while (performance.now() < end);
    }
    const { ac } = e,
      now = ac.currentTime;
    if (this.ready && now > this.next - 0.6) {
      if (!this.spot) this.build(e);
      const p = this.ready,
        b = ac.createBuffer(1, p.d.length, RSR),
        s = ac.createBufferSource(),
        at = Math.max(now + 0.02, this.next);
      b.copyToChannel(p.d, 0);
      s.buffer = b;
      s.connect(this.tail[0]);
      s.onended = () => {
        s.disconnect();
        if (this.old === s) this.old = null;
      };
      s.start(at);
      this.old = this.src;
      this.src = s;
      this.next = at + p.sec;
      this.ready = null;
      this.write();
    }
    if (!this.spot) return;
    hear(cam, HERE.x, HERE.y + 1, HERE.z, this.w);
    this.spot.gain.to(this.src ? Math.sqrt(this.w.gain) * LEVEL * (1 - 0.45 * duck) : 0, now, 0.25);
    this.spot.pan.to(this.w.pan, now, 0.1);
    this.spot.lp.to(Math.min(4200, this.w.lp), now, 0.1);
  }
  /** Маленький динамик: без баса и воздуха, с горбом в середине. */
  private build(e: Engine) {
    const { ac } = e,
      hp = ac.createBiquadFilter(),
      mid = ac.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 230;
    mid.type = 'peaking';
    mid.frequency.value = 1150;
    mid.Q.value = 0.8;
    mid.gain.value = 5;
    this.spot = new Spot(ac, e.radio);
    hp.connect(mid).connect(this.spot.in);
    this.tail = [hp, mid];
    e.held += 1;
    this.engine = e;
  }
  private engine: Engine | null = null;
  private stop(e: Engine | null) {
    this.job = null;
    this.ready = null;
    if (e && this.hiss) e.hush(this.hiss);
    this.hiss = null;
    if (!e || !this.spot) return;
    const now = e.ac.currentTime;
    this.spot.gain.to(0, now, 0.03);
    for (const s of [this.src, this.old]) s?.stop(now + 0.25);
    this.src = this.old = null;
    this.quiet = 0.4;
  }
  private free() {
    for (const n of this.tail) n.disconnect();
    this.tail = [];
    this.spot?.free();
    this.spot = null;
    if (this.engine) this.engine.held -= 1;
  }
}
