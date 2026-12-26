// Радио: три станции — вальс, босанова, спокойный электро. Гармония и тема написаны, украшения, голоса и ритм каждый раз новые.
import { rng } from '../core/anim';
import type { Rnd, Samples } from './dsp';
/** Полоса динамика узкая — хватает 22 кГц. */
export const RSR = 22050;
type Chord = [bass: number, ...tones: number[]];
const NOTE: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** «Eb5» → 75. */
export const midi = (s: string) => {
  const m = /^([A-G])([b#]?)(\d)$/.exec(s)!;
  return NOTE[m[1]] + (m[2] === 'b' ? -1 : m[2] === '#' ? 1 : 0) + 12 * (+m[3] + 1);
};
/** Аккорды: бас и середина. */
const CH: Record<string, Chord> = Object.fromEntries(
  Object.entries({
    F: 'F2 A3 C4 F4',
    F7: 'F2 A3 C4 Eb4',
    Dm: 'D2 A3 D4 F4',
    Gm: 'G2 Bb3 D4 G4',
    C7: 'C2 Bb3 C4 E4',
    Bb: 'Bb1 Bb3 D4 F4',
    Bbm: 'Bb1 Bb3 Db4 F4',
    Am: 'A1 A3 C4 E4',
    Dm9: 'D2 F3 A3 C4 E4',
    G13: 'G1 F3 B3 E4',
    C9: 'C2 E3 B3 D4',
    A7: 'A1 G3 C#4 E4',
    Fj: 'F2 E3 A3 C4',
    Fm6: 'F2 D3 Ab3 C4',
    Em7: 'E2 G3 B3 D4',
    C6: 'C2 E3 A3 D4',
    Am9: 'A1 G3 B3 C4 E4',
    Fmaj: 'F1 A3 C4 E4',
    Cadd: 'C2 G3 D4 E4',
    G6: 'G1 G3 B3 E4',
    Dm7: 'D2 A3 C4 F4',
  }).map(([k, v]) => [k, v.split(' ').map(midi) as unknown as Chord]),
);
/** Такт темы: «A4:2 C5» — нота и длительность в долях, r — пауза. */
const TUNE = {
  waltz: {
    bpm: 132,
    beats: 3,
    chords: 'F Dm Gm C7 F Dm Gm C7 F F7 Bb Bbm F C7 F F Bb C7 Am Dm Gm C7 F F7 Bb Bbm F Dm Gm C7 F C7',
    tune:
      'A4:2 C5|D5:2 A4|Bb4 A4 G4|G4:2 E4|A4:2 C5|F5:2 D5|Bb4 D5 F5|E5:3|F5:2 C5|Eb5 D5 C5|D5:2 Bb4|Db5:2 Bb4|C5:1.5 A4:.5 F4|G4 A4 Bb4|A4:3|r:2 C5|' +
      'D5 F5 D5|E5 C5 Bb4|C5:2 E5|D5:2 A4|Bb4 D5 G5|E5 F5:.5 E5:.5 C5|A5:2 F5|Eb5:2 C5|D5 Bb4 D5|Db5 Bb4 F5|C5:2 A4|D5 C5 A4|Bb4:2 G4|E4 G4 Bb4|A4:2 r|r G4 C5',
  },
  bossa: {
    bpm: 126,
    beats: 4,
    chords: 'Dm9 G13 C9 A7 Dm9 G13 C9 C6 Fj Fm6 Em7 A7 Dm9 G13 C9 A7 Dm9 G13 Em7 A7 Dm9 G13 C6 C9',
    tune:
      'r:.5 A4:.5 C5:.5 E5 D5:1.5|B4:1.5 D5:.5 E5:2|G4:1.5 B4:.5 D5:2|C#5:1.5 E5:.5 G5 E5|F5:1.5 E5:.5 D5:.5 A4:1.5|B4 A4:.5 B4:.5 D5 B4|E5:3 r|r:2 G4:.5 A4:.5 C5|' +
      'E5:1.5 C5:.5 A4:2|D5:1.5 C5:.5 Ab4:2|G4:1.5 B4:.5 D5:2|C#5:1.5 B4:.5 A4 G4|F4 A4 C5:.5 D5:1.5|F5:1.5 D5:.5 B4:2|E5 G4 B4:2|r E5 C#5 A4|' +
      'r:.5 A4:.5 C5:.5 E5 D5:1.5|E5:1.5 D5:.5 B4:2|D5:1.5 B4:.5 G4:2|C#5 E5 G5:2|F5:1.5 E5:.5 C5:2|B4 D5:.5 C5:.5 B4 A4|C5:3 r|r:4',
  },
  electro: {
    bpm: 92,
    beats: 4,
    chords: 'Am9 Fmaj Cadd G6 Am9 Fmaj Dm7 Em7 Fmaj G6 Am9 Cadd Fmaj G6 Am9 Am9',
    tune: 'r:4|r:4|r:4|r:2 D5 E5|E5:3 D5|C5:3 A4|F5:2 E5 D5|B4:4|A4 C5 E5:2|D5:3 B4|C5:2 E5:2|G5:3 E5|A5:2 G5 E5|D5:2 B4:2|A4:4|r:4',
  },
};
export type Station = keyof typeof TUNE;
export const STATIONS = Object.keys(TUNE) as Station[];
export interface Note {
  /** Доля от начала, длина в долях, высота; g — сила. */
  at: number;
  len: number;
  n: number;
  g: number;
}
/** Разбор темы: ноты с долями и аккорды по тактам. */
export function score(st: Station) {
  const { beats, bpm, chords, tune } = TUNE[st],
    bars = tune.split('|').map((b, i) => {
      let at = i * beats;
      return b.split(' ').flatMap(x => {
        const [n, l] = x.split(':'),
          len = l ? +l : 1,
          from = at;
        at += len;
        return n === 'r' ? [] : [{ at: from, len, n: midi(n), g: 1 } as Note];
      });
    }),
    list = chords.split(' ');
  return { beats, bpm, bars, chords: list.map(c => CH[c]), names: list, sec: (bars.length * beats * 60) / bpm };
}
/** Украсить тему: форшлаг, опевание, раздробленная долгая нота, иногда аккордовый звук вместо написанного. */
export function vary(bars: Note[][], chords: Chord[], beats: number, r: Rnd): Note[][] {
  return bars.map((bar, i) => {
    const tones = chords[i].slice(1).map(n => n % 12);
    return bar.flatMap(q => {
      const n = { ...q, g: q.g * (0.85 + r() * 0.3) * (q.at % beats === 0 ? 1.08 : 1) },
        up = [1, 2, 3, 4].find(d => tones.includes((q.n + d) % 12)) ?? 0,
        dice = r();
      if (q.len >= 2 && dice < 0.3 && up)
        return [
          { ...n, len: q.len - 1 },
          { ...n, at: q.at + q.len - 1, len: 0.5, n: q.n + up, g: n.g * 0.8 },
          { ...n, at: q.at + q.len - 0.5, len: 0.5, g: n.g * 0.75 },
        ];
      if (q.len >= 1 && dice > 0.9 && up)
        return [
          { ...n, len: 0.16, n: q.n + up, g: n.g * 0.6 },
          { ...n, at: q.at + 0.12, len: q.len - 0.12 },
        ];
      return [n];
    });
  });
}
// ——— инструменты: таблица одного периода и огибающая
const TN = 1024;
const table = (h: number[]) => {
  const t = new Float32Array(TN + 1);
  for (let i = 0; i <= TN; i++) for (let k = 0; k < h.length; k++) t[i] += h[k] * Math.sin((i / TN) * Math.PI * 2 * (k + 1));
  return t;
};
const REED = table([0.7, 0.42, 0.34, 0.2, 0.16, 0.08, 0.05]),
  CLAR = table([1, 0.06, 0.42, 0.05, 0.2, 0.03, 0.08]),
  FLUTE = table([1, 0.22, 0.08, 0.02]),
  EP = table([1, 0.18, 0.06]),
  BELL = table([0, 0, 0, 1, 0, 0, 0.3]),
  BASS = table([1, 0.5, 0.22, 0.1, 0.05]),
  PAD = table([1, 0.42, 0.26, 0.14, 0.1, 0.05]),
  ARP = table([1, 0, 0.24, 0, 0.1, 0, 0.04]);
interface Osc {
  a: number;
  /** Спад на длине ноты; 0 — тянется. */
  d: number;
  rel: number;
  vib?: number;
  /** Расстройка второго голоса, доля. */
  two?: number;
}
class Desk {
  d: Samples;
  constructor(
    sec: number,
    readonly spb: number,
    readonly r: Rnd,
  ) {
    this.d = new Float32Array(Math.round(sec * RSR));
  }
  osc(t: Float32Array, at: number, len: number, n: number, g: number, o: Osc) {
    const { d } = this,
      f = 440 * 2 ** ((n - 69) / 12),
      i0 = Math.round((at * this.spb + this.r() * 0.006) * RSR),
      hold = Math.round(len * this.spb * RSR),
      total = Math.min(d.length - i0, hold + Math.round(o.rel * RSR)),
      na = o.a * RSR,
      nr = o.rel * RSR,
      fall = o.d ? Math.exp(-1 / (o.d * RSR)) : 1,
      inc = (f * TN) / RSR;
    let p = this.r() * TN,
      p2 = this.r() * TN,
      e = 1,
      w = inc;
    const k2 = o.two ? 1 + o.two : 0;
    for (let i = 0; i < total; i++) {
      if (o.vib && (i & 31) === 0) w = inc * (1 + o.vib * Math.sin((i / RSR) * 33) * Math.min(1, i / (RSR * 0.3)));
      p += w;
      if (p >= TN) p -= TN;
      let y = t[p | 0];
      if (k2) {
        p2 += w * k2;
        if (p2 >= TN) p2 -= TN;
        y = 0.6 * (y + t[p2 | 0]);
      }
      const up = i < na ? i / na : 1,
        dn = i > hold ? 1 - (i - hold) / nr : 1;
      d[i0 + i] += y * g * e * up * dn * dn;
      e *= fall;
    }
  }
  /** Щипок гитары: струна Карплуса — Стронга. */
  pluck(at: number, len: number, n: number, g: number, soft = 0.5) {
    const { d, r } = this,
      f = 440 * 2 ** ((n - 69) / 12),
      period = RSR / f - 0.5,
      L = Math.floor(period),
      fr = period - L,
      s = new Float32Array(L + 1),
      i0 = Math.round((at * this.spb + r() * 0.008) * RSR),
      hold = len * this.spb * RSR,
      n1 = Math.min(d.length - i0, Math.round(hold + RSR * 0.12));
    let lp = 0,
      mean = 0;
    for (let i = 0; i <= L; i++) {
      lp += (r() * 2 - 1 - lp) * (1 - soft);
      s[i] = lp;
      mean += lp / (L + 1);
    }
    for (let i = 0; i <= L; i++) s[i] -= mean;
    let p = 0,
      prev = 0;
    for (let i = 0; i < n1; i++) {
      const q = p + 1 > L ? 0 : p + 1,
        x = s[p] * (1 - fr) + s[q] * fr,
        y = 0.5 * (x + prev) * 0.9965;
      prev = x;
      d[i0 + i] += x * g * (i > hold ? 1 - (i - hold) / (n1 - hold) : 1) * Math.min(1, i / 20);
      s[p] = y;
      p = q;
    }
  }
  /** Ударные: шум с фильтром первого порядка сверху и снизу. */
  noise(at: number, dur: number, g: number, lo: number, hi: number, a = 0.001) {
    const { d, r } = this,
      i0 = Math.round(at * this.spb * RSR),
      n = Math.min(d.length - i0, Math.round(dur * 5 * RSR)),
      kl = 1 - Math.exp((-6.283 * hi) / RSR),
      kh = 1 - Math.exp((-6.283 * lo) / RSR),
      fall = Math.exp(-1 / (dur * RSR));
    let x = 0,
      y = 0,
      e = 1;
    for (let i = 0; i < n; i++) {
      x += (r() * 2 - 1 - x) * kl;
      y += (x - y) * kh;
      d[i0 + i] += (x - y) * g * e * Math.min(1, i / (a * RSR));
      e *= fall;
    }
  }
  kick(at: number, g: number) {
    const { d } = this,
      i0 = Math.round(at * this.spb * RSR),
      n = Math.min(d.length - i0, Math.round(0.24 * RSR));
    let p = 0;
    for (let i = 0; i < n; i++) {
      const t = i / RSR;
      p += (6.283 * (62 + 110 * Math.exp(-t * 38))) / RSR;
      d[i0 + i] += Math.sin(p) * g * Math.exp(-t * 15) * (1 - i / n);
    }
  }
}
const lead = (k: Desk, v: number, q: Note, g: number) => {
  if (v === 0) k.osc(REED, q.at, q.len * 0.92, q.n, g * 0.62, { a: 0.03, d: 0, rel: 0.07, two: 0.006 });
  else if (v === 1) k.osc(CLAR, q.at, q.len * 0.94, q.n, g * 0.8, { a: 0.035, d: 0, rel: 0.08, vib: 0.004 });
  else if (v === 2) k.osc(FLUTE, q.at, q.len * 0.95, q.n + 12, g * 0.62, { a: 0.05, d: 0, rel: 0.09, vib: 0.006 });
  else {
    k.osc(EP, q.at, q.len, q.n, g, { a: 0.004, d: 0.55, rel: 0.12, two: 0.0015 });
    k.osc(BELL, q.at, Math.min(q.len, 0.5), q.n, g * 0.12, { a: 0.002, d: 0.08, rel: 0.05 });
  }
};
/** Один проход мелодии: sec — длина музыки, дальше ещё секунда хвоста под стык со следующим проходом. */
export interface Pass {
  d: Samples;
  sec: number;
}
/** key — сдвиг тона, постоянный для включения; seed — украшения этого прохода. */
export function* play(st: Station, seed: number, key: number): Generator<void, Pass> {
  const s = score(st),
    r = rng(seed),
    k = new Desk(s.sec + 1.2, 60 / s.bpm, r),
    tune = vary(s.bars, s.chords, s.beats, r),
    B = s.beats,
    voice = [st === 'waltz' ? [0, 1] : st === 'bossa' ? [2, 3] : [3, 1]].flat(),
    first = r() < 0.5 ? 0 : 1,
    half = s.bars.length / 2,
    arp = [
      [0, 1, 2, 3, 2, 1, 2, 3],
      [0, 2, 1, 3, 2, 3, 1, 2],
      [0, 1, 3, 2, 0, 3, 1, 2],
    ][(r() * 3) | 0];
  for (let b = 0; b < tune.length; b++) {
    const [root, ...ch] = s.chords[b],
      at = b * B,
      low = root + key,
      five = low + (root < 41 ? 7 : -5);
    // вторая половина — другим голосом
    for (const q of tune[b]) lead(k, voice[(first + (b >= half ? 1 : 0)) % 2], { ...q, n: q.n + key }, 0.34 * q.g);
    if (st === 'waltz') {
      k.osc(BASS, at, 0.9, b % 2 ? five : low, 0.5, { a: 0.006, d: 0.3, rel: 0.1 });
      for (const [x, g] of [
        [1, 0.3],
        [2, 0.24],
      ])
        for (const [i, n] of ch.entries()) k.pluck(at + x + i * 0.012, 0.42, n + key, g, 0.55);
      k.noise(at + 1, 0.035, 0.1, 1500, 5000);
      k.noise(at + 2, 0.03, 0.08, 1500, 5000);
      if (b % 8 === 7) k.osc(EP, at + 2, 1, ch[ch.length - 1] + key + 12, 0.14, { a: 0.004, d: 0.4, rel: 0.2 });
    } else if (st === 'bossa') {
      k.osc(BASS, at, 1.4, low, 0.5, { a: 0.008, d: 0.5, rel: 0.08 });
      k.osc(BASS, at + 1.5, 0.45, five, 0.34, { a: 0.008, d: 0.4, rel: 0.06 });
      k.osc(BASS, at + 2, 1.4, five, 0.46, { a: 0.008, d: 0.5, rel: 0.08 });
      k.osc(BASS, at + 3.5, 0.45, low, 0.32, { a: 0.008, d: 0.4, rel: 0.06 });
      for (const x of b % 2 ? [0.5, 1.5, 3] : [0, 1.5, 2.5])
        for (const [i, n] of ch.entries()) k.pluck(at + x + i * 0.008, 0.62, n + key, x % 1 ? 0.27 : 0.32, 0.5);
      for (const x of b % 2 ? [1, 2.5] : [0, 1.5, 3]) k.noise(at + x, 0.009, 0.42, 1100, 2600);
      for (let x = 0; x < 8; x++) k.noise(at + x / 2, 0.02, x % 2 ? 0.1 : 0.055, 3500, 8000, 0.012);
    } else {
      for (const n of ch) k.osc(PAD, at, B * 0.97, n + key, 0.075, { a: 0.5, d: 0, rel: 0.6, two: 0.007 });
      k.osc(BASS, at, 1.4, low + 12, 0.42, { a: 0.01, d: 0.7, rel: 0.1 });
      k.osc(BASS, at + 2.5, 1.2, low + 12, 0.36, { a: 0.01, d: 0.6, rel: 0.1 });
      for (let x = 0; x < 16; x++) {
        const n = ch[arp[x % 8] % ch.length] + key + 12,
          g = (x % 4 ? 0.1 : 0.14) * (0.8 + 0.4 * r());
        k.osc(ARP, at + x / 4, 0.2, n, g, { a: 0.004, d: 0.12, rel: 0.05 });
        k.osc(ARP, at + x / 4 + 0.75, 0.2, n, g * 0.35, { a: 0.004, d: 0.12, rel: 0.05 });
      }
      if (b > 1) {
        k.kick(at, 0.5);
        k.kick(at + 2, 0.46);
        if (b % 4 === 3) k.kick(at + 3.5, 0.3);
        for (let x = 0; x < 4; x++) k.noise(at + x + 0.5, 0.018, 0.1, 4500, 9000);
        for (const x of [1, 3]) k.noise(at + x, 0.045, 0.2, 900, 3600);
      }
    }
    yield;
  }
  // ровная сила прохода и мягкий перегруз маленького динамика
  let e = 0;
  for (let i = 0; i < k.d.length; i++) e += k.d[i] * k.d[i];
  yield;
  const g = 0.16 / Math.sqrt(e / k.d.length + 1e-9),
    n = k.d.length,
    z = Math.round(RSR * 0.05);
  for (let i = 0; i < n; i++) {
    if (i % 100000 === 99999) yield;
    k.d[i] = Math.tanh(k.d[i] * g * 1.4) * 0.72 * Math.min(1, i / 60, (n - 1 - i) / z);
  }
  return { d: k.d, sec: s.sec };
}
