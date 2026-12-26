// Петли: непрерывные звуки цеха. Каждая бесшовна; характер (tone, k) меняют уровни слоёв, скорость и фильтр в loops.ts.
import { bed, crackle, drone, hiss, jit, modes, plate, span, tone, wob, type Recipe } from './dsp';
const LOW = 22050;
export const BEDS = {
  // ——— фон цеха
  air: {
    sec: 9,
    lv: -40,
    sr: LOW,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 0.33, 9);
      yield* bed(s, { g: 0.2, t: 'lp', f: 150, mod: t => 1 + 0.25 * w(t) });
      yield* bed(s, { g: 0.05, f: 620, q: 0.5, mod: t => 1 + 0.3 * w(t + 3) });
    },
  },
  hum: {
    sec: 7,
    lv: -40,
    sr: LOW,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 0.4, 7);
      yield* drone(
        s,
        [
          [50, 0.8],
          [100, 1],
          [150, 0.3],
          [200, 0.34],
          [300, 0.2],
          [400, 0.08],
          [600, 0.05],
        ],
        0.06,
        t => 1 + 0.12 * w(t),
      );
      yield* drone(
        s,
        [
          [97.4, 0.5],
          [146, 0.3],
        ],
        0.05,
      );
      yield* bed(s, { g: 0.06, f: 380, q: 0.7, mod: t => 1 + 0.15 * w(t + 2) });
    },
  },
  chiller: {
    sec: 8,
    lv: -36,
    sr: LOW,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 1.5, 8);
      yield* drone(
        s,
        [
          [48, 0.9],
          [48.4, 0.5],
          [96, 1],
          [144.2, 0.5],
          [192, 0.42],
          [288, 0.24],
          [384, 0.12],
        ],
        0.07,
      );
      yield* bed(s, { g: 0.13, f: 210, q: 0.9 });
      yield* bed(s, { g: 0.08, f: 900, q: 0.4, mod: t => 1 + 0.12 * w(t) });
      // вода в трубах
      for (let i = 0; i < 80; i++) {
        const f = span(s.r, 380, 1150);
        tone(s, { at: s.r() * 8, dur: 0.045, f: [f, f * 1.45], g: 0.035 * s.r() ** 2, a: 0.006, d: 0.012 });
      }
    },
  },
  filter: {
    sec: 7,
    lv: -36,
    sr: LOW,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 0.6, 7);
      yield* bed(s, { g: 0.24, f: 300, q: 0.5, mod: t => 1 + 0.08 * w(t) });
      yield* bed(s, { g: 0.09, f: 1700, q: 0.4, mod: t => 1 + 0.1 * w(t + 1) });
      yield* drone(
        s,
        [
          [146, 1],
          [147, 0.6],
          [292, 0.4],
          [438, 0.16],
        ],
        0.05,
      );
    },
  },
  // ——— рез
  /** Ровный рез: «рвущийся шёлк» — плотное шипение с мелкой шероховатостью и частым тонким треском. */
  silk: {
    sec: 6,
    lv: -24,
    wrap: true,
    *make(s) {
      const slow = wob(s.r, 3, 6),
        rip = wob(s.r, 330, 6),
        rip2 = wob(s.r, 140, 6);
      yield* bed(s, { g: 0.3, f: 4700, q: 0.5, mod: t => (1 + 0.07 * slow(t)) * (0.8 + 0.42 * rip(t)) });
      yield* bed(s, { g: 0.11, f: 8200, q: 0.8, mod: t => 0.85 + 0.35 * rip(t + 1) });
      yield* bed(s, { g: 0.13, f: 1500, q: 0.6, mod: t => 0.6 + 0.6 * Math.abs(rip2(t)) });
      yield* bed(s, { g: 0.05, f: 420, q: 0.6 });
      crackle(s, { dur: 6, rate: 130, g: 0.62, f: [2600, 9500], len: [0.0004, 0.0016], pow: 4 });
    },
  },
  /** Рваный рез: струя захлёбывается, расплав хлопает и плюётся. */
  rough: {
    sec: 6,
    lv: -23,
    wrap: true,
    *make(s) {
      const chop = wob(s.r, 17, 6),
        gate = (t: number) => 0.12 + 1.5 * Math.max(0, chop(t)) ** 1.6,
        fast = wob(s.r, 90, 6);
      yield* bed(s, { g: 0.22, f: 2700, q: 0.5, mod: t => gate(t) * (0.8 + 0.5 * fast(t)) });
      yield* bed(s, { g: 0.13, f: 780, q: 0.8, mod: t => gate(t + 0.02) * (0.7 + 0.6 * Math.abs(fast(t + 2))) });
      yield* bed(s, { g: 0.05, f: 5600, q: 0.6 });
      crackle(s, { dur: 6, rate: 170, g: 0.8, f: [900, 6500], len: [0.0008, 0.005], pow: 3, shape: k => gate(k * 6) });
      for (let i = 0; i < 27; i++) {
        const at = (i + s.r() * 0.9) * (6 / 27),
          g = span(s.r, 0.25, 0.75);
        tone(s, { at, dur: 0.12, f: [jit(s.r, 230, 0.25), 74], g: g * 0.8, a: 0.0015, d: 0.02 });
        hiss(s, { at, a: 0.0005, d: 0.012, g: g * 0.6, f: jit(s.r, 1500, 0.3), q: 0.5 });
        if (s.r() < 0.6) crackle(s, { at: at + 0.01, dur: 0.09, rate: 260, g: g, f: [1600, 7000], shape: k => 1 - k });
      }
    },
  },
  gas: {
    sec: 6,
    lv: -28,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 7, 6);
      yield* bed(s, { g: 0.26, f: 3600, q: 0.28, mod: t => 1 + 0.06 * w(t) });
      yield* bed(s, { g: 0.12, f: 7600, q: 0.6 });
      yield* bed(s, { g: 0.07, f: 700, q: 0.5, mod: t => 1 + 0.15 * w(t + 2) });
    },
  },
  // ——— механика
  servo: {
    sec: 4,
    lv: -32,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 8, 4);
      yield* drone(
        s,
        [
          [180, 1],
          [360, 0.55],
          [540, 0.36],
          [720, 0.12],
          [900, 0.2],
          [1620, 0.07],
          [1665, 0.05],
          [2520, 0.035],
        ],
        0.1,
        t => 1 + 0.12 * w(t),
      );
      yield* bed(s, { g: 0.055, f: 1100, q: 0.8, mod: t => 1 + 0.25 * w(t + 1) });
      yield* bed(s, { g: 0.05, f: 240, q: 0.7 });
    },
  },
  crane: {
    sec: 5,
    lv: -30,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 5, 5);
      yield* drone(
        s,
        [
          [74, 0.8],
          [148, 1],
          [222, 0.5],
          [296, 0.4],
          [444, 0.2],
          [592, 0.16],
          [1036, 0.05],
        ],
        0.08,
        t => 1 + 0.15 * w(t),
      );
      yield* bed(s, { g: 0.1, f: 520, q: 0.7, mod: t => 1 + 0.2 * w(t + 2) });
      for (let i = 0; i < 35; i++) modes(s, plate(s.r, span(s.r, 620, 900), 6, 0.07), span(s.r, 0.05, 0.12), (i + s.r() * 0.12) / 7, 0.09);
    },
  },
  conveyor: {
    sec: 5,
    lv: -31,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 6, 5);
      yield* bed(s, { g: 0.22, f: 230, t: 'lp', mod: t => 1 + 0.25 * w(t) });
      yield* drone(
        s,
        [
          [62, 1],
          [124, 0.7],
          [186, 0.3],
          [310, 0.14],
        ],
        0.05,
      );
      yield* bed(s, { g: 0.05, f: 1300, q: 0.6, mod: t => 1 + 0.3 * w(t + 1) });
      for (let i = 0; i < 80; i++)
        modes(s, plate(s.r, span(s.r, 340, 620), 7, 0.08, { damp: 1800 }), span(s.r, 0.04, 0.16), (i + s.r() * 0.6) / 16, 0.16);
    },
  },
  grinder: {
    sec: 6,
    lv: -27,
    wrap: true,
    *make(s) {
      const w = wob(s.r, 11, 6),
        seam = (t: number) => 0.78 + 0.34 * Math.exp(-(((t * 12) % 1) * 7));
      yield* drone(
        s,
        [
          [98, 1],
          [196, 0.8],
          [294, 0.4],
          [490, 0.24],
          [784, 0.12],
        ],
        0.07,
      );
      yield* bed(s, { g: 0.2, f: 2100, q: 0.5, mod: t => seam(t) * (1 + 0.16 * w(t)) });
      yield* bed(s, { g: 0.12, f: 5200, q: 0.7, mod: t => seam(t + 0.01) * (1 + 0.2 * w(t + 2)) });
      yield* bed(s, { g: 0.1, f: 460, q: 0.8 });
      crackle(s, { dur: 6, rate: 60, g: 0.4, f: [2400, 7000], pow: 4 });
    },
  },
} satisfies Record<string, Recipe>;
export type BedName = keyof typeof BEDS;
