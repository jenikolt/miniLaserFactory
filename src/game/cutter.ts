// Исполнитель программы: ведёт голову по траектории, управляет искрами и звуком, останавливается на происшествиях.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { MACHINE } from '../core/layout';
import { damp } from '../core/anim';
import type { CutResult, GasId, Plan } from './schema';
import { sample } from './geo';
/** Толщина листа в сцене: преувеличена, чтобы 1 мм и 10 мм различались на глаз. */
export const thick = (t: number) => 0.01 + t * 0.0042;
interface Job {
  plan: Plan;
  ox: number;
  oy: number;
  d: number;
  result: CutResult;
  /** Давление газа: азот шипит громче и выше кислорода. */
  bar: number;
  gas: GasId;
  stops: { at: number; run(): Promise<void> }[];
  progress?(k: number, parts: number, left: number): void;
  ok(): void;
}
export class Cutter {
  speed = 1;
  paused = false;
  t = 0;
  parts = 0;
  readonly head: [number, number] = [...MACHINE.park];
  private job: Job | null = null;
  private hint = 0;
  private h = 0.12;
  private uiT = 0;
  private holding = false;
  private pos = new THREE.Vector3();
  constructor(private ctx: Ctx) {}
  get running() {
    return !!this.job;
  }
  /** from — секунда программы, с которой продолжить: вырезанное раньше появляется сразу, без искр и звуков. */
  start({ from = 0, ...o }: Omit<Job, 'ok' | 'stops' | 'ox' | 'oy'> & { stops?: Job['stops']; ox?: number; oy?: number; from?: number }) {
    this.stop();
    this.t = from;
    this.hint = 0;
    this.parts = from ? this.ctx.entities.sheet.advance(from, 0.03).filter(e => e === 'part').length : 0;
    this.paused = this.holding = false;
    return new Promise<void>(ok => {
      this.job = { ox: 0, oy: 0, ...o, stops: [...(o.stops ?? [])].sort((a, b) => a.at - b.at), ok };
    });
  }
  /** Оборвать программу (уход с шага). */
  stop() {
    const j = this.job;
    this.job = null;
    this.quiet();
    j?.ok();
  }
  private quiet() {
    const { process, audio } = this.ctx;
    process.cutting({ on: false });
    audio.loop('laser', 0);
    audio.loop('gas', 0);
    audio.loop('servo', 0);
  }
  update(dt: number) {
    const j = this.job;
    if (!j || this.holding) return;
    const { entities: e, process, audio } = this.ctx;
    if (this.paused) return this.quiet();
    this.t += dt * this.speed;
    const stop = j.stops[0];
    if (stop && this.t >= stop.at * j.plan.total) {
      j.stops.shift();
      this.holding = true;
      this.quiet();
      void stop.run().then(() => (this.holding = false));
      return;
    }
    const s = sample(j.plan, this.t, this.hint),
      on = s.k !== 'rapid',
      x = j.ox + s.x,
      y = j.oy + s.y;
    this.hint = s.i;
    this.h = damp(this.h, on ? j.d + 0.014 : j.d + 0.07, 22, dt);
    e.machine.head(x, y, this.h);
    this.head[0] = x;
    this.head[1] = y;
    this.pos.set(MACHINE.bed[0] + x, MACHINE.bed[1] + j.d, MACHINE.bed[2] - y);
    process.cutting({ on, pos: this.pos, pierce: s.k === 'pierce', d: j.d, result: j.result, gas: j.gas });
    const rough = 1 - j.result.score / 100;
    audio.loop('laser', on ? 1 : 0, rough);
    audio.loop('gas', on ? 0.7 : 0.25, j.bar);
    audio.loop('servo', on ? 0.25 : 0.8, on ? 0.3 : 0.9);
    for (const ev of e.sheet.advance(this.t, dt))
      if (ev === 'part') {
        this.parts++;
        audio.play('partDrop', { pos: this.pos });
        this.ctx.events.emit('shop', { what: 'part' });
      } else if (this.speed < 5) audio.play('slug', { pos: this.pos });
    if ((this.uiT -= dt) <= 0) {
      this.uiT = 0.15;
      j.progress?.(Math.min(1, this.t / j.plan.total), this.parts, Math.max(0, (j.plan.total - this.t) / this.speed));
    }
    if (this.t >= j.plan.total) {
      j.progress?.(1, this.parts, 0);
      this.stop();
    }
  }
}
