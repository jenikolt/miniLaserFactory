// Мелкие звуки: интерфейс, бумага, инструмент, сигналы, быт и живность.
import { bar, crackle, hiss, jit, modes, plate, span, tone, type Mode, type Recipe, type Take } from './dsp';
/** Маримба: деревянный брусок с настроенным обертоном; тёплая замена «пищалкам». */
export function mallet(s: Take, f: number, g: number, at = 0, t = 0.5) {
  // живая рука: строй и яркость чуть гуляют
  f = jit(s.r, f, 0.002);
  const k = span(s.r, 0.7, 1.35);
  modes(
    s,
    [
      [f, t, 1],
      [f * 3.93, t * 0.28, 0.22 * k],
      [f * 9.4, t * 0.1, 0.07 * k],
    ],
    g,
    at,
    0.05,
  );
  hiss(s, { at, d: 0.004, g: g * 0.16, f: 900, q: 0.6 });
}
/** Вибрафон: долгий чистый звон. */
const vibe = (s: Take, f: number, g: number, at: number, t = 1.1) =>
  modes(
    s,
    [
      [f, t, 1],
      [f * 1.002, t, 0.5],
      [f * 4, t * 0.4, 0.14],
    ],
    g,
    at,
  );
const CERAMIC: Mode[] = [
  [1430, 0.13, 1],
  [1492, 0.11, 0.6],
  [2610, 0.09, 0.6],
  [3920, 0.06, 0.4],
  [5480, 0.04, 0.25],
];
const wood = (s: Take, f: number, g: number, at: number, t = 0.09, ms = 0.35) =>
  modes(
    s,
    [
      [f, t, 1],
      [jit(s.r, f * 1.72, 0.03), t * 0.8, 0.7],
      [jit(s.r, f * 2.9, 0.03), t * 0.6, 0.5],
      [jit(s.r, f * 4.6, 0.03), t * 0.45, 0.3],
    ],
    g,
    at,
    ms,
  );
export const SMALL = {
  // ——— интерфейс
  click: {
    sec: 0.09,
    lv: -37,
    n: 3,
    make(s) {
      wood(s, jit(s.r, 760, 0.05), 0.5, 0, 0.035, 0.12);
      hiss(s, { d: 0.0025, g: 0.12, f: 3400 });
    },
  },
  tick: {
    sec: 0.05,
    lv: -41,
    n: 4,
    make(s) {
      wood(s, jit(s.r, 1500, 0.08), 0.5, 0, 0.016, 0.06);
      hiss(s, { d: 0.0015, g: 0.14, f: 4600 });
    },
  },
  open: {
    sec: 0.34,
    lv: -36,
    n: 2,
    make(s) {
      hiss(s, { a: 0.05, d: 0.05, dur: 0.3, g: 0.12, f: 900, to: 2600 });
      mallet(s, 392, 0.3, 0.02, 0.2);
      mallet(s, 587, 0.26, 0.085, 0.22);
    },
  },
  back: {
    sec: 0.32,
    lv: -37,
    n: 2,
    make(s) {
      hiss(s, { a: 0.03, d: 0.05, dur: 0.28, g: 0.12, f: 2200, to: 700 });
      mallet(s, 523, 0.24, 0.01, 0.18);
      mallet(s, 349, 0.28, 0.08, 0.2);
    },
  },
  good: {
    sec: 0.95,
    lv: -29,
    n: 2,
    make(s) {
      mallet(s, 523.3, 0.4, 0);
      mallet(s, 784, 0.42, 0.105, 0.6);
      vibe(s, 1568, 0.05, 0.11, 0.8);
    },
  },
  bad: {
    sec: 0.7,
    lv: -29,
    n: 2,
    make(s) {
      mallet(s, 233.1, 0.5, 0, 0.26);
      const at = jit(s.r, 0.15, 0.06);
      mallet(s, 185, 0.55, at, 0.36);
      wood(s, 120, 0.2, at);
    },
  },
  win: {
    sec: 2.6,
    lv: -26,
    make(s) {
      [392, 523.3, 659.3, 784, 1046.5].forEach((f, i) => mallet(s, f, 0.34 + i * 0.02, i * 0.105, 0.7));
      for (const f of [523.3, 659.3, 784, 1174.7]) vibe(s, f, 0.13, 0.6, 1.9);
      mallet(s, 130.8, 0.4, 0.6, 0.9);
      for (let i = 0; i < 7; i++) vibe(s, [1568, 2093, 2349, 2637][i % 4], 0.022, 0.66 + i * 0.07, 0.9);
    },
  },
  // ——— бумага, контора
  stamp: {
    sec: 0.36,
    lv: -28,
    n: 2,
    make(s) {
      wood(s, jit(s.r, 112, 0.04), 0.9, 0, 0.14, 1.2);
      hiss(s, { d: 0.018, g: 0.3, f: 700, t: 'lp' });
      hiss(s, { d: 0.006, g: 0.14, f: 2600 });
      hiss(s, { at: 0.17, a: 0.004, d: 0.012, g: 0.05, f: 1900 });
    },
  },
  cash: {
    sec: 1.25,
    lv: -29,
    n: 2,
    make(s) {
      for (const [at, g] of [
        [0, 0.5],
        [0.05, 0.4],
        [0.11, 0.7],
      ])
        (modes(s, plate(s.r, 900, 8, 0.05), g * 0.3, at, 0.1), hiss(s, { at, d: 0.004, g: g * 0.16, f: 2700 }));
      const f = jit(s.r, 2093, 0.006);
      modes(
        s,
        [
          [f, 0.95, 1],
          [f * 1.003, 0.9, 0.6],
          [f * 2.02, 0.5, 0.3],
          [f * 2.79, 0.35, 0.3],
          [f * 0.501, 0.5, 0.25],
        ],
        0.24,
        0.13,
      );
      for (let i = 0; i < 6; i++) modes(s, bar(span(s.r, 3100, 4700), 0.09), 0.09, 0.2 + i * span(s.r, 0.035, 0.06));
    },
  },
  card: {
    sec: 0.2,
    lv: -34,
    n: 3,
    make(s) {
      hiss(s, { a: 0.02, d: 0.02, dur: 0.12, g: 0.16, f: 1800, to: 4200, q: 0.8 });
      crackle(s, { at: 0.01, dur: 0.09, rate: 260, g: 0.24, f: [1800, 6500] });
      wood(s, 300, 0.12, 0.085, 0.03);
    },
  },
  paper: {
    sec: 0.62,
    lv: -37,
    n: 3,
    make(s) {
      const two = (k: number) => Math.max(Math.exp(-(((k - 0.2) * 7) ** 2)), 0.8 * Math.exp(-(((k - 0.68) * 6) ** 2)));
      hiss(s, { a: 0.02, dur: 0.6, rel: 0.1, g: 0.07, f: 2900, q: 0.6, mod: t => two(t / 0.6) });
      crackle(s, { dur: 0.56, rate: 420, g: 0.4, f: [1500, 7500], len: [0.0008, 0.005], shape: two });
      hiss(s, { a: 0.03, dur: 0.5, rel: 0.2, g: 0.03, f: 420, mod: t => two(t / 0.6) });
    },
  },
  key: {
    sec: 0.16,
    lv: -37,
    n: 4,
    make(s) {
      wood(s, jit(s.r, 340, 0.08), 0.5, 0.002, 0.035, 0.25);
      hiss(s, { d: 0.003, g: 0.16, f: jit(s.r, 2500, 0.15) });
      hiss(s, { at: jit(s.r, 0.075, 0.15), d: 0.002, g: 0.07, f: 3600 });
    },
  },
  pencil: {
    sec: 0.46,
    lv: -41,
    n: 3,
    make(s) {
      let at = 0;
      for (const l of [span(s.r, 0.16, 0.24), span(s.r, 0.1, 0.17)]) {
        hiss(s, { at, a: 0.012, dur: l, rel: 0.04, g: 0.16, f: 2300, to: 3300, q: 0.9, mod: () => 0.35 + s.r() * 0.9 });
        hiss(s, { at, a: 0.01, dur: l, rel: 0.05, g: 0.03, f: 480, q: 1.4 });
        at += l + 0.045;
      }
    },
  },
  tape: {
    sec: 0.98,
    lv: -33,
    n: 2,
    make(s) {
      const f = span(s.r, 88, 104),
        rip = (t: number) => 0.2 + 0.95 * ((t * (f + 34 * t) + 0.12 * Math.sin(t * 71)) % 1) ** 2;
      hiss(s, { a: 0.03, dur: 0.74, rel: 0.05, g: 0.3, f: 1700, to: 3300, q: 0.75, mod: rip });
      hiss(s, { a: 0.03, dur: 0.74, rel: 0.05, g: 0.09, f: 620, q: 1.5, mod: rip });
      crackle(s, { at: 0.02, dur: 0.7, rate: 150, g: 0.4, f: [2200, 7000] });
      hiss(s, { at: 0.79, d: 0.01, g: 0.6, f: 3000 });
      wood(s, 420, 0.4, 0.79, 0.04);
    },
  },
  boxClose: {
    sec: 0.62,
    lv: -27,
    n: 2,
    make(s) {
      hiss(s, { a: 0.09, dur: 0.16, g: 0.05, f: 500, to: 900 });
      wood(s, jit(s.r, 148, 0.05), 0.8, 0.15, 0.15, 0.8);
      hiss(s, { at: 0.15, d: 0.02, g: 0.22, f: 650, t: 'lp' });
      wood(s, jit(s.r, 205, 0.05), 0.42, jit(s.r, 0.29, 0.06), 0.1, 0.5);
      crackle(s, { at: 0.15, dur: 0.2, rate: 60, g: 0.12, f: [900, 3000] });
    },
  },
  // ——— инструмент
  glassWipe: {
    sec: 1.0,
    lv: -37,
    n: 2,
    make(s) {
      for (const [at, l, f] of [
        [0, 0.27, 3000],
        [0.31, 0.24, 3700],
        [0.6, 0.3, 3300],
      ])
        hiss(s, { at, a: l * 0.45, dur: l, rel: l * 0.5, g: 0.16, f, to: f * jit(s.r, 1.25, 0.1), q: 0.7, mod: () => 0.75 + s.r() * 0.4 });
      tone(s, { at: 0.68, dur: 0.17, f: [1050, 1480], h: [1, 0.3], g: 0.035, a: 0.05, rel: 0.08, mod: t => 0.7 + 0.3 * Math.sin(t * 260) });
    },
  },
  nozzle: {
    sec: 0.95,
    lv: -32,
    n: 2,
    make(s) {
      let at = 0;
      for (let i = 0; i < 6; i++) {
        const l = 0.085 - i * 0.004;
        hiss(s, { at, a: 0.02, dur: l * 0.8, g: 0.05, f: 2600 + i * 160, q: 1.6, mod: () => 0.5 + s.r() * 0.8 });
        modes(s, bar(jit(s.r, 2300, 0.05), 0.025), 0.09, at + l * 0.75);
        at += l;
      }
      modes(s, bar(jit(s.r, 1870, 0.02), 0.42, 0.45), 0.34, at + 0.03, 0.06);
      hiss(s, { at: at + 0.03, d: 0.003, g: 0.2, f: 4200 });
    },
  },
  laserTap: {
    sec: 0.4,
    lv: -30,
    n: 3,
    make(s) {
      hiss(s, { a: 0.0004, d: 0.008, g: 0.5, f: 5200, q: 0.6 });
      tone(s, { dur: 0.05, f: [780, 130], g: 0.42, a: 0.001, d: 0.013 });
      crackle(s, { at: 0.005, dur: 0.18, rate: 280, g: 0.5, f: [2500, 9000], shape: k => (1 - k) ** 2 });
      hiss(s, { at: 0.01, a: 0.01, d: 0.07, g: 0.05, f: 3800 });
    },
  },
  caliper: {
    sec: 0.52,
    lv: -33,
    n: 2,
    make(s) {
      hiss(s, { a: 0.05, dur: 0.24, rel: 0.05, g: 0.1, f: 3600, to: 5000, q: 1.3, mod: () => 0.7 + s.r() * 0.5 });
      for (let i = 0; i < 8; i++) hiss(s, { at: 0.02 + i * 0.027, d: 0.0012, g: 0.1, f: 5200 });
      modes(s, bar(jit(s.r, 2750, 0.03), 0.16, 0.5), 0.42, 0.25, 0.04);
      hiss(s, { at: 0.25, d: 0.002, g: 0.22, f: 3800 });
    },
  },
  relay: {
    sec: 0.16,
    lv: -33,
    n: 3,
    make(s) {
      const b = plate(s.r, 640, 8, 0.05);
      modes(s, b, 0.5, 0, 0.09);
      hiss(s, { d: 0.0015, g: 0.3, f: 3900 });
      modes(s, b, 0.26, jit(s.r, 0.013, 0.2), 0.05);
      hiss(s, { at: 0.013, d: 0.001, g: 0.16, f: 5200 });
    },
  },
  // ——— сигналы: мягкие, через корпус пульта
  beep: {
    sec: 0.17,
    lv: -36,
    n: 1,
    make(s) {
      tone(s, { dur: 0.13, f: 988, h: [1, 0.16, 0.1], g: 0.4, a: 0.006, rel: 0.05 });
      wood(s, 500, 0.12, 0, 0.03);
    },
  },
  alarm: {
    sec: 1.5,
    lv: -27,
    make(s) {
      const h = [1, 0.5, 0.42, 0.26, 0.2, 0.12, 0.08];
      for (const [i, f] of [466, 370, 466, 370].entries()) {
        tone(s, { at: i * 0.34, dur: 0.29, f, h, g: 0.16, a: 0.012, rel: 0.09 });
        tone(s, { at: i * 0.34, dur: 0.29, f: f * 1.006, h, g: 0.12, a: 0.012, rel: 0.09 });
      }
    },
  },
  phone: {
    sec: 1.75,
    lv: -34,
    make(s) {
      for (const b of [0, 0.62])
        for (let i = 0; i < 9; i++) {
          const f = i % 2 ? 1175 : 932;
          modes(
            s,
            [
              [f, 0.3, 1],
              [f * 2.01, 0.16, 0.3],
              [f * 2.76, 0.1, 0.2],
            ],
            0.24,
            b + i * 0.05,
            0.08,
          );
        }
    },
  },
  robot: {
    sec: 0.95,
    lv: -34,
    n: 4,
    make(s) {
      let at = 0,
        f = span(s.r, 430, 560);
      const n = 3 + ((s.r() * 2) | 0);
      for (let i = 0; i < n; i++) {
        const l = span(s.r, 0.08, 0.19),
          to = f * [1.5, 0.75, 1.26, 1.12][(s.r() * 4) | 0],
          vib = span(s.r, 0, 0.02);
        tone(s, {
          at,
          dur: l,
          f: t => f * (to / f) ** Math.min(1, t / l) * (1 + vib * Math.sin(t * 190)),
          h: [1, 0.32, 0.14, 0.05],
          g: 0.3,
          a: 0.016,
          rel: 0.04,
        });
        at += l + 0.018;
        f = Math.min(980, Math.max(380, to * jit(s.r, 1, 0.12)));
      }
    },
  },
  // ——— быт
  mug: {
    sec: 0.4,
    lv: -35,
    n: 3,
    make(s) {
      const k = jit(s.r, 1, 0.06),
        m = CERAMIC.map(([f, t, a]) => [f * k, t, a] as Mode);
      modes(s, m, 0.3, 0, 0.12);
      wood(s, 170, 0.5, 0, 0.07, 0.8);
      modes(s, m, 0.13, jit(s.r, 0.046, 0.2), 0.12);
      hiss(s, { d: 0.004, g: 0.06, f: 2400 });
    },
  },
  step: {
    sec: 0.27,
    lv: -32,
    n: 5,
    make(s) {
      const toe = jit(s.r, 0.085, 0.15);
      wood(s, jit(s.r, 92, 0.08), 0.6, 0, 0.06, 1.6);
      hiss(s, { a: 0.002, d: 0.014, g: 0.2, f: 420, t: 'lp' });
      hiss(s, { at: toe, a: 0.006, d: 0.018, g: 0.09, f: 850, q: 0.6 });
      crackle(s, { at: 0.005, dur: 0.15, rate: 150, g: 0.1, f: [1400, 5000] });
    },
  },
  whoosh: {
    sec: 0.6,
    lv: -39,
    n: 3,
    make(s) {
      hiss(s, { a: 0.2, dur: 0.3, rel: 0.1, g: 0.2, f: 320, to: 900, q: 0.8 });
      hiss(s, { at: 0.2, a: 0.1, dur: 0.38, rel: 0.27, g: 0.2, f: 900, to: 380, q: 0.8 });
    },
  },
  // ——— живность и эфир: зовёт сам звуковой модуль
  bird: {
    sec: 1.5,
    lv: -44,
    n: 5,
    make(s, i) {
      let at = 0;
      if (i % 2) {
        // воробей: короткие «чив»
        for (let k = 0; k < 4 + i; k++) {
          const f = span(s.r, 3300, 4200),
            l = span(s.r, 0.05, 0.08);
          tone(s, {
            at,
            dur: l,
            f: t => f * (1 + 0.32 * Math.sin((Math.PI * t) / l)),
            h: [1, 0.12],
            g: span(s.r, 0.15, 0.4),
            a: 0.012,
            rel: 0.03,
          });
          at += l + span(s.r, 0.06, 0.16);
        }
      } else {
        // синица: «тинь-тень»
        const f = span(s.r, 3500, 3900);
        for (let k = 0; k < 6; k++) {
          const hi = k % 2;
          tone(s, {
            at,
            dur: hi ? 0.1 : 0.085,
            f: hi ? [f, f * 0.96] : [f * 1.24, f * 1.2],
            h: [1, 0.08],
            g: hi ? 0.3 : 0.24,
            a: 0.014,
            rel: 0.05,
          });
          at += hi ? 0.19 : 0.12;
        }
      }
    },
  },
  cricket: {
    sec: 1.5,
    lv: -47,
    n: 3,
    make(s) {
      const f = jit(s.r, 4250, 0.02),
        gap = span(s.r, 0.3, 0.36);
      for (let c = 0; c < 4; c++)
        for (let p = 0; p < 3; p++)
          tone(s, {
            at: c * gap + p * 0.042,
            dur: 0.03,
            f: [f * 1.012, f * 0.99],
            g: 0.2 + p * 0.06,
            a: 0.01,
            rel: 0.014,
            mod: t => 0.7 + 0.3 * Math.sin(t * 1900),
          });
    },
  },
  /** Радио ищет станцию. */
  tuning: {
    sec: 1.3,
    lv: -44,
    n: 2,
    sr: 22050,
    make(s) {
      hiss(s, { a: 0.03, dur: 1.28, rel: 0.4, g: 0.2, f: 1500, q: 0.4, mod: t => 0.6 + 0.4 * Math.sin(t * 9 + Math.sin(t * 23)) });
      crackle(s, { dur: 1.1, rate: 45, g: 0.7, f: [900, 3500] });
      tone(s, { at: 0.18, dur: 0.6, f: t => 420 + 700 * Math.abs(Math.sin(t * 5.2)), g: 0.05, a: 0.1, rel: 0.25 });
      wood(s, 520, 0.8, 0, 0.03);
    },
  },
} satisfies Record<string, Recipe>;
