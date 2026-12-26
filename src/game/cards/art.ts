// Кисти для схем энциклопедии: viewBox 320×180, палитра цеха, без id и внешних файлов, чтобы схемы не мешали друг другу.
export const C = { g: '#2c4a40', r: '#d2452c', y: '#e9b92f', k: '#1f332c', s: '#a9b0b3', w: '#f3eee0', l: '#d3d6d2' } as const;
const FONT = 'Sofia Sans Condensed, sans-serif';
export const svg = (...b: string[]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" font-family="${FONT}" font-size="14" font-weight="600" fill="${C.k}">` +
  `<rect width="320" height="180" rx="10" fill="${C.w}"/>${b.join('')}</svg>`;
/** Надпись. a — s, m, e: по левому краю, по центру, по правому. */
export const T = (x: number, y: number, s: string, a: 's' | 'm' | 'e' = 's', fill: string = C.k, size = 14) =>
  `<text x="${x}" y="${y}" text-anchor="${{ s: 'start', m: 'middle', e: 'end' }[a]}" fill="${fill}"${size === 14 ? '' : ` font-size="${size}"`}>${s}</text>`;
export const R = (x: number, y: number, w: number, h: number, fill: string, rx = 2, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
export const O = (x: number, y: number, r: number, fill: string, more = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
/** Заливка контура. */
export const P = (d: string, fill: string, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
/** Линия без заливки. */
export const L = (d: string, stroke: string = C.k, w = 2, more = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const dash = 'stroke-dasharray="4 4"';
/** Стрелка от точки к точке. */
export function A(x1: number, y1: number, x2: number, y2: number, c: string = C.k, w = 2) {
  const a = Math.atan2(y2 - y1, x2 - x1),
    h = 4 + w * 2,
    p = (d: number, q: number) =>
      `${(x2 - Math.cos(a) * d - Math.sin(a) * q).toFixed(1)} ${(y2 - Math.sin(a) * d + Math.cos(a) * q).toFixed(1)}`;
  return L(`M${x1} ${y1}L${p(h - 1, 0)}`, c, w) + P(`M${x2} ${y2}L${p(h, h * 0.5)}L${p(h, -h * 0.5)}Z`, c);
}
