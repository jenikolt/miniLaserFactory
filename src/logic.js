// Чистая логика: контуры, раскрой, траектория, модель качества реза.
// Не зависит от three.js и DOM, поэтому проверяется в node (npm test).

export const SHEET = { w: 2.6, h: 1.4 };       // единицы сцены, 1 = 1000 мм
export const COUPON = { w: 0.56, h: 0.4 };

const TAU = Math.PI * 2;

/* ---------- примитивы ---------- */

export function circle(cx, cy, r, n = 28) {
  const p = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  return p;
}

export function roundPoly(pts, r, seg = 5) {
  const out = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i], a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
    const rr = p[2] ?? r;
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const k = Math.min(rr, la * 0.48, lb * 0.48);
    if (k < 1e-4) { out.push([p[0], p[1]]); continue; }
    const s = [p[0] + (a[0] - p[0]) / la * k, p[1] + (a[1] - p[1]) / la * k];
    const e = [p[0] + (b[0] - p[0]) / lb * k, p[1] + (b[1] - p[1]) / lb * k];
    for (let j = 0; j <= seg; j++) {
      const t = j / seg, u = 1 - t;
      out.push([u * u * s[0] + 2 * u * t * p[0] + t * t * e[0], u * u * s[1] + 2 * u * t * p[1] + t * t * e[1]]);
    }
  }
  return out;
}

export function bbox(pts) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

const lengthOf = (pts) => { let l = 0; for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return l; };

function centroid(pts) { let x = 0, y = 0; for (const p of pts) { x += p[0]; y += p[1]; } return [x / pts.length, y / pts.length]; }

/* ---------- детали ---------- */

function gear() {
  const T = 14, r0 = 0.165, r1 = 0.205, o = [];
  for (let i = 0; i < T; i++) {
    const a = (i / T) * TAU, s = TAU / T;
    for (const [k, r] of [[0, r0], [0.22, r0], [0.34, r1], [0.66, r1], [0.78, r0]]) o.push([Math.cos(a + k * s) * r, Math.sin(a + k * s) * r]);
  }
  const holes = [circle(0, 0, 0.04, 24)];
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + 0.3; holes.push(circle(Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.028, 18)); }
  return { outline: o, holes };
}

function snowflake() {
  const side = [[0.045, 0.012], [0.078, 0.012], [0.114, 0.054], [0.131, 0.042], [0.104, 0.012], [0.146, 0.012], [0.172, 0.042], [0.188, 0.031], [0.17, 0.012], [0.21, 0.012]];
  const o = [];
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * TAU + Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
    const put = (r, q) => o.push([r * c - q * s, r * s + q * c]);
    for (const [r, q] of side) put(r, -q);
    put(0.226, 0);
    for (let i = side.length - 1; i >= 0; i--) put(side[i][0], side[i][1]);
  }
  return { outline: o, holes: [circle(0, 0, 0.022, 6)] };
}

function bracket() {
  const o = roundPoly([[-0.2, -0.2], [0.2, -0.2], [0.2, -0.1], [-0.1, 0.2], [-0.2, 0.2]], 0.028);
  return {
    outline: o,
    holes: [
      circle(-0.155, 0.145, 0.02, 18), circle(-0.155, -0.155, 0.02, 18), circle(0.145, -0.155, 0.02, 18), circle(-0.005, -0.155, 0.02, 18), circle(-0.155, -0.005, 0.02, 18),
      roundPoly([[-0.105, -0.105], [0.055, -0.105], [-0.105, 0.055]], 0.02),
    ],
  };
}

function cat() {
  const o = [], rx = 0.2, ry = 0.165;
  const e = (d) => [Math.cos(d * Math.PI / 180) * rx, Math.sin(d * Math.PI / 180) * ry - 0.025];
  for (let d = -90; d <= 28; d += 8) o.push(e(d));
  o.push([0.182, 0.2], [0.168, 0.208]);
  for (let d = 68; d <= 112; d += 8) o.push(e(d));
  o.push([-0.168, 0.208], [-0.182, 0.2]);
  for (let d = 152; d < 270; d += 8) o.push(e(d));
  const eye = (x) => { const p = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; p.push([x + Math.cos(a) * 0.034, 0.01 + Math.sin(a) * 0.022 + Math.cos(a) * 0.008 * Math.sign(x)]); } return p; };
  const slot = (x, y, w, a) => { const c = Math.cos(a), s = Math.sin(a); return [[-w, -0.004], [w, -0.004], [w, 0.004], [-w, 0.004]].map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]); };
  return {
    outline: o,
    holes: [eye(-0.082), eye(0.082), roundPoly([[-0.022, -0.045], [0.022, -0.045], [0, -0.072]], 0.006, 3),
      slot(-0.115, -0.07, 0.036, -0.08), slot(-0.108, -0.096, 0.034, 0.16), slot(0.115, -0.07, 0.036, 0.08), slot(0.108, -0.096, 0.034, -0.16)],
  };
}

function flange() {
  const holes = [circle(0, 0, 0.085, 36)];
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU; holes.push(circle(Math.cos(a) * 0.145, Math.sin(a) * 0.145, 0.018, 16)); }
  return { outline: circle(0, 0, 0.195, 56), holes };
}

function rocket() {
  const half = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; half.push([0.078 * Math.sin(t * Math.PI / 2), 0.25 - 0.2 * (1 - Math.cos(t * Math.PI / 2))]); }
  half.push([0.078, -0.06], [0.145, -0.14], [0.15, -0.24], [0.07, -0.185], [0.045, -0.225]);
  const left = half.slice(1).reverse().map(([x, y]) => [-x, y]);
  return { outline: [...half, ...left], holes: [circle(0, 0.09, 0.034, 22), roundPoly([[-0.03, -0.02], [0.03, -0.02], [0.03, -0.12], [-0.03, -0.12]], 0.012, 3)] };
}

export const PARTS = {
  gear: { name: 'Шестерня', make: gear }, snowflake: { name: 'Снежинка', make: snowflake }, bracket: { name: 'Косынка', make: bracket },
  cat: { name: 'Кот-вывеска', make: cat }, flange: { name: 'Фланец', make: flange }, rocket: { name: 'Ракета', make: rocket },
};

const cache = {};
export const getPart = (id) => (cache[id] ??= PARTS[id].make());
export const setSketch = (shape) => { cache.sketch = shape; };

export const couponPart = () => ({ outline: roundPoly([[-0.13, -0.1], [0.13, -0.1], [0.13, 0.1], [-0.13, 0.1]], 0.03), holes: [circle(0.05, 0, 0.045, 22), roundPoly([[-0.09, -0.045], [-0.03, -0.045], [-0.06, 0.05]], 0.004, 2)] });

/* ---------- свой эскиз ---------- */

function rdp(p, eps) {
  if (p.length < 3) return p;
  const [ax, ay] = p[0], [bx, by] = p[p.length - 1], L = Math.hypot(bx - ax, by - ay) || 1e-9;
  let m = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) { const d = Math.abs((by - ay) * p[i][0] - (bx - ax) * p[i][1] + bx * ay - by * ax) / L; if (d > m) { m = d; k = i; } }
  return m > eps ? [...rdp(p.slice(0, k + 1), eps).slice(0, -1), ...rdp(p.slice(k), eps)] : [p[0], p[p.length - 1]];
}

export function selfIntersects(p) {
  const n = p.length, c = (a, b, q) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) {
    if (i === 0 && j === n - 1) continue;
    const a = p[i], b = p[(i + 1) % n], d = p[j], e = p[(j + 1) % n];
    if (c(a, b, d) * c(a, b, e) < 0 && c(d, e, a) * c(d, e, b) < 0) return true;
  }
  return false;
}

/** Точки пальца → деталь. Возвращает { shape } или { error }. */
export function sketchToPart(raw) {
  if (raw.length < 8) return { error: 'Контур слишком короткий. Обведите фигуру одной линией.' };
  const b = bbox(raw), size = Math.max(b.w, b.h);
  if (size < 1e-6 || Math.min(b.w, b.h) / size < 0.12) return { error: 'Фигура слишком узкая. Нарисуйте её шире.' };
  const k = 0.42 / size, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
  let p = raw.map(([x, y]) => [(x - cx) * k, (y - cy) * k]);
  // незамкнутый контур делим по самой дальней точке, иначе RDP вырождается
  let far = 0, fd = 0;
  p.forEach((q, i) => { const d = Math.hypot(q[0] - p[0][0], q[1] - p[0][1]); if (d > fd) { fd = d; far = i; } });
  p = [...rdp(p.slice(0, far + 1), 0.004).slice(0, -1), ...rdp([...p.slice(far), p[0]], 0.004).slice(0, -1)];
  p = p.filter((q, i) => { const r = p[(i + 1) % p.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > 0.004; });
  if (p.length < 3) return { error: 'Не получилось распознать фигуру. Попробуйте ещё раз.' };
  if (selfIntersects(p)) return { error: 'Линия пересекает сама себя. Станку нужен простой контур.' };
  p = roundPoly(p, 0.012, 3);
  return { shape: { outline: p, holes: [] } };
}

/* ---------- раскрой и траектория ---------- */

export function nest(part, count, sheet = SHEET, gap = 0.045, margin = 0.035) {
  const b = bbox(part.outline), W = sheet.w - margin * 2, H = sheet.h - margin * 2;
  const cols = Math.max(1, Math.floor((W + gap) / (b.w + gap))), rows = Math.max(1, Math.floor((H + gap) / (b.h + gap)));
  const n = Math.min(count, cols * rows), items = [];
  for (let c = 0; c < cols && items.length < n; c++) for (let j = 0; j < rows && items.length < n; j++) {
    const r = c % 2 ? rows - 1 - j : j;
    items.push({ x: -sheet.w / 2 + margin + c * (b.w + gap) - b.x0, y: -sheet.h / 2 + margin + r * (b.h + gap) - b.y0 });
  }
  return { items, cols, rows, capacity: cols * rows };
}

/** Собирает программу: подвод → прожиг → отверстия → наружный контур. */
export function plan(part, items, { v = 0.5, rapid = 2.2, pierce = 0.2, from = [1.5, 0] } = {}) {
  const segs = []; let t = 0, pos = from, cutLen = 0;
  const push = (k, pts, dur, extra) => { segs.push({ k, pts, cum: cumulative(pts), t0: t, t1: t + dur, ...extra }); t += dur; };
  items.forEach((it, pi) => {
    const contours = [...part.holes.map((h, i) => [h, i]), [part.outline, -1]];
    for (const [c, hole] of contours) {
      const pts = c.map(([x, y]) => [x + it.x, y + it.y]), g = centroid(pts), p0 = pts[0];
      const d = Math.hypot(p0[0] - g[0], p0[1] - g[1]) || 1, s = hole < 0 ? 0.02 / d : -Math.min(0.02, d * 0.5) / d;
      const lead = [p0[0] + (p0[0] - g[0]) * s, p0[1] + (p0[1] - g[1]) * s];
      const move = [pos, lead];
      push('rapid', move, Math.max(0.06, lengthOf(move) / rapid), { part: pi, hole });
      push('pierce', [lead, lead], pierce, { part: pi, hole });
      const path = [lead, ...pts, p0], L = lengthOf(path);
      push('cut', path, L / v, { part: pi, hole });
      cutLen += L; pos = p0;
    }
  });
  return { segs, total: t, cutLen };
}

function cumulative(p) { const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return c; }

/** Положение головы в момент t. hint — индекс прошлого сегмента, чтобы не искать с начала. */
export function sample(pl, t, hint = 0) {
  const S = pl.segs; let i = Math.min(hint, S.length - 1);
  while (i > 0 && t < S[i].t0) i--;
  while (i < S.length - 1 && t >= S[i].t1) i++;
  const s = S[i], k = Math.min(1, Math.max(0, (t - s.t0) / (s.t1 - s.t0 || 1))), d = k * s.cum[s.cum.length - 1];
  let a = 0, b = s.cum.length - 1;
  while (b - a > 1) { const m = (a + b) >> 1; if (s.cum[m] <= d) a = m; else b = m; }
  const l = s.cum[b] - s.cum[a] || 1, q = Math.min(1, (d - s.cum[a]) / l);
  return { i, k: s.k, part: s.part, hole: s.hole, x: s.pts[a][0] + (s.pts[b][0] - s.pts[a][0]) * q, y: s.pts[a][1] + (s.pts[b][1] - s.pts[a][1]) * q };
}

/* ---------- материалы и модель качества ---------- */

export const MATERIALS = {
  steel: { name: 'Сталь', full: 'Конструкционная сталь', k: 1, color: 0x8d969c, rough: 0.42, best: (t) => (t >= 3 ? 'o2' : 'n2') },
  inox: { name: 'Нержавейка', full: 'Нержавеющая сталь', k: 1.15, color: 0xc9d0d4, rough: 0.24, best: () => 'n2' },
  alu: { name: 'Алюминий', full: 'Алюминий', k: 1.45, color: 0xdfe3e6, rough: 0.36, best: () => 'n2' },
  brass: { name: 'Латунь', full: 'Латунь', k: 1.6, color: 0xd9a441, rough: 0.28, best: () => 'n2' },
};
export const GASES = { o2: 'Кислород', n2: 'Азот', air: 'Воздух' };
export const LIMITS = { p: [0.5, 6, 0.1], v: [1, 30, 0.1], f: [-6, 4, 0.5] };

export function ideal(mat, t, p = 3) {
  const g = MATERIALS[mat].best(t);
  const v = Math.min(30, Math.max(1, (9 * p) / (MATERIALS[mat].k * Math.pow(t, 1.1))));
  const f = g === 'o2' ? Math.min(3, Math.round(t * 0.4) / 2 + 0.5) : -Math.round(t * 1.1) / 2;
  return { p, v: Math.round(v * 10) / 10, f, g };
}

/** Оценка реза: score 0..100, through — прорезан ли металл насквозь, notes — что видно на кромке. */
export function evaluate(mat, t, s) {
  const M = MATERIALS[mat], best = ideal(mat, t, s.p);
  const vi = (9 * s.p) / (M.k * Math.pow(t, 1.1)), r = s.v / vi;
  const fe = (s.f - best.f) / (1 + t * 0.12), notes = []; let score = 100;
  const lag = Math.max(0, r - 0.8), heat = Math.max(0, 0.8 - r);
  const eff = r * (1 + 0.05 * fe * fe);
  const through = eff <= 1.4;
  if (!through) notes.push({ bad: 2, text: 'Луч не прошёл насквозь.', fix: 'Снизьте скорость или добавьте мощность.' });
  else if (r > 1.1) { score -= (r - 1.1) * 130; notes.push({ bad: 1, text: 'Штрихи на кромке загнуты назад.', fix: 'Скорость чуть выше нормы.' }); }
  if (r < 0.8) { score -= Math.min(60, heat * 95); notes.push({ bad: r < 0.5 ? 2 : 1, text: r < 0.5 ? 'Кромка пережжена, углы оплыли.' : 'Кромка перегрета.', fix: 'Поднимите скорость или убавьте мощность.' }); }
  if (Math.abs(fe) > 0.45) { score -= Math.min(45, Math.abs(fe) * 13); notes.push({ bad: Math.abs(fe) > 1.6 ? 2 : 1, text: 'Снизу висят капли грата.', fix: fe > 0 ? 'Опустите фокус.' : 'Поднимите фокус.' }); }
  let ox = 0;
  if (s.g !== best.g) {
    ox = s.g === 'air' ? 0.45 : 1; score -= s.g === 'air' ? 10 : 26;
    notes.push({ bad: s.g === 'air' ? 1 : 2, text: s.g === 'n2' ? 'Азот режет толстую сталь медленно, кромка рваная.' : 'Кромка окислилась и потемнела.', fix: `Для этого листа подходит ${GASES[best.g].toLowerCase()}.` });
  }
  score = through ? Math.round(Math.max(12, Math.min(100, score))) : 0;
  if (!notes.length) notes.push({ bad: 0, text: 'Кромка ровная, грата нет.', fix: 'Можно резать лист.' });
  return { score, through, notes, r, lag, heat, focus: fe, ox, stars: stars(score) };
}
export const stars = (s) => (s >= 90 ? 3 : s >= 70 ? 2 : s >= 40 ? 1 : 0);
export const PASS = 40;

/** Видимая скорость головы в сцене: зависит от настройки, но остаётся наблюдаемой. */
export const sceneSpeed = (v) => 0.34 + 0.42 * Math.log(v) / Math.log(30);

export const ORDERS = [
  { id: 'snow', who: 'Городская ёлка', what: 'Снежинки на главную площадь', part: 'snowflake', mat: 'inox', t: 1, n: 10, pay: 1800 },
  { id: 'clock', who: 'Часовая мастерская', what: 'Шестерни для башенных часов', part: 'gear', mat: 'brass', t: 2, n: 12, pay: 2600 },
  { id: 'cat', who: 'Кофейня «Усы»', what: 'Вывески с котом', part: 'cat', mat: 'alu', t: 3, n: 8, pay: 2400 },
  { id: 'shelf', who: 'Столярный цех', what: 'Косынки для стеллажей', part: 'bracket', mat: 'steel', t: 6, n: 12, pay: 2900 },
  { id: 'toy', who: 'Кружок космонавтики', what: 'Ракеты-призы', part: 'rocket', mat: 'inox', t: 2, n: 10, pay: 2200 },
  { id: 'pipe', who: 'Котельная №3', what: 'Фланцы под трубу', part: 'flange', mat: 'steel', t: 10, n: 8, pay: 3600 },
];
