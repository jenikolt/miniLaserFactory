// Рисунки панели: деталь, чертёж с размерами, раскрой, кромка под микроскопом, поле эскиза, защитное стекло, скотч.
import type { CutResult, Item, Material, Pt, Shape } from '../game/schema';
import { bbox, sketchToPart } from '../game/geo';
import { el, fmt, html } from './dom';
const path = (s: Shape, dx = 0, dy = 0) =>
  [s.outline, ...s.holes]
    .map(c => 'M' + c.map(([x, y]) => `${((x + dx) * 100).toFixed(1)} ${(-(y + dy) * 100).toFixed(1)}`).join('L') + 'Z')
    .join('');
export function partIcon(s: Shape, cls = 'ico') {
  const b = bbox(s.outline),
    p = 0.015,
    e = html(
      'div',
      '',
      `<svg class="${cls}" viewBox="${(b.x0 - p) * 100} ${(-b.y1 - p) * 100} ${(b.w + 2 * p) * 100} ${(b.h + 2 * p) * 100}" aria-hidden="true"><path fill-rule="evenodd" d="${path(s)}"/></svg>`,
    );
  return e.firstElementChild as SVGElement;
}
/** Чертёж: габариты с размерными линиями, мм. */
export function drawing(s: Shape) {
  const b = bbox(s.outline),
    k = 100,
    x0 = b.x0 * k,
    x1 = b.x1 * k,
    y0 = -b.y1 * k,
    y1 = -b.y0 * k,
    e = html(
      'div',
      '',
      `<svg class="draw" viewBox="${x0 - 10} ${y0 - 4} ${b.w * k + 14} ${b.h * k + 13}" role="img" aria-label="Чертёж детали, ${Math.round(b.w * 1000)} на ${Math.round(b.h * 1000)} мм">
<path class="p" fill-rule="evenodd" d="${path(s)}"/><path class="d" d="M${x0} ${y1 + 1}V${y1 + 7}M${x1} ${y1 + 1}V${y1 + 7}M${x0} ${y1 + 5.5}H${x1}M${x0 - 1} ${y0}H${x0 - 7}M${x0 - 1} ${y1}H${x0 - 7}M${x0 - 5.5} ${y0}V${y1}"/>
<text x="${(x0 + x1) / 2}" y="${y1 + 4.5}">${fmt(b.w * 1000)}</text><text transform="translate(${x0 - 6.4} ${(y0 + y1) / 2}) rotate(-90)">${fmt(b.h * 1000)}</text></svg>`,
    );
  return e.firstElementChild as SVGElement;
}
/** Раскрой листа. way — показать порядок реза пунктиром. */
export function nestView(shape: Shape, items: Item[], way = false) {
  const root = html(
    'div',
    '',
    `<svg class="nest" viewBox="-131 -71 262 142" role="img" aria-label="Раскрой листа, деталей: ${items.length}"><rect x="-130" y="-70" width="260" height="140" rx="1"/>${items
      .map(i => `<path data-n fill-rule="evenodd" d="${path(shape, i.x, i.y)}"/>`)
      .join(
        '',
      )}${way ? `<path class="way" d="M${items.map(i => `${(i.x * 100).toFixed(1)} ${(-i.y * 100).toFixed(1)}`).join('L')}"/>` : ''}</svg>`,
  );
  const svg = root.firstElementChild as SVGElement,
    parts = [...svg.querySelectorAll('[data-n]')];
  return { el: svg, done: (n: number) => parts.forEach((p, i) => p.classList.toggle('ok', i < n)) };
}
/** Кромка под микроскопом: наклон штрихов, грат, недорез, нагар и окисление зависят от режима. */
export function edge(T: CutResult, m: Material, W = 520, H = 190) {
  const c = el('canvas') as HTMLCanvasElement,
    x = c.getContext('2d')!,
    r = m.color >> 16,
    g = (m.color >> 8) & 255,
    b = m.color & 255,
    rgb = (k: number) => `rgb(${(r * k) | 0},${(g * k) | 0},${(b * k) | 0})`;
  c.width = W;
  c.height = H;
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', 'Кромка реза под микроскопом');
  let sd = 7;
  const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const y0 = 26,
    y1 = 146,
    h = y1 - y0;
  x.fillStyle = '#16211e';
  x.fillRect(0, 0, W, H);
  const gr = x.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, rgb(1));
  gr.addColorStop(1, rgb(0.66));
  x.fillStyle = gr;
  x.fillRect(0, y0, W, h);
  const cut = T.through ? 1 : 0.55,
    lag = Math.min(1, T.lag * 1.5) * 60,
    rough = 0.12 + Math.min(0.5, T.heat + T.lag * 0.4 + T.dross * 0.2);
  for (let i = -14; i < W / 5 + 4; i++) {
    const px = i * 5 + R() * 3;
    x.strokeStyle = R() > 0.5 ? `rgba(255,255,255,${rough * 0.6})` : `rgba(20,24,24,${rough})`;
    x.lineWidth = 1 + R() * 2;
    x.beginPath();
    x.moveTo(px + lag, y0);
    x.quadraticCurveTo(px + lag * 0.9, y0 + h * cut * 0.6, px, y0 + h * cut);
    x.stroke();
  }
  if (!T.through) {
    x.fillStyle = rgb(0.42);
    x.beginPath();
    x.moveTo(0, y1);
    for (let i = 0; i <= W; i += 8) x.lineTo(i, y0 + h * cut + R() * 14 - 7);
    x.lineTo(W, y1);
    x.fill();
  }
  const wash = (top: string, bottom: string, hh = h) => {
    const q = x.createLinearGradient(0, y0, 0, y0 + hh);
    q.addColorStop(0, top);
    q.addColorStop(1, bottom);
    x.fillStyle = q;
    x.fillRect(0, y0, W, hh);
  };
  if (T.ox > 0.02) {
    x.fillStyle = `rgba(50,34,60,${T.ox * 0.42})`;
    x.fillRect(0, y0, W, h);
    wash(`rgba(190,120,30,${T.ox * 0.7})`, 'rgba(60,70,160,0)', 40);
  }
  if (T.heat > 0.02) {
    wash(`rgba(90,40,14,${Math.min(0.85, T.heat * 1.6)})`, `rgba(40,24,18,${Math.min(0.15, T.heat)})`);
    x.fillStyle = '#16211e';
    for (let i = 0; i < W; i += 26) {
      x.beginPath();
      x.arc(i + R() * 20, y0 - 2, T.heat * 30 * R(), 0, 7);
      x.fill();
    }
  }
  if (T.through && T.dross > 0.12)
    for (let i = 0, n = 4 + T.dross * 34; i < n; i++) {
      const px = R() * W,
        l = 5 + R() * 24 * T.dross;
      x.fillStyle = rgb(0.5);
      x.beginPath();
      x.ellipse(px, y1 + l * 0.4, 4 + R() * 4, l, 0, 0, 7);
      x.fill();
      x.fillStyle = 'rgba(255,255,255,.35)';
      x.fillRect(px - 2, y1 + 2, 2, l * 0.5);
    }
  x.fillStyle = 'rgba(255,255,255,.75)';
  x.fillRect(W - 96, H - 14, 80, 3);
  x.font = '600 17px "Sofia Sans Condensed", sans-serif';
  x.textAlign = 'right';
  x.fillText('1 мм', W - 102, H - 8);
  return c;
}
const at = (c: HTMLCanvasElement, e: PointerEvent): Pt => {
  const r = c.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * c.width, ((e.clientY - r.top) / r.height) * c.height];
};
/** Поле для своего контура. */
export function sketchPad(start: Pt[], on: (r: { raw: Pt[]; shape: Shape | null; msg: string }) => void) {
  const c = el('canvas', 'pad') as HTMLCanvasElement,
    x = c.getContext('2d')!;
  c.width = 560;
  c.height = 360;
  c.setAttribute('aria-label', 'Поле для рисования контура');
  let pts = start,
    down = false,
    ok = start.length > 0;
  const draw = () => {
    x.clearRect(0, 0, 560, 360);
    x.strokeStyle = 'rgba(44,74,64,.16)';
    x.lineWidth = 1;
    x.beginPath();
    for (let i = 40; i < 560; i += 40) {
      x.moveTo(i, 0);
      x.lineTo(i, 360);
      if (i < 360) {
        x.moveTo(0, i);
        x.lineTo(560, i);
      }
    }
    x.stroke();
    if (pts.length < 2) return;
    x.beginPath();
    pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b)));
    if (!down) x.closePath();
    x.strokeStyle = '#d2452c';
    x.lineWidth = 5;
    x.lineJoin = 'round';
    x.stroke();
    if (!down && ok) {
      x.fillStyle = 'rgba(210,69,44,.16)';
      x.fill();
    }
  };
  c.onpointerdown = e => {
    c.setPointerCapture(e.pointerId);
    down = true;
    pts = [at(c, e)];
    draw();
  };
  c.onpointermove = e => {
    if (!down) return;
    const p = at(c, e),
      l = pts[pts.length - 1];
    if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 5) {
      pts.push(p);
      draw();
    }
  };
  c.onpointerup = c.onpointercancel = () => {
    if (!down) return;
    down = false;
    const r = sketchToPart(pts.map(([a, b]) => [a, -b]));
    ok = !!r.shape;
    draw();
    on({ raw: pts, shape: r.shape ?? null, msg: r.error ?? 'Контур принят.' });
  };
  draw();
  return c;
}
/** Защитное стекло: пятна стираются пальцем. on получает оставшуюся долю грязи 0..1. */
export function glassPad(dirt: number, on: (left: number) => void) {
  const c = el('canvas', 'pad dark') as HTMLCanvasElement,
    x = c.getContext('2d')!,
    W = 420,
    H = 250,
    R = 108;
  c.width = W;
  c.height = H;
  c.setAttribute('aria-label', 'Защитное стекло: протрите пятна');
  let sd = 11;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
    // пятен столько, сколько загрязнения: на чистом стекле их нет
    spots = Array.from({ length: dirt > 0.005 ? Math.max(1, Math.round(dirt * 40)) : 0 }, () => {
      const a = rnd() * 6.283,
        r = Math.sqrt(rnd()) * (R - 14),
        hard = rnd() < dirt * 0.25;
      return {
        x: W / 2 + Math.cos(a) * r,
        y: H / 2 + Math.sin(a) * r,
        r: 5 + rnd() * 12,
        k: 1,
        hard,
        // рыхлый нагар или брызги металла
        splash: !hard && rnd() < 0.45,
        bits: Array.from({ length: 6 }, () => [rnd() * 6.283, 0.35 + rnd() * 0.6, 0.6 + rnd() * 1.7]),
      };
    }),
    total = spots.length,
    /** Разводы от салфетки: короткие светлые штрихи по ходу руки. */
    streaks: [Pt, Pt][] = [];
  let down = false,
    last: Pt = [0, 0];
  const dot = (px: number, py: number, r: number, stops: [number, string][]) => {
    const q = x.createRadialGradient(px, py, 0, px, py, r);
    for (const [k, v] of stops) q.addColorStop(k, v);
    x.fillStyle = q;
    x.fillRect(px - r, py - r, r * 2, r * 2);
  };
  const spot = (s: (typeof spots)[number]) => {
    x.globalAlpha = s.k;
    if (s.hard) {
      // въевшийся ожог: чёрная середина и радужное кольцо перегретого покрытия
      const r = s.r * 1.7;
      dot(s.x, s.y, r, [
        [0, 'rgba(18,11,8,.95)'],
        [0.4, 'rgba(44,28,20,.85)'],
        [0.55, 'rgba(176,122,44,.5)'],
        [0.7, 'rgba(150,72,128,.4)'],
        [0.84, 'rgba(70,112,176,.32)'],
        [1, 'rgba(70,112,176,0)'],
      ]);
      return;
    }
    dot(s.x, s.y, s.r, [
      [0, s.splash ? 'rgba(46,36,32,.95)' : 'rgba(58,44,34,.8)'],
      [s.splash ? 0.4 : 0.6, s.splash ? 'rgba(60,46,38,.7)' : 'rgba(70,52,40,.5)'],
      [1, 'rgba(70,52,40,0)'],
    ]);
    if (!s.splash) return;
    x.fillStyle = 'rgba(40,32,30,.9)';
    for (const [a, d, r] of s.bits) {
      x.beginPath();
      x.arc(s.x + Math.cos(a) * s.r * (0.6 + d), s.y + Math.sin(a) * s.r * (0.6 + d), r, 0, 7);
      x.fill();
    }
  };
  const draw = () => {
    x.clearRect(0, 0, W, H);
    const g = x.createRadialGradient(W / 2 - 30, H / 2 - 40, 10, W / 2, H / 2, R);
    g.addColorStop(0, '#dff0f2');
    g.addColorStop(0.7, '#a9c8cf');
    g.addColorStop(1, '#7f9ea6');
    x.fillStyle = '#c27a4a';
    x.beginPath();
    x.arc(W / 2, H / 2, R + 13, 0, 7);
    x.fill();
    x.fillStyle = g;
    x.beginPath();
    x.arc(W / 2, H / 2, R, 0, 7);
    x.fill();
    x.save();
    x.clip();
    x.lineCap = 'round';
    x.lineWidth = 20;
    x.strokeStyle = 'rgba(255,255,255,.07)';
    for (const [a, b] of streaks) {
      x.beginPath();
      x.moveTo(...a);
      x.lineTo(...b);
      x.stroke();
    }
    for (const s of spots) if (s.k > 0) spot(s);
    x.restore();
    x.strokeStyle = 'rgba(255,255,255,.7)';
    x.lineWidth = 5;
    x.beginPath();
    x.arc(W / 2, H / 2, R - 14, 3.5, 4.4);
    x.stroke();
  };
  const wipe = (p: Pt) => {
    const d = Math.min(30, Math.hypot(p[0] - last[0], p[1] - last[1]));
    streaks.push([last, p]);
    if (streaks.length > 60) streaks.shift();
    last = p;
    let hit = false;
    for (const s of spots)
      if (s.k > 0 && Math.hypot(s.x - p[0], s.y - p[1]) < 30 + s.r) {
        s.k = Math.max(s.hard ? 0.55 : 0, s.k - d * (s.hard ? 0.004 : 0.02));
        hit = true;
      }
    draw();
    if (hit) on((spots.reduce((q, s) => q + s.k, 0) / total) * dirt);
  };
  c.onpointerdown = e => {
    c.setPointerCapture(e.pointerId);
    down = true;
    last = at(c, e);
  };
  c.onpointermove = e => {
    if (down) wipe(at(c, e));
  };
  c.onpointerup = c.onpointercancel = () => (down = false);
  draw();
  return c;
}
/** Кусок скотча под соплом: контур сопла и прожжённая точка. off — смещение луча, мм; null — ещё не стреляли. */
export function tapeView(off: Pt | null, d: number) {
  const c = el('canvas', 'pad') as HTMLCanvasElement,
    x = c.getContext('2d')!,
    W = 420,
    H = 210,
    S = 52;
  c.width = W;
  c.height = H;
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', off ? `Точка сдвинута на ${fmt(off[0], 2)} и ${fmt(off[1], 2)} мм` : 'Чистый скотч с отпечатком сопла');
  x.fillStyle = '#d9cfae';
  x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,.25)';
  for (let i = 0; i < W; i += 7) x.fillRect(i, 0, 2, H);
  x.strokeStyle = 'rgba(44,74,64,.55)';
  x.lineWidth = 3;
  x.beginPath();
  x.arc(W / 2, H / 2, (d / 2) * S, 0, 7);
  x.stroke();
  x.lineWidth = 1;
  x.beginPath();
  x.moveTo(W / 2 - 95, H / 2);
  x.lineTo(W / 2 + 95, H / 2);
  x.moveTo(W / 2, H / 2 - 95);
  x.lineTo(W / 2, H / 2 + 95);
  x.stroke();
  if (off) {
    const px = W / 2 + off[0] * S,
      py = H / 2 - off[1] * S,
      g = x.createRadialGradient(px, py, 2, px, py, 17);
    g.addColorStop(0, '#120b06');
    g.addColorStop(0.45, '#3a2210');
    g.addColorStop(1, 'rgba(120,70,20,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(px, py, 17, 0, 7);
    x.fill();
    x.fillStyle = '#fffbe9';
    x.beginPath();
    x.arc(px, py, 3.2, 0, 7);
    x.fill();
  }
  return c;
}
