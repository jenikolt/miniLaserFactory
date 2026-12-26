// Звуки цеха: металл, пневматика, механизмы, луч, транспорт.
import { bar, crackle, hiss, jit, modes, plate, span, tone, wob, type Mode, type Recipe, type Take } from './dsp';
/** Удар железа: моды пластины и короткий шумовой щелчок контакта. */
function strike(s: Take, m: Mode[], g: number, at: number, o: { ms?: number; snap?: number; f?: number } = {}) {
  modes(s, m, g, at, o.ms ?? 0.07);
  hiss(s, { at, a: 0.0003, d: 0.0025, g: g * (o.snap ?? 0.4), f: o.f ?? 3600, q: 0.6 });
}
/** Глухой толчок тяжёлого тела. */
function thud(s: Take, f: number, g: number, at: number, t = 0.16) {
  modes(
    s,
    [
      [f, t, 1],
      [f * 1.58, t * 0.7, 0.6],
      [f * 2.42, t * 0.5, 0.35],
    ],
    g,
    at,
    1,
  );
  hiss(s, { at, a: 0.001, d: 0.014, g: g * 0.35, f: 380, t: 'lp' });
}
/** Подскоки: промежутки сжимаются, удары слабеют. */
function bounce(n: number, first: number, k: number, hit: (at: number, g: number, i: number) => void, at = 0) {
  let gap = first,
    g = 1;
  for (let i = 0; i < n; i++) {
    hit(at, g, i);
    at += gap;
    gap *= k;
    g *= k * 0.92;
  }
}
/** Выхлоп пневматики. */
function puff(s: Take, at: number, g: number, d: number, f = 3200) {
  hiss(s, { at, a: 0.003, d, g, f, to: f * 0.55, q: 0.45 });
  hiss(s, { at, a: 0.002, d: d * 0.4, g: g * 0.4, f: 700, q: 0.7 });
}
export const SHOP = {
  // ——— электрика и газ
  breaker: {
    sec: 1.5,
    lv: -21,
    n: 2,
    make(s) {
      strike(s, plate(s.r, 700, 6, 0.04), 0.12, 0, { snap: 0.3 });
      const at = 0.075;
      thud(s, 68, 0.95, at, 0.2);
      strike(s, plate(s.r, 128, 16, 0.42, { damp: 1500 }), 0.6, at, { ms: 0.12, snap: 0.6, f: 2600 });
      strike(s, plate(s.r, 420, 8, 0.12), 0.26, at + 0.021);
      crackle(s, { at: at + 0.004, dur: 0.07, rate: 420, g: 0.5, f: [2500, 8000], shape: k => 1 - k });
      const h = [1, 0.7, 0.35, 0.3, 0.1, 0.16];
      tone(s, { at: 0.12, dur: 1.36, f: 50, h, g: 0.07, a: 0.25, d: 0.45, rel: 0.3 });
    },
  },
  valve: {
    sec: 1.15,
    lv: -34,
    n: 2,
    make(s) {
      for (let i = 0; i < 3; i++) {
        const at = i * 0.35,
          f = jit(s.r, 760 + i * 90, 0.08),
          w = wob(s.r, 70, 0.3);
        hiss(s, { at, a: 0.07, dur: 0.29, rel: 0.1, g: 0.09, f, to: f * 1.22, q: 7, mod: t => 0.6 + 0.5 * w(t) });
        hiss(s, { at, a: 0.05, dur: 0.28, rel: 0.1, g: 0.07, f: 1900, q: 0.8, mod: t => 0.6 + 0.5 * w(t) });
        modes(s, plate(s.r, 560, 9, 0.12), 0.12, at + 0.27, 0.1);
      }
    },
  },
  gasPuff: {
    sec: 0.62,
    lv: -28,
    n: 3,
    make(s) {
      strike(s, plate(s.r, 900, 6, 0.04), 0.2, 0);
      puff(s, 0.006, 0.4, jit(s.r, 0.1, 0.2), jit(s.r, 3300, 0.12));
    },
  },
  extinguisher: {
    sec: 2.0,
    lv: -28,
    make(s) {
      const w = wob(s.r, 24, 2);
      strike(s, plate(s.r, 460, 8, 0.1), 0.35, 0);
      hiss(s, { at: 0.03, a: 0.05, dur: 1.75, rel: 0.55, g: 0.34, f: 3300, to: 2300, q: 0.35, mod: t => 0.85 + 0.2 * w(t) });
      hiss(s, { at: 0.03, a: 0.06, dur: 1.6, rel: 0.5, g: 0.15, f: 520, q: 0.6, mod: t => 0.8 + 0.4 * w(t) });
      crackle(s, { at: 1.35, dur: 0.5, rate: 80, g: 0.4, f: [900, 4000], shape: k => 1 - k });
    },
  },
  // ——— станок
  hood: {
    sec: 1.5,
    lv: -29,
    n: 2,
    make(s) {
      strike(s, plate(s.r, 380, 9, 0.12), 0.32, 0, { ms: 0.12 });
      puff(s, 0.02, 0.1, 0.16, 2200);
      hiss(s, { at: 0.05, a: 0.3, dur: 1.02, rel: 0.3, g: 0.1, f: 260, t: 'lp' });
      hiss(s, { at: 0.05, a: 0.3, dur: 1.02, rel: 0.2, g: 0.045, f: 1300, to: 900, q: 1.2, mod: () => 0.7 + s.r() * 0.5 });
      thud(s, 84, 0.5, 1.07, 0.18);
      strike(s, plate(s.r, 210, 14, 0.2, { damp: 1300 }), 0.24, 1.07, { ms: 0.35, snap: 0.2 });
      strike(s, plate(s.r, 260, 10, 0.14), 0.09, 1.15, { ms: 0.2 });
    },
  },
  tableMove: {
    sec: 2.7,
    lv: -31,
    n: 2,
    make(s) {
      const v = (t: number) => Math.min(1, t / 0.6, Math.max(0, (2.6 - t) / 0.7)),
        w = wob(s.r, 9, 2.7);
      tone(s, { dur: 2.6, f: t => 74 + 92 * v(t), h: [0.7, 1, 0.3, 0.42, 0.12, 0.2, 0, 0.1], g: 0.07, a: 0.12, rel: 0.3 });
      hiss(s, { a: 0.3, dur: 2.6, rel: 0.4, g: 0.13, f: 190, t: 'lp', mod: t => v(t) * (0.8 + 0.4 * w(t)) });
      hiss(s, { a: 0.3, dur: 2.6, rel: 0.4, g: 0.04, f: 1500, q: 0.8, mod: t => v(t) * (0.8 + 0.5 * w(t)) });
      for (let x = 0, t = 0.2; t < 2.35; t += 0.03) {
        x += v(t) * 0.03;
        if (x < 0.23) continue;
        x = 0;
        strike(s, plate(s.r, 240, 9, 0.12, { damp: 1500 }), span(s.r, 0.06, 0.13), t, { ms: 0.25, snap: 0.3 });
      }
    },
  },
  tableStop: {
    sec: 0.95,
    lv: -23,
    n: 2,
    make(s) {
      thud(s, 62, 0.95, 0, 0.24);
      strike(s, plate(s.r, 165, 16, 0.5, { damp: 1600 }), 0.42, 0.004, { ms: 0.16 });
      strike(s, plate(s.r, 310, 10, 0.2), 0.16, 0.085);
      puff(s, 0.16, 0.09, 0.09);
    },
  },
  vacuum: {
    sec: 0.95,
    lv: -32,
    n: 2,
    make(s) {
      hiss(s, { a: 0.12, dur: 0.56, rel: 0.05, g: 0.2, f: 620, to: 2300, q: 1.1 });
      hiss(s, { a: 0.1, dur: 0.56, rel: 0.05, g: 0.08, f: 3800, q: 0.6 });
      thud(s, 104, 0.6, 0.55, 0.12);
      hiss(s, { at: 0.55, a: 0.004, d: 0.02, g: 0.2, f: 900, to: 420, q: 1.4 });
      hiss(s, { at: 0.6, a: 0.05, dur: 0.32, rel: 0.22, g: 0.03, f: 1500 });
    },
  },
  release: {
    sec: 0.7,
    lv: -28,
    n: 2,
    make(s) {
      puff(s, 0, 0.3, 0.085, 2700);
      for (let i = 0; i < 6; i++) {
        const at = 0.03 + s.r() * 0.16,
          f = span(s.r, 260, 420);
        tone(s, { at, dur: 0.05, f: [f, f * 0.55], g: 0.24, a: 0.002, d: 0.012 });
        hiss(s, { at, d: 0.004, g: 0.12, f: 1500 });
      }
    },
  },
  // ——— металл
  sheetDown: {
    sec: 1.7,
    lv: -23,
    n: 2,
    make(s) {
      hiss(s, { a: 0.1, dur: 0.17, g: 0.1, f: 260, to: 700, q: 0.6 });
      const at = 0.14,
        big = plate(s.r, 46, 36, 1.5, { ab: 1.86, damp: 1900, tilt: 0.2 });
      thud(s, 58, 0.55, at, 0.26);
      modes(s, big, 0.34, at, 0.24);
      hiss(s, { at, a: 0.002, d: 0.02, g: 0.3, f: 1300, q: 0.5 });
      for (let i = 0; i < 9; i++)
        strike(s, plate(s.r, span(s.r, 260, 420), 9, 0.22), span(s.r, 0.05, 0.13), at + 0.01 + i * span(s.r, 0.011, 0.02), { ms: 0.12 });
    },
  },
  clank: {
    sec: 1.0,
    lv: -26,
    n: 4,
    make(s) {
      const m = plate(s.r, jit(s.r, 395, 0.12), 20, 1.15, { damp: 3600 });
      strike(s, m, 0.5, 0);
      strike(
        s,
        m.map(([f, t, a]) => [f, t, a * span(s.r, 0.3, 1.2)] as Mode),
        0.17,
        jit(s.r, 0.115, 0.2),
      );
    },
  },
  slug: {
    sec: 0.62,
    lv: -30,
    n: 5,
    make(s) {
      const m = plate(s.r, span(s.r, 1700, 2700), 7, 0.24, { ab: 1.12, damp: 6000 }),
        tray = plate(s.r, 235, 7, 0.12, { damp: 900 });
      bounce(6, jit(s.r, 0.105, 0.15), 0.66, (at, g) => {
        strike(s, m, 0.34 * g, at, { snap: 0.5, f: 5000, ms: 0.03 });
        modes(s, tray, 0.2 * g, at, 0.35);
      });
    },
  },
  partDrop: {
    sec: 1.0,
    lv: -25,
    n: 4,
    make(s) {
      const m = plate(s.r, jit(s.r, 560, 0.16), 15, 0.75);
      thud(s, 108, 0.4, 0, 0.13);
      bounce(5, jit(s.r, 0.13, 0.12), 0.58, (at, g) => strike(s, m, 0.42 * g, at));
    },
  },
  knock: {
    sec: 0.55,
    lv: -27,
    n: 5,
    make(s) {
      thud(s, jit(s.r, 142, 0.05), 0.75, 0, 0.1);
      strike(s, plate(s.r, jit(s.r, 290, 0.08), 14, 0.3, { damp: 1700 }), 0.36, 0.001, { ms: 0.2, snap: 0.35, f: 2100 });
      strike(s, plate(s.r, jit(s.r, 620, 0.1), 7, 0.12), 0.09, jit(s.r, 0.05, 0.3));
    },
  },
  scrap: {
    sec: 2.3,
    lv: -22,
    n: 2,
    *make(s) {
      thud(s, 54, 0.8, 0, 0.3);
      modes(s, plate(s.r, 74, 22, 0.9, { damp: 900 }), 0.5, 0.004, 0.3);
      yield;
      for (let i = 0; i < 24; i++) {
        const k = i / 24,
          at = 1.35 * k ** 1.7 + s.r() * 0.05;
        strike(s, plate(s.r, span(s.r, 170, 780), 11, span(s.r, 0.25, 0.6)), (0.42 - 0.3 * k) * span(s.r, 0.5, 1.1), at);
        if (i % 5 === 4) yield;
      }
      const w = wob(s.r, 38, 1.2);
      hiss(s, { at: 0.12, a: 0.12, dur: 1.1, rel: 0.6, g: 0.08, f: 2300, to: 1500, q: 0.7, mod: t => Math.max(0, w(t)) });
    },
  },
  crash: {
    sec: 1.9,
    lv: -19,
    n: 2,
    *make(s) {
      thud(s, 52, 1, 0, 0.3);
      for (const [at, f, g] of [
        [0, 118, 0.7],
        [0.028, 205, 0.5],
        [0.062, 340, 0.4],
        [0.13, 180, 0.34],
      ])
        strike(s, plate(s.r, f, 18, 0.55, { damp: 2200 }), g, at, { snap: 0.7, f: 2400 });
      yield;
      crackle(s, { dur: 0.16, rate: 500, g: 0.9, f: [900, 5000], len: [0.001, 0.006], shape: k => 1 - k });
      const w = wob(s.r, 90, 0.45);
      hiss(s, { at: 0.12, a: 0.03, dur: 0.42, rel: 0.2, g: 0.16, f: 1500, to: 2400, q: 2.4, mod: t => 0.2 + Math.abs(w(t)) });
      modes(s, bar(jit(s.r, 176, 0.04), 0.9, 0.5), 0.22, 0.14, 0.2);
      bounce(5, 0.16, 0.66, (at, g) => strike(s, plate(s.r, 980, 8, 0.2), 0.16 * g, at), 0.42);
    },
  },
  // ——— луч
  pierce: {
    sec: 1.05,
    lv: -24,
    n: 3,
    make(s) {
      const w = wob(s.r, 46, 1);
      hiss(s, { a: 0.0006, d: 0.012, g: 0.6, f: 3000, q: 0.5 });
      tone(s, { dur: 0.09, f: [210, 70], g: 0.5, a: 0.002, d: 0.025 });
      hiss(s, { at: 0.004, a: 0.02, dur: 0.78, rel: 0.2, g: 0.16, f: 4400, to: 3000, q: 0.45, mod: t => 0.65 + 0.6 * w(t) });
      crackle(s, { at: 0.01, dur: 0.72, rate: 330, g: 0.8, f: [1300, 8500], len: [0.0006, 0.004], shape: k => 1 - 0.6 * k });
      hiss(s, { at: 0.01, a: 0.03, dur: 0.7, rel: 0.2, g: 0.1, f: 520, q: 0.8, mod: t => 0.5 + 0.9 * Math.abs(w(t + 0.2)) });
      // пробило насквозь: выдох вниз
      hiss(s, { at: 0.7, a: 0.008, d: 0.06, g: 0.24, f: 1900, to: 900, q: 0.6 });
    },
  },
  // ——— транспорт
  gate: {
    sec: 2.7,
    lv: -31,
    make(s) {
      const v = (t: number) => Math.min(1, t / 0.35, Math.max(0, (2.35 - t) / 0.3));
      tone(s, { dur: 2.35, f: t => 58 + 26 * v(t), h: [0.6, 1, 0.5, 0.35, 0.2, 0.2], g: 0.06, a: 0.1, rel: 0.2 });
      hiss(s, { a: 0.2, dur: 2.35, rel: 0.25, g: 0.045, f: 340, q: 0.7, mod: t => v(t) });
      for (let t = 0.12; t < 2.25; t += jit(s.r, 0.062, 0.16))
        strike(s, plate(s.r, span(s.r, 330, 520), 7, 0.09, { damp: 1800 }), span(s.r, 0.12, 0.26) * v(t), t, {
          ms: 0.12,
          snap: 0.5,
          f: 2600,
        });
      thud(s, 76, 0.4, 2.33, 0.16);
      strike(s, plate(s.r, 230, 12, 0.24), 0.16, 2.33, { ms: 0.2 });
    },
  },
  truck: {
    sec: 5,
    lv: -29,
    sr: 32000,
    *make(s) {
      puff(s, 0, 0.13, 0.12, 2600);
      yield;
      // дизель: рабочие ходы — 24…44 в секунду, каждый чуть другой силы
      const rpm = (t: number) =>
          t < 0.9 ? 21 : t < 2.3 ? 21 + 21 * ((t - 0.9) / 1.4) ** 0.8 : t < 2.6 ? 42 - 40 * (t - 2.3) : 30 + 5.5 * (t - 2.6),
        w = wob(s.r, 21, 5),
        far = (t: number) => (t < 2.4 ? 1 : Math.exp(-(t - 2.4) * 0.75));
      tone(s, {
        at: 0.12,
        dur: 4.86,
        f: rpm,
        h: [0.5, 1, 0.9, 0.75, 0.5, 0.5, 0.3, 0.28, 0.2, 0.18, 0.1, 0.12],
        g: 0.12,
        a: 0.25,
        rel: 1.4,
        mod: t => far(t) * (0.8 + 0.35 * w(t)),
      });
      yield;
      let ph = 0,
        t0 = 0;
      const pulse = (t: number) => {
        ph += Math.max(0, t - t0) * rpm(t);
        t0 = t;
        const x = ph % 1;
        return Math.exp(-x * 5) * far(t) * (0.8 + 0.4 * w(t * 0.7));
      };
      hiss(s, { at: 0.12, a: 0.2, dur: 4.86, rel: 1.4, g: 0.3, f: 620, to: 420, q: 0.6, mod: pulse });
      yield;
      hiss(s, { at: 0.12, a: 0.3, dur: 4.86, rel: 1.5, g: 0.13, f: 150, t: 'lp', mod: far });
    },
  },
  forklift: {
    sec: 2.5,
    lv: -33,
    n: 2,
    make(s) {
      const v = (t: number) => Math.min(1, t / 0.8, Math.max(0, (2.3 - t) / 0.8)),
        w = wob(s.r, 12, 2.5);
      tone(s, {
        dur: 2.35,
        f: t => 120 + 260 * v(t),
        h: [1, 0.35, 0.3, 0.1, 0.14],
        g: 0.07,
        a: 0.2,
        rel: 0.4,
        mod: t => 0.35 + 0.65 * v(t),
      });
      hiss(s, { a: 0.3, dur: 2.35, rel: 0.4, g: 0.16, f: 230, t: 'lp', mod: t => v(t) * (0.8 + 0.5 * w(t)) });
      strike(s, plate(s.r, 260, 12, 0.3), 0.18, jit(s.r, 0.5, 0.2), { ms: 0.16 });
      strike(s, plate(s.r, 300, 12, 0.26), 0.12, jit(s.r, 1.9, 0.06), { ms: 0.16 });
    },
  },
  /** Импульсная продувка фильтра: редкий «пумф» из угла цеха. */
  pulseJet: {
    sec: 0.8,
    lv: -34,
    n: 2,
    make(s) {
      thud(s, 88, 0.7, 0, 0.18);
      puff(s, 0.002, 0.24, 0.07, 1800);
      modes(s, plate(s.r, 150, 14, 0.4, { damp: 900 }), 0.12, 0.004, 0.4);
    },
  },
} satisfies Record<string, Recipe>;
