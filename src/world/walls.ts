// Стены в разрезе (штукатурка, утеплитель, наружная панель), окна, колонны, обрезанные концы ферм, крупная надпись.
import * as THREE from 'three';
import { GATE, HALL, OFFICE, type V3 } from '../core/layout';
import type { Ctx, MatName } from '../core/types';
import { canvasTex, FONT, INK, Kit, type Mat } from './kit';
import { wool, zebra } from './surfaces';

interface Hole {
  a: number;
  b: number;
  y0: number;
  y1: number;
}
const T = { plaster: 0.07, wool: 0.22, out: 0.3 } as const;
/** Колонны у задней и левой стен. Над ними обрезанные фермы и светильники (lamps.ts). */
export const COLS = { back: [-10.2, -4.02, 0.22, 2.75, 9.72, 12.72], left: [-6.1, -3.0, 0.2, 3.4, 7.2] } as const;
const TRUSS = { y0: 3.96, y1: 4.46, len: 1.15 } as const;
export const TRUSS_TIP = TRUSS.len;

const WINDOWS_BACK: Hole[] = [
  [-11.65, 2.2],
  [-8.55, 2.5],
  [-5.65, 2.5],
  [-1.9, 3.2],
  [1.5, 1.8],
].map(([c, w]) => ({ a: c - w / 2, b: c + w / 2, y0: 3.42, y1: 4.22 }));
const WINDOWS_LEFT: Hole[] = [-4.55, -1.4, 1.8, 5.3].map(c => ({ a: c - 1.12, b: c + 1.12, y0: 2.05, y1: 3.92 }));

export function buildWalls(ctx: Ctx) {
  const k = new Kit(ctx, ctx.group('hall')),
    gate: Hole = { a: GATE.x - GATE.w / 2, b: GATE.x + GATE.w / 2, y0: 0, y1: GATE.h },
    { x0, x1, z0, z1, h } = HALL;
  // задняя стена: u = x, слой вдоль −z; левая: u = z, слой вдоль −x
  const back = (m: Mat, u: number, y: number, w: number, hh: number, d0: number, d1: number) =>
      k.box(m, [w, hh, d1 - d0], [u, y, z0 - (d0 + d1) / 2]),
    left = (m: Mat, u: number, y: number, w: number, hh: number, d0: number, d1: number) =>
      k.box(m, [d1 - d0, hh, w], [x0 - (d0 + d1) / 2, y, u]);
  layers(back, x0, x1, [...WINDOWS_BACK, gate], h);
  layers(left, z0, z1, WINDOWS_LEFT, h);
  // фундамент под стенами
  k.box('concrete', [T.out, 0.2, z1 - z0 + T.out], [x0 - T.out / 2, -0.2, -T.out / 2]);
  k.box('concrete', [x1 - x0, 0.2, T.out], [0, -0.2, z0 - T.out / 2]);
  // цоколь и киноварная полоса
  const bandB = (a: number, b: number) => {
    const c = (a + b) / 2;
    k.box('deep', [b - a, 0.11, 0.035], [c, 0, z0 + 0.017], { r: 0.008, cast: false });
    k.box('vermil', [b - a, 0.065, 0.024], [c, HALL.band - 0.03, z0 + 0.012], { r: 0.006, cast: false });
  };
  bandB(x0, gate.a - 0.14);
  bandB(gate.b + 0.14, x1);
  k.box('deep', [0.035, 0.11, z1 - z0], [x0 + 0.017, 0, 0], { r: 0.008, cast: false });
  k.box('vermil', [0.024, 0.065, z1 - z0], [x0 + 0.012, HALL.band - 0.03, 0], { r: 0.006, cast: false });

  const view = windows(ctx, k);
  steel(k);
  // надпись над конторой
  k.sign(
    5.5,
    0.8,
    (x, w, q) => {
      x.fillStyle = INK.deep;
      x.textAlign = 'center';
      x.font = `800 ${q * 0.98}px ${FONT}`;
      x.fillText('ЛАЗЕРНАЯ РЕЗКА', w / 2, q * 0.86, w - 4);
    },
    [(OFFICE.x0 + OFFICE.x1) / 2, 3.66, z0 + 0.004],
    undefined,
    { cut: true, ppm: 184 },
  );
  k.box('vermil', [5.45, 0.05, 0.02], [(OFFICE.x0 + OFFICE.x1) / 2, 3.13, z0 + 0.008], { cast: false });
  return view;
}

type Put = (m: Mat, u: number, y: number, w: number, h: number, d0: number, d1: number) => void;
/** Три слоя с проёмами. Верх срезан: видно толщину и утеплитель. */
function layers(put: Put, a: number, b: number, holes: Hole[], h: number) {
  const run = (from: number, y0: number, y1: number, m: Mat, d0: number, d1: number) => {
    const cuts = [...new Set([from, b, ...holes.flatMap(q => [q.a, q.b])])].sort((p, q) => p - q);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const u0 = cuts[i],
        u1 = cuts[i + 1],
        c = (u0 + u1) / 2;
      let y = y0;
      const over = holes.filter(q => q.a < c && q.b > c).sort((p, q) => p.y0 - q.y0);
      for (const q of over) {
        if (Math.min(q.y0, y1) > y) put(m, c, y, u1 - u0, Math.min(q.y0, y1) - y, d0, d1);
        y = Math.max(y, q.y1);
      }
      if (y < y1) put(m, c, y, u1 - u0, y1 - y, d0, d1);
    }
  };
  run(a, 0, HALL.band, 'wallGreen', 0, T.plaster);
  run(a, HALL.band, h, 'wall', 0, T.plaster);
  run(a - T.plaster, 0, h - 0.035, wool(), T.plaster, T.wool);
  run(a - T.wool, 0, h, 'panelWall', T.wool, T.out);
}

/** Окна: переплёт и общая картинка за стеклом. Возвращает материал вида: днём светлый, ночью синий. */
function windows(ctx: Ctx, k: Kit) {
  const tex =
      ctx.assets.texture('view_day') ??
      canvasTex(256, 256, (x, w, h) => {
        const g = x.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#a9d0e4');
        g.addColorStop(0.62, '#e8f1ea');
        g.addColorStop(0.64, '#a8bfa5');
        g.addColorStop(1, '#8fab90');
        x.fillStyle = g;
        x.fillRect(0, 0, w, h);
      }),
    view = new THREE.MeshBasicMaterial({ name: 'view', map: tex, side: THREE.DoubleSide });
  const pane = (q: Hole, side: boolean, from: number, to: number) => {
    const w = q.b - q.a,
      hh = q.y1 - q.y0,
      c = (q.a + q.b) / 2,
      deep = 0.13,
      g = k.group(side ? [HALL.x0, q.y0, c] : [c, q.y0, HALL.z0], side ? [0, Math.PI / 2, 0] : [0, 0, 0]),
      f = new Kit(ctx, g),
      p = f.plane(view, w, hh, [0, hh / 2, -deep], { recv: false }),
      u = p.geometry.attributes.uv;
    // каждое окно показывает свою часть общей панорамы
    const lo = 0.34,
      hi = side ? 0.86 : 0.8;
    for (let i = 0; i < u.count; i++) {
      const along = side ? 1 - (c + (i % 2 ? -w / 2 : w / 2) - from) / (to - from) : (c + (i % 2 ? w / 2 : -w / 2) - from) / (to - from);
      u.setXY(i, along, i < 2 ? hi : lo);
    }
    const bar = (x: number, y: number, bw: number, bh: number, d = 0.05, r = 0) =>
      f.box('white', [bw, bh, d], [x, y, -deep + d / 2], { r, cast: false });
    // коробка закрывает слои стены в проёме
    const e = 0.05,
      D = T.out + 0.03,
      z = -T.out / 2 + 0.012;
    for (const s of [-1, 1]) f.box('white', [e, hh, D], [s * (w / 2 - e / 2 + 0.002), 0, z], { cast: false });
    f.box('white', [w, e, D], [0, hh - e + 0.002, z], { cast: false });
    f.box('white', [w + 0.22, 0.05, D + 0.12], [0, -0.03, z + 0.06], { r: 0.014 });
    const n = Math.max(2, Math.round(w / 0.56)),
      m = side ? 3 : 1;
    for (let i = 1; i < n; i++) bar(-w / 2 + (w * i) / n, 0, 0.034, hh);
    for (let i = 1; i < m; i++) bar(0, (hh * i) / m - 0.017, w, 0.034, 0.046);
    if (side) bar(0, (hh * 2) / 3 - 0.03, w, 0.06, 0.066);
    // ручка фрамуги
    f.box('brass', [0.14, 0.02, 0.03], [w / 2 - w / n / 2, side ? (hh * 2) / 3 + 0.06 : 0.09, -deep + 0.055], { cast: false });
  };
  WINDOWS_BACK.forEach(q => pane(q, false, HALL.x0, HALL.x1));
  WINDOWS_LEFT.forEach(q => pane(q, true, HALL.z0, HALL.z1));
  const says = ['Свет с двух сторон: тени мягче, и лист видно без бликов.', 'За окном обычный день. А у нас луч ярче солнца.'];
  let i = 0;
  ctx.taps.add({
    id: 'w:windows',
    obj: windowHits(k),
    label: 'Окна',
    say: () => (ctx.env.night > 0.5 ? 'Ночная смена. В цехе светло, как днём.' : says[i++ % says.length]),
  });
  return view;
}
function windowHits(k: Kit) {
  const g = k.group([0, 0, 0], [0, 0, 0], true),
    h = new Kit(k.ctx, g);
  WINDOWS_LEFT.forEach(q => h.hit([0.12, q.y1 - q.y0, q.b - q.a], [HALL.x0 + 0.05, (q.y0 + q.y1) / 2, (q.a + q.b) / 2]));
  WINDOWS_BACK.forEach(q => h.hit([q.b - q.a, q.y1 - q.y0, 0.12], [(q.a + q.b) / 2, (q.y0 + q.y1) / 2, HALL.z0 + 0.05]));
  return g;
}

/** Колонны, ригели, концы ферм с киноварным срезом: крыша «снята», как на разрезном макете. */
function steel(k: Kit) {
  const { x0, x1, z0, z1, h } = HALL;
  const column = (at: V3, ry: number) => {
    const c = new Kit(k.ctx, k.group(at, [0, ry, 0])),
      w = 0.2,
      d = 0.2,
      t = 0.028;
    c.box('deep', [w, h, t], [0, 0, t / 2 + 0.002]);
    c.box('deep', [w, h, t], [0, 0, d - t / 2]);
    c.box('deep', [t, h, d - t], [0, 0, d / 2]);
    c.box('vermil', [w - 0.004, 0.012, d], [0, h - 0.002, d / 2 + 0.001], { cast: false });
    c.box(zebra(), [w + 0.012, 0.75, d + 0.008], [0, 0.03, d / 2 + 0.006], { r: 0.01 });
    c.box('dark', [w + 0.12, 0.03, d + 0.08], [0, 0, d / 2 + 0.04], { r: 0.008 });
    // консоль фермы: два пояса и раскосы, торцы среза киноварные
    const { y0, y1, len } = TRUSS,
      chord = (y: number, a: number, b: number, q = 0.07, m: MatName = 'deep') => c.box(m, [q, q, b - a], [0, y - q / 2, (a + b) / 2]);
    chord(y1, d, len);
    chord(y0, d, len);
    chord(y1, len, len + 0.012, 0.074, 'vermil');
    chord(y0, len, len + 0.012, 0.074, 'vermil');
    const n = 3,
      step = (len - d - 0.06) / n;
    for (let i = 0; i < n; i++) {
      const a = d + 0.03 + i * step,
        ya = i % 2 ? y1 : y0,
        yb = i % 2 ? y0 : y1,
        dy = yb - ya,
        l = Math.hypot(step, dy);
      c.box('deep', [0.036, 0.036, l], [0, (ya + yb) / 2 - 0.018, a + step / 2], { rot: [-Math.atan2(dy, step), 0, 0] });
    }
    c.box('deep', [0.036, y1 - y0, 0.036], [0, y0, len - 0.05]);
    for (const y of [y0, y1])
      for (const s of [-1, 1]) c.cyl('zinc', [0.018, 0.018, 0.02, 6], [s * 0.07, y, d - 0.002], { axis: 'z', cast: false });
  };
  COLS.back.forEach(x => column([x, 0, z0], 0));
  COLS.left.forEach(z => column([x0, 0, z], Math.PI / 2));
  // ригели вдоль стен
  const girder = (len: number, p: V3, side: boolean) => {
    const f = (hh: number, d: number, y: number, m: MatName = 'deep') =>
      k.box(m, side ? [d, hh, len] : [len, hh, d], [p[0], p[1] + y, p[2]]);
    f(0.022, 0.12, 0);
    f(0.022, 0.12, 0.16);
    f(0.16, 0.022, 0.01);
  };
  girder(x1 - x0, [(x0 + x1) / 2, 4.37, z0 + 0.075], false);
  girder(z1 - z0 - 0.15, [x0 + 0.075, 4.37, (z0 + z1) / 2 + 0.07], true);
}
