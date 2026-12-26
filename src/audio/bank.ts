// Кладовая звуков: рецепты выпекаются в буферы мелкими порциями между кадрами, по одному разу за игру.
import { cook, type Recipe, type Take } from './dsp';
import { SMALL } from './shots-small';
import { SHOP } from './shots-shop';
import { BEDS } from './beds';
export const SHOTS: Record<string, Recipe> = { ...SMALL, ...SHOP };
export const BOOK: Record<string, Recipe> = { ...SHOTS, ...BEDS };
/** Число из имени: зерно случайных чисел, у каждого звука своё и постоянное. */
export const seedOf = (name: string) => [...name].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
export class Bank {
  private takes = new Map<string, Take>();
  private bufs = new Map<string, AudioBuffer>();
  private last = new Map<string, number>();
  private queue: string[] = [];
  private jobs = new Map<string, Generator<void, Take>>();
  constructor() {
    const more: string[] = [];
    for (const n in SHOTS) {
      this.queue.push(n + ':0');
      for (let i = 1; i < (SHOTS[n].n ?? 1); i++) more.push(`${n}:${i}`);
    }
    for (const n in BEDS) this.queue.push(n + ':0');
    this.queue.push(...more);
  }
  get left() {
    return this.queue.length;
  }
  /** Поработать не дольше ms: шаг — один слой звука. */
  work(ms: number) {
    const end = performance.now() + ms;
    while (this.queue.length && performance.now() < end) this.step(this.queue[0]);
  }
  /** Нужен скоро: в начало очереди. */
  hurry(name: string) {
    const key = name + ':0',
      i = this.queue.indexOf(key);
    if (i > 0) {
      this.queue.splice(i, 1);
      this.queue.unshift(key);
    }
  }
  private step(key: string) {
    let g = this.jobs.get(key);
    if (!g) {
      const [n, i] = key.split(':');
      this.jobs.set(key, (g = cook(BOOK[n], seedOf(n), +i)));
    }
    const r = g.next();
    if (!r.done) return;
    this.takes.set(key, r.value);
    this.jobs.delete(key);
    this.queue.splice(this.queue.indexOf(key), 1);
  }
  private buffer(ac: BaseAudioContext, key: string) {
    let b = this.bufs.get(key);
    if (b) return b;
    const t = this.takes.get(key);
    if (!t) return null;
    b = ac.createBuffer(1, t.d.length, t.sr);
    b.copyToChannel(t.d, 0);
    this.bufs.set(key, b);
    this.takes.delete(key);
    return b;
  }
  /** Петля; null — ещё не готова. */
  bed(ac: BaseAudioContext, name: string) {
    const b = this.buffer(ac, name + ':0');
    if (!b) this.hurry(name);
    return b;
  }
  /** Случайный из готовых вариантов, не тот же, что в прошлый раз. Не готов ни один — выпечь сразу. */
  shot(ac: BaseAudioContext, name: string) {
    const n = SHOTS[name]?.n ?? 1,
      prev = this.last.get(name) ?? -1,
      from = (Math.random() * n) | 0;
    for (let q = 0; q < n; q++) {
      const i = (from + q) % n;
      if (i === prev && n > 1) continue;
      const b = this.buffer(ac, `${name}:${i}`);
      if (b) {
        this.last.set(name, i);
        return b;
      }
    }
    const key = name + ':0';
    while (!this.bufs.has(key) && !this.takes.has(key)) this.step(key);
    this.last.set(name, 0);
    return this.buffer(ac, key);
  }
}
