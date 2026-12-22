import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../src/logic.js';

test('контуры всех деталей простые и помещаются на лист', () => {
  for (const id of Object.keys(L.PARTS)) {
    const p = L.getPart(id);
    assert.equal(L.selfIntersects(p.outline), false, id);
    p.holes.forEach((h, i) => assert.equal(L.selfIntersects(h), false, `${id}#${i}`));
    const b = L.bbox(p.outline);
    assert.ok(b.w < 0.5 && b.h < 0.55, `${id} ${b.w}x${b.h}`);
  }
});

test('отверстия лежат внутри наружного контура', () => {
  const inside = (q, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if ((b > q[1]) !== (e > q[1]) && q[0] < (d - a) * (q[1] - b) / (e - b) + a) c = !c; } return c; };
  for (const id of Object.keys(L.PARTS)) { const p = L.getPart(id); for (const h of p.holes) for (const q of h) assert.ok(inside(q, p.outline), id); }
});

test('раскрой вмещает каждый заказ, детали не пересекаются и не выходят за лист', () => {
  for (const o of L.ORDERS) {
    const p = L.getPart(o.part), b = L.bbox(p.outline), { items } = L.nest(p, o.n);
    assert.equal(items.length, o.n, o.id);
    items.forEach((a, i) => {
      assert.ok(Math.abs(a.x + (b.x0 + b.x1) / 2) + b.w / 2 <= L.SHEET.w / 2 && Math.abs(a.y + (b.y0 + b.y1) / 2) + b.h / 2 <= L.SHEET.h / 2, o.id);
      items.slice(i + 1).forEach((c) => assert.ok(Math.abs(a.x - c.x) >= b.w || Math.abs(a.y - c.y) >= b.h));
    });
  }
});

test('траектория непрерывна, а наружный контур режется последним', () => {
  const p = L.getPart('gear'), pl = L.plan(p, L.nest(p, 4).items);
  let hint = 0, prev = L.sample(pl, 0);
  for (let t = 0; t <= pl.total; t += 0.02) { const s = L.sample(pl, t, hint); hint = s.i; assert.ok(Math.hypot(s.x - prev.x, s.y - prev.y) < 0.08); prev = s; }
  for (let i = 0; i < 4; i++) assert.equal(pl.segs.filter((s) => s.part === i && s.k === 'cut').at(-1).hole, -1);
});

test('режим справочника даёт три звезды, а грубые ошибки видны', () => {
  for (const o of L.ORDERS) for (const p of [2.5, 3, 4]) { const e = L.evaluate(o.mat, o.t, L.ideal(o.mat, o.t, p)); assert.ok(e.score >= 90, `${o.id} P${p} → ${e.score}`); }
  const s = L.ideal('steel', 6);
  assert.equal(L.evaluate('steel', 6, { ...s, v: s.v * 2 }).through, false);
  assert.ok(L.evaluate('steel', 6, { ...s, v: s.v * 0.4 }).score < 75);
  assert.ok(L.evaluate('inox', 1, { ...L.ideal('inox', 1), g: 'o2' }).score < 80);
});

test('эскиз: принимает простой контур, отклоняет восьмёрку', () => {
  assert.ok(L.sketchToPart(L.circle(100, 100, 60, 60)).shape.outline.length > 8);
  const eight = Array.from({ length: 60 }, (_, i) => { const a = i / 60 * Math.PI * 2; return [Math.sin(a) * 100, Math.sin(2 * a) * 60]; });
  assert.ok(L.sketchToPart(eight).error);
  assert.ok(L.sketchToPart([[0, 0]]).error);
});
