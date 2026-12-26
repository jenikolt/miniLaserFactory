// Чистая геометрия: контуры, раскрой, траектория. Без three.js и DOM, проверяется в node.
import { COUPON, SHEET } from '../core/layout';
import type { Cam, Item, Plan, Pt, Seg, SegKind, Shape } from './schema';
const TAU = Math.PI * 2;
export function circle(cx: number, cy: number, r: number, n = 28): Pt[] {
  return Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * TAU) * r, cy + Math.sin((i / n) * TAU) * r]);
}
/** Многоугольник со скруглёнными углами; третье число точки — свой радиус. */
export function roundPoly(pts: (Pt | [number, number, number])[], r: number, seg = 5): Pt[] {
  const out: Pt[] = [],
    n = pts.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i],
      a = pts[(i + n - 1) % n],
      b = pts[(i + 1) % n],
      la = Math.hypot(a[0] - p[0], a[1] - p[1]),
      lb = Math.hypot(b[0] - p[0], b[1] - p[1]),
      k = Math.min(p[2] ?? r, la * 0.48, lb * 0.48);
    if (k < 1e-4) {
      out.push([p[0], p[1]]);
      continue;
    }
    const s = [p[0] + ((a[0] - p[0]) / la) * k, p[1] + ((a[1] - p[1]) / la) * k],
      e = [p[0] + ((b[0] - p[0]) / lb) * k, p[1] + ((b[1] - p[1]) / lb) * k];
    for (let j = 0; j <= seg; j++) {
      const t = j / seg,
        u = 1 - t;
      out.push([u * u * s[0] + 2 * u * t * p[0] + t * t * e[0], u * u * s[1] + 2 * u * t * p[1] + t * t * e[1]]);
    }
  }
  return out;
}
export function bbox(pts: Pt[]) {
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const [x, y] of pts) {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}
export const area = (p: Pt[]) =>
  Math.abs(p.reduce((s, [x, y], i) => s + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0)) / 2;
/** Площадь металла в детали, м². */
export const metal = (s: Shape) => area(s.outline) - s.holes.reduce((q, h) => q + area(h), 0);
const cumulative = (p: Pt[]) =>
  p.reduce<number[]>((c, q, i) => (c.push(i ? c[i - 1] + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), c), []);
export const lengthOf = (p: Pt[]) => cumulative(p)[p.length - 1] ?? 0;
const centroid = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
export const couponPart = (): Shape => ({
  outline: roundPoly(
    [
      [-0.13, -0.1],
      [0.13, -0.1],
      [0.13, 0.1],
      [-0.13, 0.1],
    ],
    0.03,
  ),
  holes: [
    circle(0.05, 0, 0.045, 22),
    roundPoly(
      [
        [-0.09, -0.045],
        [-0.03, -0.045],
        [-0.06, 0.05],
      ],
      0.004,
      2,
    ),
  ],
});
export { COUPON, SHEET };

/* ---------- свой эскиз ---------- */
function rdp(p: Pt[], eps: number): Pt[] {
  if (p.length < 3) return p;
  const [ax, ay] = p[0],
    [bx, by] = p[p.length - 1],
    L = Math.hypot(bx - ax, by - ay) || 1e-9;
  let m = 0,
    k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = Math.abs((by - ay) * p[i][0] - (bx - ax) * p[i][1] + bx * ay - by * ax) / L;
    if (d > m) {
      m = d;
      k = i;
    }
  }
  return m > eps ? [...rdp(p.slice(0, k + 1), eps).slice(0, -1), ...rdp(p.slice(k), eps)] : [p[0], p[p.length - 1]];
}
export function selfIntersects(p: Pt[]) {
  const n = p.length,
    c = (a: Pt, b: Pt, q: Pt) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
  for (let i = 0; i < n; i++)
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const a = p[i],
        b = p[(i + 1) % n],
        d = p[j],
        e = p[(j + 1) % n];
      if (c(a, b, d) * c(a, b, e) < 0 && c(d, e, a) * c(d, e, b) < 0) return true;
    }
  return false;
}
/** Точки пальца → деталь. */
export function sketchToPart(raw: Pt[]): { shape?: Shape; error?: string } {
  if (raw.length < 8) return { error: 'Контур слишком короткий. Обведите фигуру одной линией.' };
  const b = bbox(raw),
    size = Math.max(b.w, b.h);
  if (size < 1e-6 || Math.min(b.w, b.h) / size < 0.12) return { error: 'Фигура слишком узкая. Нарисуйте её шире.' };
  const k = 0.42 / size,
    cx = (b.x0 + b.x1) / 2,
    cy = (b.y0 + b.y1) / 2;
  let p: Pt[] = raw.map(([x, y]) => [(x - cx) * k, (y - cy) * k]);
  // незамкнутый контур делим по самой дальней точке, иначе упрощение вырождается
  let far = 0,
    fd = 0;
  p.forEach((q, i) => {
    const d = Math.hypot(q[0] - p[0][0], q[1] - p[0][1]);
    if (d > fd) {
      fd = d;
      far = i;
    }
  });
  p = [...rdp(p.slice(0, far + 1), 0.004).slice(0, -1), ...rdp([...p.slice(far), p[0]], 0.004).slice(0, -1)];
  p = p.filter((q, i) => Math.hypot(q[0] - p[(i + 1) % p.length][0], q[1] - p[(i + 1) % p.length][1]) > 0.004);
  if (p.length < 3) return { error: 'Не получилось распознать фигуру. Попробуйте ещё раз.' };
  if (selfIntersects(p)) return { error: 'Линия пересекает сама себя. Станку нужен простой контур.' };
  return { shape: { outline: roundPoly(p, 0.012, 3), holes: [] } };
}

/* ---------- раскрой и траектория ---------- */
/** Раскладка деталей сеткой. gap и поля — метры сцены. Порядок элементов — порядок реза. */
export function nest(part: Shape, count: number, gap = 0.012, order: Cam['order'] = 'snake', sheet = SHEET, margin = 0.035) {
  const b = bbox(part.outline),
    cols = Math.max(1, Math.floor((sheet.w - margin * 2 + gap) / (b.w + gap))),
    rows = Math.max(1, Math.floor((sheet.h - margin * 2 + gap) / (b.h + gap))),
    n = Math.min(count, cols * rows);
  let items: Item[] = [];
  for (let c = 0; c < cols && items.length < n; c++)
    for (let j = 0; j < rows && items.length < n; j++) {
      const r = order === 'snake' && c % 2 ? rows - 1 - j : j;
      items.push({ x: -sheet.w / 2 + margin + c * (b.w + gap) - b.x0, y: -sheet.h / 2 + margin + r * (b.h + gap) - b.y0 });
    }
  // вразброс: следующая деталь далеко от предыдущих, тепло успевает уйти
  if (order === 'spread') {
    const rest = [...items],
      out = [rest.shift()!];
    while (rest.length) {
      const last = out.slice(-2),
        k = rest.map(q => Math.min(...last.map(l => Math.hypot(l.x - q.x, l.y - q.y)))),
        i = k.indexOf(Math.max(...k));
      out.push(...rest.splice(i, 1));
    }
    items = out;
  }
  return { items, cols, rows, capacity: cols * rows };
}
/** Программа: подвод → прожиг → отверстия → наружный контур. v и rapid — метры сцены в секунду. */
export function plan(part: Shape, items: Item[], o: { v?: number; rapid?: number; pierce?: number; from?: Pt } = {}): Plan {
  const { v = 0.5, rapid = 2.2, pierce = 0.2, from = [1.5, 0] as Pt } = o,
    segs: Seg[] = [];
  let t = 0,
    pos = from,
    cutLen = 0;
  const push = (k: SegKind, pts: Pt[], dur: number, part: number, hole: number) => {
    segs.push({ k, pts, cum: cumulative(pts), t0: t, t1: t + dur, part, hole });
    t += dur;
  };
  items.forEach((it, pi) => {
    for (const [c, hole] of [...part.holes.map((h, i) => [h, i] as [Pt[], number]), [part.outline, -1] as [Pt[], number]]) {
      const pts = c.map(([x, y]) => [x + it.x, y + it.y] as Pt),
        g = centroid(pts),
        p0 = pts[0],
        d = Math.hypot(p0[0] - g[0], p0[1] - g[1]) || 1,
        // врезка: прожиг в отходе, затем подход к контуру
        s = hole < 0 ? 0.02 / d : -Math.min(0.02, d * 0.5) / d,
        lead: Pt = [p0[0] + (p0[0] - g[0]) * s, p0[1] + (p0[1] - g[1]) * s],
        path = [lead, ...pts, p0],
        L = lengthOf(path);
      push('rapid', [pos, lead], Math.max(0.06, lengthOf([pos, lead]) / rapid), pi, hole);
      push('pierce', [lead, lead], pierce, pi, hole);
      push('cut', path, L / v, pi, hole);
      cutLen += L;
      pos = p0;
    }
  });
  return { segs, total: t, cutLen };
}
/** Положение головы в момент t. hint — номер прошлого отрезка, чтобы не искать с начала. */
export function sample(pl: Plan, t: number, hint = 0) {
  const S = pl.segs;
  let i = Math.min(hint, S.length - 1);
  while (i > 0 && t < S[i].t0) i--;
  while (i < S.length - 1 && t >= S[i].t1) i++;
  const s = S[i],
    k = Math.min(1, Math.max(0, (t - s.t0) / (s.t1 - s.t0 || 1))),
    d = k * s.cum[s.cum.length - 1];
  let a = 0,
    b = s.cum.length - 1;
  while (b - a > 1) {
    const m = (a + b) >> 1;
    if (s.cum[m] <= d) a = m;
    else b = m;
  }
  const q = Math.min(1, (d - s.cum[a]) / (s.cum[b] - s.cum[a] || 1));
  return {
    i,
    k: s.k,
    part: s.part,
    hole: s.hole,
    x: s.pts[a][0] + (s.pts[b][0] - s.pts[a][0]) * q,
    y: s.pts[a][1] + (s.pts[b][1] - s.pts[a][1]) * q,
  };
}
/** Видимая скорость головы в сцене: зависит от настройки, но остаётся наблюдаемой. */
export const sceneSpeed = (v: number) => 0.34 + (0.42 * Math.log(Math.max(1, v))) / Math.log(30);
