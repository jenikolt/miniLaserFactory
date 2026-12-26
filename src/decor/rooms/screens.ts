// Экраны конторы: чертёж детали с размерами, раскладка на листе, план смены на доске, лист плоттера.
import * as THREE from 'three';
import type { Item, Pt, Shape } from '../../game/schema';
import type { G } from './draw';
import { INK, arrow, disc, poly, rect, text } from './draw';
import { bbox, metal } from '../../game/geo';
import { SHEET } from '../../core/layout';
import { catFace } from './posters';

const CAD = { bg: '#12231f', grid: 'rgba(150,200,175,.10)', line: '#e9f1e4', dim: '#f0bf48', hole: '#7fd0b4', soft: '#8fae9f' };
const PAPER = { bg: '#f6f1e2', grid: 'rgba(40,70,60,.07)', line: '#22302d', dim: '#bd3a22', hole: '#22302d', soft: '#6d766c' };
type Skin = typeof CAD;
/** Холст, который можно перерисовать; для экранов — светится сам. */
export class Live {
  cv = document.createElement('canvas');
  x: G;
  tex: THREE.CanvasTexture;
  mat: THREE.MeshBasicMaterial | THREE.MeshStandardMaterial;
  constructor(
    public w: number,
    public h: number,
    public glow: boolean,
    name: string,
  ) {
    this.cv.width = w;
    this.cv.height = h;
    this.x = this.cv.getContext('2d')!;
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 8;
    this.mat = glow ? new THREE.MeshBasicMaterial({ map: this.tex }) : new THREE.MeshStandardMaterial({ map: this.tex, roughness: 0.55 });
    this.mat.name = name;
  }
  paint(f: (x: G, w: number, h: number) => void) {
    const x = this.x;
    x.save();
    x.lineJoin = x.lineCap = 'round';
    f(x, this.w, this.h);
    x.restore();
    this.tex.needsUpdate = true;
  }
}
const contour = (x: G, p: Pt[], cx: number, cy: number, k: number) => {
  p.forEach(([a, b], i) => (i ? x.lineTo(cx + a * k, cy - b * k) : x.moveTo(cx + a * k, cy - b * k)));
  x.closePath();
};
const mm = (v: number) => (Math.round(v * 10000) / 10).toString().replace('.', ',');
/** Круглые отверстия, сгруппированные по диаметру. */
function rounds(s: Shape) {
  const g = new Map<string, { d: number; list: Pt[] }>();
  for (const h of s.holes) {
    const b = bbox(h),
      cx = (b.x0 + b.x1) / 2,
      cy = (b.y0 + b.y1) / 2,
      far = h.map(p => Math.hypot(p[0] - cx, p[1] - cy)),
      d = Math.max(...far) * 2;
    // круг — многоугольник, все вершины которого одинаково далеки от середины
    if (h.length < 10 || Math.min(...far) < d * 0.47) continue;
    const key = d.toFixed(3);
    if (!g.has(key)) g.set(key, { d, list: [] });
    g.get(key)!.list.push([cx, cy]);
  }
  return [...g.values()].sort((a, b) => b.d - a.d);
}
/** Чертёж: контур, габариты, диаметры, осевые, рамка. */
export function drawing(x: G, w: number, h: number, s: Shape, title: string, skin: Skin = CAD) {
  rect(x, 0, 0, w, h, skin.bg);
  const u = h / 560;
  x.beginPath();
  for (let q = 0; q < w; q += 28 * u) (x.moveTo(q, 0), x.lineTo(q, h));
  for (let q = 0; q < h; q += 28 * u) (x.moveTo(0, q), x.lineTo(w, q));
  x.strokeStyle = skin.grid;
  x.lineWidth = 1.5 * u;
  x.stroke();
  const top = 78 * u,
    foot = 74 * u,
    b = bbox(s.outline),
    k = Math.min((w - 330 * u) / b.w, (h - top - foot - 110 * u) / b.h),
    cx = w / 2 - ((b.x0 + b.x1) / 2) * k - 36 * u,
    cy = top + (h - top - foot - 62 * u) / 2 + ((b.y0 + b.y1) / 2) * k + 6 * u,
    L = cx + b.x0 * k,
    R = cx + b.x1 * k,
    T = cy - b.y1 * k,
    B = cy - b.y0 * k;
  x.beginPath();
  contour(x, s.outline, cx, cy, k);
  s.holes.forEach(q => contour(x, q, cx, cy, k));
  x.fillStyle = skin === CAD ? 'rgba(127,208,180,.13)' : 'rgba(40,70,60,.09)';
  x.fill('evenodd');
  x.beginPath();
  contour(x, s.outline, cx, cy, k);
  x.strokeStyle = skin.line;
  x.lineWidth = 5 * u;
  x.stroke();
  x.beginPath();
  s.holes.forEach(q => contour(x, q, cx, cy, k));
  x.strokeStyle = skin.hole;
  x.lineWidth = 3.5 * u;
  x.stroke();
  // осевые
  x.setLineDash([18 * u, 6 * u, 4 * u, 6 * u]);
  poly(
    x,
    [
      [L - 14 * u, cy],
      [R + 14 * u, cy],
    ],
    null,
    skin.soft,
    1.6 * u,
    false,
  );
  poly(
    x,
    [
      [cx, T - 14 * u],
      [cx, B + 14 * u],
    ],
    null,
    skin.soft,
    1.6 * u,
    false,
  );
  x.setLineDash([]);
  // габариты
  const dy = B + 44 * u,
    dx = L - 52 * u,
    thin = 2.4 * u;
  for (const q of [L, R])
    poly(
      x,
      [
        [q, B + 8 * u],
        [q, dy + 10 * u],
      ],
      null,
      skin.dim,
      thin * 0.7,
      false,
    );
  for (const q of [T, B])
    poly(
      x,
      [
        [L - 8 * u, q],
        [dx - 10 * u, q],
      ],
      null,
      skin.dim,
      thin * 0.7,
      false,
    );
  const mx = (L + R) / 2,
    my = (T + B) / 2;
  arrow(x, mx, dy, L, dy, skin.dim, thin, 16 * u);
  arrow(x, mx, dy, R, dy, skin.dim, thin, 16 * u);
  arrow(x, dx, my, dx, T, skin.dim, thin, 16 * u);
  arrow(x, dx, my, dx, B, skin.dim, thin, 16 * u);
  const tag = (t: string, a: number, c: number) => {
    x.font = `800 ${42 * u}px "Sofia Sans Condensed", sans-serif`;
    const q = x.measureText(t).width + 18 * u;
    rect(x, a - q / 2, c - 23 * u, q, 46 * u, skin.bg);
    text(x, t, a, c + 14 * u, { size: 42 * u, color: skin.dim, weight: 800, align: 'center' });
  };
  tag(mm(b.w), mx, dy);
  x.save();
  x.translate(dx, my);
  x.rotate(-Math.PI / 2);
  tag(mm(b.h), 0, 0);
  x.restore();
  // диаметры справа, по группам
  rounds(s)
    .slice(0, 3)
    .forEach((g, i) => {
      const p = g.list.reduce((a, c) => (c[0] + c[1] * 0.4 > a[0] + a[1] * 0.4 ? c : a)),
        ly = T + 30 * u + i * 62 * u,
        lx = R + 40 * u,
        px = cx + p[0] * k,
        py = cy - p[1] * k,
        a = Math.atan2(ly - py, lx - px),
        r = (g.d / 2) * k,
        label = (g.list.length > 1 ? g.list.length + ' × ' : '') + 'Ø' + mm(g.d);
      arrow(x, lx, ly, px + Math.cos(a) * r, py + Math.sin(a) * r, skin.dim, thin, 14 * u);
      poly(
        x,
        [
          [lx, ly],
          [w - 26 * u, ly],
        ],
        null,
        skin.dim,
        thin,
        false,
      );
      text(x, label, lx + 6 * u, ly - 10 * u, { size: 38 * u, color: skin.dim, weight: 700, max: w - 26 * u - lx - 6 * u });
    });
  rect(x, 0, 0, w, 62 * u, skin === CAD ? '#1d3a33' : '#24423a');
  text(x, title, 24 * u, 45 * u, { size: 42 * u, color: '#f3ecda', weight: 800, max: w - 220 * u });
  text(x, 'ЧЕРТЁЖ', w - 24 * u, 42 * u, { size: 30 * u, color: '#a9c4b2', align: 'right' });
  poly(
    x,
    [
      [20 * u, h - 58 * u],
      [w - 20 * u, h - 58 * u],
    ],
    null,
    skin.soft,
    1.6 * u,
    false,
  );
  text(x, 'Размеры в мм', 24 * u, h - 21 * u, { size: 30 * u, color: skin.soft });
  text(x, `контуров: ${s.holes.length + 1}`, w - 24 * u, h - 21 * u, { size: 30 * u, color: skin.soft, align: 'right' });
}
/** Лист с раскладкой: готовые зелёные, текущая жёлтая, пунктир — переходы между деталями. */
export function nesting(x: G, w: number, h: number, s: Shape, items: Item[], done: number) {
  const u = h / 560;
  rect(x, 0, 0, w, h, CAD.bg);
  rect(x, 0, 0, w, 62 * u, '#1d3a33');
  text(x, `Раскрой: ${items.length} шт.`, 24 * u, 45 * u, { size: 42 * u, color: '#f3ecda', weight: 800, max: w * 0.5 });
  const use = items.length ? (metal(s) * items.length) / (SHEET.w * SHEET.h) : 0;
  text(x, `в деталях ${Math.round(use * 100)}% листа`, w - 24 * u, 42 * u, { size: 32 * u, color: CAD.dim, align: 'right', max: w * 0.45 });
  const k = Math.min((w - 48 * u) / SHEET.w, (h - 190 * u) / SHEET.h),
    cx = w / 2,
    cy = 62 * u + (h - 62 * u - 92 * u) / 2 + 4 * u;
  rect(x, cx - (SHEET.w / 2) * k, cy - (SHEET.h / 2) * k, SHEET.w * k, SHEET.h * k, '#5d6d68', 3 * u, '#a9bdb2', 3 * u);
  if (items.length > 1) {
    x.setLineDash([9 * u, 8 * u]);
    poly(
      x,
      items.map(i => [cx + i.x * k, cy - i.y * k]),
      null,
      'rgba(240,191,72,.55)',
      2.2 * u,
      false,
    );
    x.setLineDash([]);
  }
  items.forEach((i, n) => {
    const px = cx + i.x * k,
      py = cy - i.y * k;
    x.beginPath();
    contour(x, s.outline, px, py, k);
    s.holes.forEach(q => contour(x, q, px, py, k));
    x.fillStyle = n < done ? '#3f9a72' : n === done && done > 0 ? '#e9b32c' : '#d9e0d2';
    x.fill('evenodd');
    x.strokeStyle = '#1b2f2a';
    x.lineWidth = 1.6 * u;
    x.stroke();
  });
  const by = h - 74 * u,
    bw = w - 48 * u,
    q = items.length ? Math.min(1, done / items.length) : 0;
  rect(x, 24 * u, by, bw, 14 * u, '#24423a', 7 * u);
  if (q > 0) rect(x, 24 * u, by, Math.max(14 * u, bw * q), 14 * u, '#3f9a72', 7 * u);
  text(x, done > 0 ? `Готово ${Math.min(done, items.length)} из ${items.length}` : 'Лист 2600 × 1400 мм', 24 * u, h - 20 * u, {
    size: 32 * u,
    color: CAD.soft,
  });
  text(x, done > 0 && done >= items.length ? 'лист закрыт' : 'порядок реза по пунктиру', w - 24 * u, h - 20 * u, {
    size: 32 * u,
    color: CAD.soft,
    align: 'right',
  });
}
export const paperDrawing = (x: G, w: number, h: number, s: Shape, title: string) => {
  drawing(x, w, h, s, title, PAPER);
  rect(x, 6, 6, w - 12, h - 12, null, 0, INK.dark, 4);
};
/** Доска: план смены маркером. */
export function planBoard(x: G, w: number, h: number, rows: { who: string; what: string; done: boolean }[], note: string) {
  const u = w / 1024;
  rect(x, 0, 0, w, h, '#f7f6ef');
  // следы стёртого маркера
  x.save();
  x.globalAlpha = 0.05;
  for (let i = 0; i < 7; i++)
    poly(
      x,
      [
        [60 + i * 120, 180 + (i % 3) * 150],
        [330 + i * 95, 240 + (i % 3) * 140],
      ],
      null,
      INK.blue,
      54,
      false,
    );
  x.restore();
  text(x, 'ПЛАН СМЕНЫ', 40 * u, 88 * u, { size: 84 * u, color: INK.vermil, weight: 800 });
  poly(
    x,
    [
      [40 * u, 108 * u],
      [430 * u, 103 * u],
    ],
    null,
    INK.vermil,
    6 * u,
    false,
  );
  const list = rows.slice(0, 6),
    y0 = 172 * u,
    st = 66 * u;
  list.forEach((r, i) => {
    const y = y0 + i * st;
    rect(x, 44 * u, y - 32 * u, 38 * u, 38 * u, null, 4 * u, INK.deep, 5 * u);
    if (r.done)
      poly(
        x,
        [
          [50 * u, y - 14 * u],
          [62 * u, y],
          [88 * u, y - 42 * u],
        ],
        null,
        '#2f8a5a',
        9 * u,
        false,
      );
    text(x, r.who, 104 * u, y, { size: 39 * u, color: INK.deep, weight: 800, max: 440 * u });
    text(x, r.what, 556 * u, y, { size: 37 * u, color: INK.blue, max: 268 * u });
  });
  // стикеры и кот
  rect(x, 838 * u, 30 * u, 158 * u, 150 * u, '#f0cf55');
  text(x, 'сначала', 917 * u, 88 * u, { size: 44 * u, color: INK.dark, align: 'center', max: 140 * u });
  text(x, 'чиллер!', 917 * u, 140 * u, { size: 50 * u, color: INK.vermil, weight: 800, align: 'center', max: 140 * u });
  catFace(x, 917 * u, 330 * u, 56 * u, '#ffffff', INK.deep, '#ffffff');
  disc(x, 917 * u, 330 * u, 78 * u, null, INK.deep, 5 * u);
  text(x, 'Шайба', 917 * u, 456 * u, { size: 40 * u, color: INK.deep, align: 'center', max: 150 * u });
  text(x, 'не кормить', 917 * u, 498 * u, { size: 34 * u, color: INK.vermil, align: 'center', max: 150 * u });
  text(x, note, 44 * u, h - 34 * u, { size: 44 * u, color: '#2f8a5a', weight: 700, max: w - 88 * u });
}
