// Рисование на холсте: текст с подгонкой по ширине, абзацы, простые фигуры. Координаты — миллиметры макета, таблички кладёт Kit.sign.
import type { Kit } from '../../world/kit';
import type { V3 } from '../../core/types';
export type G = CanvasRenderingContext2D;
export type Draw = (x: G, w: number, h: number) => void;
export const FONT = '"Sofia Sans Condensed", "Arial Narrow", sans-serif';
/** Краски печати: те же, что у цеха. */
export const INK = {
  ivory: '#f3ecda',
  paper: '#eee5cd',
  vermil: '#cf4127',
  deep: '#24423a',
  green: '#5f8270',
  mint: '#a9c4b2',
  yellow: '#e9b32c',
  dark: '#262b2b',
  blue: '#3b6a92',
  grey: '#8d958c',
  brown: '#7a5233',
};
/** Рисунок, размеченный в миллиметрах w×h, на холсте любого размера. */
export const inMM =
  (w: number, h: number, draw: Draw): Draw =>
  (x, cw, ch) => {
    x.scale(cw / w, ch / h);
    x.lineJoin = x.lineCap = 'round';
    x.textBaseline = 'alphabetic';
    draw(x, w, h);
  };
export interface Print {
  w: number;
  h: number;
  /** Точек на метр. */
  ppm: number;
  draw: Draw;
}
/** Напечатанный лист на место; m — масштаб. */
export function print(k: Kit, a: Print, p: V3, rot?: V3, m = 1) {
  return k.sign((a.w / 1000) * m, (a.h / 1000) * m, inMM(a.w, a.h, a.draw), p, rot, { ppm: a.ppm / m });
}

/* ---------- рисование ---------- */
export interface TextOpt {
  size: number;
  color?: string;
  weight?: 600 | 700 | 800;
  align?: 'left' | 'center' | 'right';
  /** Предельная ширина: длинная строка уменьшится, а не обрежется. */
  max?: number;
  space?: number;
}
export function text(x: G, s: string, px: number, py: number, o: TextOpt) {
  let z = o.size;
  const set = () => {
    x.font = `${o.weight ?? 700} ${z}px ${FONT}`;
    x.letterSpacing = `${(o.space ?? 0) * z}px`;
  };
  set();
  if (o.max) {
    const w = x.measureText(s).width;
    if (w > o.max) {
      z *= o.max / w;
      set();
    }
  }
  x.fillStyle = o.color ?? INK.dark;
  x.textAlign = o.align ?? 'left';
  x.fillText(s, px, py);
  x.letterSpacing = '0px';
  return z;
}
/** Абзац с переносом по словам; возвращает y следующей строки. */
export function para(x: G, s: string, px: number, py: number, w: number, o: TextOpt, lead = 1.12) {
  x.font = `${o.weight ?? 700} ${o.size}px ${FONT}`;
  const lines: string[] = [];
  let line = '';
  for (const word of s.split(' ')) {
    const t = line ? line + ' ' + word : word;
    if (x.measureText(t).width > w && line) {
      lines.push(line);
      line = word;
    } else line = t;
  }
  lines.push(line);
  for (const l of lines) {
    text(x, l, px, py, { ...o, max: w });
    py += o.size * lead;
  }
  return py;
}
export function rect(x: G, a: number, b: number, w: number, h: number, fill: string | null, r = 0, stroke?: string, lw = 6) {
  x.beginPath();
  r ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h);
  if (fill) {
    x.fillStyle = fill;
    x.fill();
  }
  if (stroke) {
    x.strokeStyle = stroke;
    x.lineWidth = lw;
    x.stroke();
  }
}
export function disc(x: G, a: number, b: number, r: number, fill: string | null, stroke?: string, lw = 6) {
  x.beginPath();
  x.arc(a, b, r, 0, 7);
  if (fill) {
    x.fillStyle = fill;
    x.fill();
  }
  if (stroke) {
    x.strokeStyle = stroke;
    x.lineWidth = lw;
    x.stroke();
  }
}
export function poly(x: G, pts: number[][], fill: string | null, stroke?: string, lw = 6, close = true) {
  x.beginPath();
  pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b)));
  if (close) x.closePath();
  if (fill) {
    x.fillStyle = fill;
    x.fill();
  }
  if (stroke) {
    x.strokeStyle = stroke;
    x.lineWidth = lw;
    x.stroke();
  }
}
export function arrow(x: G, x0: number, y0: number, x1: number, y1: number, color: string, lw: number, head = lw * 3) {
  const a = Math.atan2(y1 - y0, x1 - x0),
    c = Math.cos(a),
    s = Math.sin(a);
  poly(
    x,
    [
      [x0, y0],
      [x1 - c * head * 0.8, y1 - s * head * 0.8],
    ],
    null,
    color,
    lw,
    false,
  );
  poly(
    x,
    [
      [x1, y1],
      [x1 - c * head - s * head * 0.5, y1 - s * head + c * head * 0.5],
      [x1 - c * head + s * head * 0.5, y1 - s * head - c * head * 0.5],
    ],
    color,
  );
}
