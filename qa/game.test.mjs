// Логика игры без браузера: геометрия, раскрой, траектория, модель реза, заказы, происшествия, энциклопедия, экскурсия. Около секунды.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const src = fileURLToPath(new URL('../src/', import.meta.url));
const names = ['data', 'sim', 'geo', 'parts', 'orders', 'texts', 'incidents', 'economy', 'cards', 'tour', 'ledger', 'state'];
const out = await build({
  stdin: {
    contents:
      names.map(n => `export * as ${n} from './${n}';`).join('\n') +
      `\nexport * as layout from '../core/layout';\nexport * as quality from '../core/quality';`,
    resolveDir: src + 'game',
  },
  bundle: true,
  write: false,
  format: 'esm',
  logLevel: 'error',
});
const G = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
const { MATERIALS, GASES, LIMITS, THICK, COMP } = G.data;
const { evaluate, ideal, bestNozzle, bestGas, camReport, sizeError, nominalKerf, speedRange, goodSpeed } = G.sim;
const { bbox, nest, plan, sample, selfIntersects, metal, circle, sketchToPart, SHEET } = G.geo;
const { PARTS, getPart } = G.parts;
const { ORDERS } = G.orders;
const { STEPS, STEP_TEXT, START_SEQUENCE, HINTS } = G.texts;
const { incidents, risks } = G.incidents;
const { CARDS } = G.cards;
const { TOUR, CUT_DEMOS } = G.tour;
const { POSES } = G.layout;
const MATS = Object.keys(MATERIALS);
const ids = new Set(CARDS.map(c => c.id));
const head = (m, t, o = {}) => ({ glass: 0, off: [0, 0], ...bestNozzle(m, t), ...o });
const cardsOf = r => r.notes.map(n => n.card);
const near = (a, b, e, why) => assert.ok(Math.abs(a - b) <= e, `${why ?? ''} ${a} ≠ ${b}`);

const inside = (p, [x, y]) => {
  let r = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++)
    if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) r = !r;
  return r;
};

/* ---------- геометрия ---------- */
test('детали: габарит, простые контуры, отверстия внутри и порознь', () => {
  assert.ok(Object.keys(PARTS).length >= 12);
  for (const id of Object.keys(PARTS)) {
    const s = getPart(id),
      b = bbox(s.outline);
    assert.ok(b.w <= 0.5 && b.h <= 0.55, `${id}: ${b.w}×${b.h}`);
    near((b.x0 + b.x1) / 2, 0, 0.04, id);
    near((b.y0 + b.y1) / 2, 0, 0.04, id);
    for (const c of [s.outline, ...s.holes]) {
      assert.ok(!selfIntersects(c), `${id}: контур пересекает себя`);
      c.forEach((q, i) => {
        const n = c[(i + 1) % c.length];
        assert.ok(Math.hypot(q[0] - n[0], q[1] - n[1]) > 1e-6, `${id}: повтор точки ${i}`);
      });
    }
    s.holes.forEach((h, i) => {
      assert.ok(
        h.every(q => inside(s.outline, q)),
        `${id}: отверстие ${i} вылезло`,
      );
      s.holes.forEach((g, j) => i !== j && assert.ok(!h.some(q => inside(g, q)), `${id}: отверстия ${i} и ${j} пересеклись`));
    });
    assert.ok(metal(s) > 0.002, id);
  }
});
test('раскрой: детали на листе, не ближе зазора, порядок не меняет состав', () => {
  for (const id of Object.keys(PARTS))
    for (const gap of [0.005, 0.012, 0.03]) {
      const s = getPart(id),
        b = bbox(s.outline),
        sets = ['row', 'snake', 'spread'].map(o => nest(s, 12, gap, o).items);
      for (const items of sets) {
        for (const it of items) {
          assert.ok(
            it.x + b.x0 >= -SHEET.w / 2 && it.x + b.x1 <= SHEET.w / 2 && it.y + b.y0 >= -SHEET.h / 2 && it.y + b.y1 <= SHEET.h / 2,
            id,
          );
        }
        items.forEach((p, i) =>
          items.slice(i + 1).forEach(q => {
            const dx = Math.abs(p.x - q.x) - b.w,
              dy = Math.abs(p.y - q.y) - b.h;
            assert.ok(Math.max(dx, dy) >= gap - 1e-9, `${id}: зазор`);
          }),
        );
      }
      const key = l =>
        l
          .map(q => q.x.toFixed(4) + q.y.toFixed(4))
          .sort()
          .join();
      // змейка может занять последний неполный столбец с другого края
      assert.equal(key(sets[0]), key(sets[2]), id);
      assert.equal(sets[1].length, sets[0].length, id);
    }
});
test('траектория: подвод → прожиг → рез, отверстия раньше контура, время без разрывов', () => {
  const s = getPart('flange'),
    { items } = nest(s, 4, 0.012, 'spread'),
    p = plan(s, items);
  assert.equal(p.segs.length, 4 * (s.holes.length + 1) * 3);
  p.segs.forEach((g, i) => {
    assert.equal(g.k, ['rapid', 'pierce', 'cut'][i % 3]);
    if (i) near(g.t0, p.segs[i - 1].t1, 1e-9);
  });
  for (let k = 0; k < 4; k++) {
    const holes = p.segs.filter(g => g.part === k && g.k === 'cut').map(g => g.hole);
    assert.equal(holes.at(-1), -1);
    assert.equal(holes.filter(h => h === -1).length, 1);
  }
  near(sample(p, p.total + 5).x, p.segs.at(-1).pts.at(-1)[0], 1e-6);
  near(p.total, p.segs.at(-1).t1, 1e-9);
});
test('эскиз: круг принимается, мелочь и восьмёрка нет', () => {
  assert.ok(sketchToPart(circle(0, 0, 100, 40)).shape);
  assert.ok(sketchToPart([[0, 0]]).error);
  assert.ok(sketchToPart(Array.from({ length: 60 }, (_, i) => [Math.sin((i / 60) * 6.283) * 100, Math.sin((i / 60) * 12.566) * 60])).error);
});

/* ---------- модель реза ---------- */
test('табличный режим: 90+ и внутри пределов', () => {
  for (const m of MATS)
    for (const t of THICK) {
      if (m === 'copper' && t === 10) continue; // шести киловатт на такую медь не хватает
      const s = ideal(m, t),
        r = evaluate(m, t, s, head(m, t));
      assert.ok(r.through && r.score >= 90 && r.stars === 3, `${m} ${t}: ${r.score}`);
      assert.deepEqual(
        r.notes.map(n => n.bad),
        [0],
        `${m} ${t}`,
      );
      for (const [k, v] of [
        ['p', s.p],
        ['v', s.v],
        ['f', s.f],
      ])
        assert.ok(v >= LIMITS[k][0] && v <= LIMITS[k][1], `${m} ${t} ${k}=${v}`);
      assert.ok(s.bar >= GASES[s.g].bar[0] && s.bar <= GASES[s.g].bar[1]);
      const [a, b] = speedRange(m, t);
      assert.ok(s.v > a && s.v < b * 0.95, `${m} ${t}: ползунок ${a}…${b}, нужно ${s.v}`);
    }
});
test('скорости близки к таблицам станков 6 кВт (расхождение до 40 %)', () => {
  // середины диапазонов из открытых таблиц, см. docs/GAME.md
  const table = [
    ['steel', 3, 'o2', 4.75],
    ['steel', 6, 'o2', 3.05],
    ['steel', 10, 'o2', 2.05],
    ['inox', 1, 'n2', 57],
    ['inox', 3, 'n2', 21.5],
    ['inox', 6, 'n2', 7.5],
    ['alu', 1, 'n2', 40],
    ['alu', 3, 'n2', 15],
    ['alu', 6, 'n2', 3.75],
    ['brass', 1, 'n2', 35],
    ['brass', 2, 'n2', 16.5],
    ['brass', 6, 'n2', 3.5],
  ];
  for (const [m, t, g, v] of table) {
    const k = goodSpeed(m, t, 6, g) / v;
    assert.ok(k > 0.6 && k < 1.4, `${m} ${t}: ×${k.toFixed(2)}`);
  }
});
test('у каждой ошибки своя заметка с причиной и карточкой', () => {
  const run = (m, t, set = {}, h = {}) => evaluate(m, t, { ...ideal(m, t), ...set }, head(m, t, h));
  const v = (m, t, k) => ({ v: ideal(m, t).v * k });
  const cases = [
    ['быстро', run('inox', 2, v('inox', 2, 1.22)), 'striations'],
    ['сорвался', run('inox', 2, v('inox', 2, 1.6)), 'speed', false],
    ['медленно', run('steel', 6, v('steel', 6, 0.5)), 'heat-zone'],
    ['лишняя мощность', run('steel', 3, { p: 6, v: ideal('steel', 3, 6).v }), 'power'],
    ['мощности впритык', run('inox', 6, { p: 2, v: ideal('inox', 6, 2).v }), 'power'],
    ['фокус высоко', run('inox', 3, { f: 0.5 }), 'focus'],
    ['фокус низко', run('steel', 6, { f: 0 }), 'focus'],
    ['азота мало', run('inox', 3, { bar: 8 }), 'dross'],
    ['газа нет', run('inox', 3, { bar: 2 }), 'dross', false],
    ['кислорода много', run('steel', 10, { bar: 2 }), 'oxygen'],
    ['азота с избытком', run('inox', 1, { bar: 20 }), 'nitrogen'],
    ['кислород на нержавейке', run('inox', 2, { g: 'o2', bar: 1.6, f: 2 }), 'inox'],
    ['воздух', run('inox', 2, { g: 'air' }), 'air-cut'],
    ['азот на толстой стали', run('steel', 6, { g: 'n2', bar: 16, f: -4, p: 6, v: 5.9 }, { d: 3, kind: 'single' }), 'oxygen'],
    ['грязное стекло', run('inox', 2, {}, { glass: 0.4 }), 'glass'],
    ['увод луча', run('inox', 2, {}, { off: [0.15, 0] }), 'centering'],
    ['луч в сопло', run('inox', 2, {}, { off: [0.75, 0] }), 'centering', false],
    ['сопло узкое', run('steel', 10, {}, { d: 1 }), 'nozzle'],
    ['сопло не того типа', run('steel', 10, {}, { kind: 'single' }), 'nozzle'],
    ['слишком толстая медь', run('copper', 10), 'power', false],
    ['отражение', run('copper', 2, { p: 3, v: ideal('copper', 2, 3).v }), 'reflect'],
  ];
  for (const [name, r, card, through = true] of cases) {
    assert.ok(cardsOf(r).includes(card), `${name}: ${cardsOf(r)}`);
    assert.equal(r.through, through, name);
    assert.ok(r.score < 95 && r.notes[0].bad > 0, `${name}: ${r.score}`);
    if (!through) assert.equal(r.score, 0, name);
    for (const n of r.notes) assert.ok(n.text && n.fix && ids.has(n.card), `${name}: ${n.card}`);
  }
});
test('модель: числа конечны, монотонны и в пределах', () => {
  for (const m of MATS)
    for (const t of THICK)
      for (const g of ['o2', 'n2', 'air'])
        for (const p of [0.5, 3, 6])
          for (const v of [0.5, 5, 60])
            for (const f of [-8, 0, 6])
              for (const bar of [0.4, 8, 20]) {
                const r = evaluate(m, t, { p, v, f, g, bar }, { glass: 0.5, off: [-0.1, 0.05], d: 2, kind: 'double' });
                for (const k of ['score', 'lag', 'heat', 'dross', 'ox', 'skew', 'focus', 'kerf', 'taper'])
                  assert.ok(Number.isFinite(r[k]), k);
                for (const k of ['lag', 'heat', 'dross', 'ox']) assert.ok(r[k] >= 0 && r[k] <= 1, k);
                assert.ok(r.skew >= -1 && r.skew <= 0 && r.score >= 0 && r.score <= 100 && r.kerf > 0.1 && r.kerf < 2);
                assert.ok(r.notes.length > 0);
              }
  const score = k => evaluate('inox', 2, { ...ideal('inox', 2), v: ideal('inox', 2).v * k }).score;
  assert.ok(score(1) >= score(1.15) && score(1.15) > score(1.3) && score(1) > score(0.6) && score(0.6) > score(0.3));
  const dirty = g => evaluate('inox', 3, ideal('inox', 3), head('inox', 3, { glass: g })).score;
  assert.ok(dirty(0) > dirty(0.3) && dirty(0.3) > dirty(0.8));
});
test('поправка на рез и размер', () => {
  const r = evaluate('steel', 10, ideal('steel', 10));
  near(sizeError(r, { comp: r.kerf / 2 }), 0, 1e-9);
  assert.ok(sizeError(r, { comp: 0 }) < -0.3 && sizeError(r, { comp: 0.4 }) > 0.2);
  assert.ok(nominalKerf('steel', 10) / 2 < COMP[1]);
});
test('отчёт раскроя: мелочь просит перемычку, жар — порядок и зазор', () => {
  const rep = (part, m, t, o) => {
    const cam = { gap: 12, joints: 0, order: 'spread', comp: nominalKerf(m, t) / 2, ...o },
      s = getPart(part),
      { items } = nest(s, 8, cam.gap / 1000, cam.order);
    return camReport(s, items, cam, m, t, plan(s, items).cutLen);
  };
  assert.ok(rep('fish', 'inox', 1).tip > 0.7 && rep('fish', 'inox', 1, { joints: 1 }).tip < 0.4);
  assert.ok(cardsOf(rep('fish', 'inox', 1)).includes('joints'));
  assert.ok(cardsOf(rep('bracket', 'steel', 6, { joints: 2 })).includes('joints'));
  assert.ok(cardsOf(rep('flange', 'steel', 10, { gap: 4 })).includes('nesting'));
  assert.ok(cardsOf(rep('flames', 'steel', 3, { order: 'row' })).includes('cut-order'));
  assert.ok(cardsOf(rep('flange', 'steel', 10, { comp: 0 })).includes('kerf'));
  assert.ok(rep('rocket', 'inox', 2, { gap: 6 }).use > rep('rocket', 'inox', 2, { gap: 38 }).use);
  assert.deepEqual(
    rep('bracket', 'steel', 6).notes.map(n => n.bad),
    [0],
  );
});

/* ---------- заказы ---------- */
test('каждый заказ проходим на три звезды без происшествий и с прибылью', () => {
  assert.ok(ORDERS.length >= 10 && ORDERS.length <= 12);
  assert.equal(new Set(ORDERS.map(o => o.id)).size, ORDERS.length);
  assert.ok(ORDERS.filter(o => o.from === 0).length >= 2);
  [...ORDERS].sort((a, b) => a.from - b.from).forEach((o, i) => assert.ok(o.from <= i, `${o.id}: до него открыто только ${i} заказов`));
  for (const o of ORDERS) {
    const s = getPart(o.part),
      cam = { gap: 12, joints: o.part === 'fish' ? 1 : 0, order: 'spread', comp: Math.round(nominalKerf(o.mat, o.t) * 50) / 100 },
      { items } = nest(s, o.n, cam.gap / 1000, cam.order),
      set = ideal(o.mat, o.t),
      h = head(o.mat, o.t),
      r = evaluate(o.mat, o.t, set, h),
      rep = camReport(s, items, cam, o.mat, o.t, plan(s, items).cutLen),
      b = G.economy.bill(o, cam, rep, set, r);
    assert.equal(items.length, o.n, `${o.id}: не помещается`);
    assert.ok(THICK.includes(o.t) && o.letter.length > 80 && o.letter.length < 330, o.id);
    assert.ok(r.stars === 3 && r.score >= o.edge, o.id);
    assert.ok(Math.abs(sizeError(r, cam)) <= o.tol, `${o.id}: размер`);
    assert.deepEqual(incidents(o, cam, set, h, r, 1), [], o.id);
    assert.ok(b.total > 0 && b.total < o.pay * 0.6, `${o.id}: итог ${b.total}`);
    assert.equal(
      b.lines.reduce((q, l) => q + l.sum, 0),
      b.total,
    );
    assert.ok(
      rep.notes.every(n => n.bad === 0),
      `${o.id}: ${rep.notes.map(n => n.text)}`,
    );
    for (const c of o.cards) assert.ok(ids.has(c), `${o.id}: карточка ${c}`);
    // плохая кромка дешевле, потери видны в итоге
    assert.ok(G.economy.bill(o, cam, rep, set, { ...r, score: 20 }).total < b.total);
    assert.equal(G.economy.bill(o, cam, rep, set, r, [{ name: 'Стекло', sum: -900 }]).total, b.total - 900);
  }
});
test('происшествия: следствие решения, не больше двух, один верный ответ из трёх', () => {
  const o = ORDERS.find(q => q.id === 'fish'),
    copper = ORDERS.find(q => q.id === 'bus'),
    good = { gap: 12, joints: 1, order: 'spread', comp: 0.07 },
    go = (ord, cam, set, h) => {
      const S = { ...ideal(ord.mat, ord.t), ...set },
        H = head(ord.mat, ord.t, h);
      return incidents(ord, { ...good, ...cam }, S, H, evaluate(ord.mat, ord.t, S, H), 3);
    },
    seen = {
      tip: go(o, { joints: 0 }),
      heat: go(o, { gap: 2, order: 'row' }),
      glass: go(o, {}, {}, { glass: 0.4 }),
      gas: go(o, {}, { bar: 20 }),
      lost: go(o, {}, { v: ideal('inox', 1).v * 1.28 }),
      reflect: go(copper, {}, { p: 3, v: ideal('copper', 3, 3).v }),
      chiller: go(o, {}, { p: 6, v: ideal('inox', 1, 6).v }),
    };
  for (const [id, list] of Object.entries(seen))
    assert.ok(
      list.some(i => i.id === id),
      `${id}: ${list.map(i => i.id)}`,
    );
  const all = go(o, { joints: 0, gap: 2, order: 'row' }, { bar: 20, p: 6, v: 70 }, { glass: 0.9 });
  assert.equal(all.length, 2);
  for (const i of [...Object.values(seen).flat(), ...all]) {
    assert.ok(i.at > 0 && i.at < 1 && ids.has(i.card));
    assert.equal(i.choices.length, 3);
    assert.equal(i.choices.filter(c => c.good).length, 1);
    for (const c of i.choices) assert.ok(c.text && c.reply && (c.good ? !c.score : c.score > 0), i.id);
  }
  const k = risks(o, good, ideal(o.mat, o.t), head(o.mat, o.t), evaluate(o.mat, o.t, ideal(o.mat, o.t)));
  assert.ok(Object.values(k).every(v => v >= 0 && v <= 0.5));
});

/* ---------- учёт: журнал листа, отказ, скидки ---------- */
const L = G.ledger;
/** Сохранение с заказом, готовым к резу. */
const ready = (id, o = {}) => {
  const order = ORDERS.find(q => q.id === id),
    run = { ...G.state.newRun({ ...order }), step: 'cut', set: ideal(order.mat, order.t), ...o.run },
    h = head(order.mat, order.t, o.head);
  run.cam = { gap: 12, joints: 0, order: 'spread', comp: nominalKerf(order.mat, order.t) / 2, ...o.cam };
  run.trial = evaluate(order.mat, order.t, run.set, h);
  return { cash: 50000, done: 0, stars: {}, trophies: [], recipes: {}, on: [], head: h, run, sketch: null, tour: false, ...o.save };
};
/** Перезагрузка страницы: запись проходит через JSON и загрузку. */
const reload = s => G.state.loadSave({ save: { get: () => JSON.parse(JSON.stringify(s)) } });
const report = r => {
  const s = getPart(r.order.part),
    { items } = nest(s, r.order.n, r.cam.gap / 1000, r.cam.order);
  return camReport(s, items, r.cam, r.order.mat, r.order.t, plan(s, items).cutLen);
};
const lose = r => [r.loss, L.spent(r)];
test('происшествие: последствия одни при любом числе перезагрузок', () => {
  let s = ready('fish');
  L.beginJob(s);
  s = reload(s);
  assert.deepEqual(
    L.pending(s.run.job).map(i => i.id),
    ['tip'],
    'до ответа вопрос остаётся',
  );
  assert.equal(L.resumeAt(s.run.job), 0);
  assert.ok(!L.answer(s, 'tip', 'нет такого'));
  assert.ok(L.answer(s, 'tip', 'go'));
  assert.deepEqual(lose(s.run), [14, 1400]);
  for (let i = 0; i < 3; i++) {
    s = reload(s);
    L.beginJob(s);
    assert.deepEqual(L.pending(s.run.job), []);
    assert.ok(!L.answer(s, 'tip', 'go') && !L.answer(s, 'tip', 'estop'));
  }
  assert.deepEqual(lose(s.run), [14, 1400]);
  assert.ok(L.resumeAt(s.run.job) > 0.4, 'продолжаем с места остановки');
});
test('две остановки: замена стекла не меняет набор, порядок сохраняется', () => {
  let s = ready('fish', { head: { glass: 0.5 } });
  const list = L.beginJob(s).stops.map(q => q.id);
  assert.deepEqual([...list].sort(), ['glass', 'tip']);
  const [a, b] = list;
  L.answer(s, a, L.pending(s.run.job)[0].choices.find(c => c.good).key);
  s = reload(s);
  L.beginJob(s);
  assert.deepEqual(
    L.pending(s.run.job).map(i => i.id),
    [b],
  );
  L.answer(s, b, L.pending(s.run.job)[0].choices.find(c => c.good).key);
  assert.equal(s.head.glass, 0);
  assert.deepEqual(lose(s.run), [0, 900]);
});
test('новый лист после брака: свой журнал, прежние расходы на месте', () => {
  const s = ready('fish');
  L.beginJob(s);
  L.answer(s, 'tip', 'go');
  s.run.misfit = 0.4;
  s.run.accepted = true;
  L.scrapSheet(s.run, 5000);
  assert.ok(s.run.job === null && s.run.misfit === null && !s.run.accepted);
  assert.deepEqual(
    L.beginJob(s).stops.map(q => q.choice),
    [undefined],
  );
  assert.deepEqual(lose(s.run), [14, 6400]);
});
test('прежнее сохранение без журнала: деньги и баллы не тронуты', () => {
  const s = ready('fish', { run: { loss: 14, extra: [{ name: 'Деталь встала на ребро', sum: -1400 }] } });
  delete s.run.job;
  delete s.run.misfit;
  const r = reload(s);
  assert.ok(r.run.job === null && r.run.misfit === null && r.cash === 50000);
  assert.deepEqual(lose(r.run), [14, 1400]);
  assert.equal(reload({ ...s, run: null }).run, null);
});
test('отказ: потраченное списывается один раз, касса не уходит в минус', () => {
  const s = ready('fish');
  L.charge(s.run, 'Защитное стекло', 900);
  L.cancelOrder(s);
  L.cancelOrder(s);
  assert.deepEqual([s.cash, s.run, s.done, s.stars], [49100, null, 0, {}]);
  assert.equal(reload(s).cash, 49100);
  const poor = ready('fish', { save: { cash: 500 } });
  L.charge(poor.run, 'Обрезки на пробы', 150);
  L.charge(poor.run, 'Обрезки на пробы', 150);
  L.charge(poor.run, 'Лист в брак', 3000);
  assert.equal(poor.run.extra.length, 2);
  L.cancelOrder(poor);
  assert.equal(poor.cash, 0);
  const free = ready('fish');
  L.cancelOrder(free);
  assert.equal(free.cash, 50000);
});
test('скидка за размер и за кромку считаются порознь', () => {
  const s = ready('snow'),
    r = s.run,
    pay = i => i.lines.filter(l => /Оплата|Скидка/.test(l.name)).reduce((q, l) => q + l.sum, 0),
    make = o => L.invoice({ ...r, ...o }, report(r)),
    bad = { ...r.trial, score: 20 },
    clean = make({}),
    size = make({ misfit: sizeError(r.trial, { comp: 0.4 }) }),
    edge = make({ trial: bad }),
    both = make({ trial: bad, misfit: 0.6 });
  assert.equal(pay(clean), r.order.pay);
  assert.ok(pay(size) < r.order.pay && size.score === clean.score - G.economy.SIZE_LOSS);
  assert.equal(size.lines[0].sum, r.order.pay, 'за размер кромку не штрафуют');
  assert.ok(pay(both) < pay(edge) && pay(both) < pay(size));
  for (const i of [clean, size, edge, both])
    assert.equal(
      i.lines.reduce((q, l) => q + l.sum, 0),
      i.total,
    );
  for (const o of ORDERS) {
    const q = ready(o.id).run;
    assert.ok(pay(L.invoice({ ...q, misfit: -0.2 }, report(q))) < o.pay, o.id);
  }
});
test('уровень качества: только 0, 1 и 2', () => {
  const { parseQuality: p, chooseLevel: c } = G.quality;
  assert.deepEqual(['0', '1', '2'].map(p), [0, 1, 2]);
  for (const v of ['abc', '1.5', '-1', '3', '', ' 1', 'NaN', null, undefined]) assert.equal(p(v), null, String(v));
  assert.equal(c('0', '2', false), 0);
  assert.equal(c('abc', '1', false), 1);
  assert.equal(c(null, '7', true), 1);
  assert.equal(c('', null, false), 2);
});

/* ---------- тексты ---------- */
const WANT =
  'beam-birth diodes fiber delivery wavelength m2 cut-zone focus speed power kerf striations dross heat-zone oxygen nitrogen air-cut pierce reflect head nozzle glass centering height gantry table cnc chiller source filter compressor drawing nesting joints lead-in cut-order rack crane skeleton deburr qc tolerance cost shift laser-class glasses fume gas-safety fire steel inox alu brass copper';
test('энциклопедия: все карточки контракта, цифры, схемы', () => {
  assert.equal(ids.size, CARDS.length, 'повтор id');
  for (const id of WANT.split(' ')) assert.ok(ids.has(id), `нет карточки ${id}`);
  assert.ok(CARDS.filter(c => c.svg).length >= 18);
  for (const c of CARDS) {
    assert.ok(c.text.length >= 2 && c.text.length <= 4 && c.facts?.length >= 2, c.id);
    assert.ok(
      c.text.every(t => t.length <= 330),
      `${c.id}: длинный абзац`,
    );
    if (!c.svg) continue;
    assert.match(c.svg, /^<svg [^>]*viewBox="0 0 320 180"/, c.id);
    assert.ok(!/NaN|undefined|url\(|href|\bid=/.test(c.svg), c.id);
    for (const [, s] of c.svg.matchAll(/font-size="(\d+)"/g)) assert.ok(+s >= 12, `${c.id}: шрифт ${s}`);
    assert.equal((c.svg.match(/<text/g) ?? []).length, (c.svg.match(/<\/text>/g) ?? []).length, c.id);
  }
});
test('в коде нет ссылок на несуществующие карточки', () => {
  const files = readdirSync(src, { recursive: true })
    .map(f => String(f).replaceAll('\\', '/'))
    .filter(f => f.endsWith('.ts') && !f.startsWith('game/cards'));
  const bad = [];
  for (const f of files)
    for (const [, id] of readFileSync(src + f, 'utf8').matchAll(/\bcard(?::|\()\s*'([a-z0-9-]+)'/g))
      if (!ids.has(id)) bad.push(`${f}: ${id}`);
  assert.deepEqual(bad, []);
});
test('шаги, подсказки, запуск', () => {
  for (const s of STEPS) {
    assert.ok(STEP_TEXT[s.id].lead && STEP_TEXT[s.id].tips.length >= 3, s.id);
    assert.ok(HINTS[s.id].length >= 3 && HINTS[s.id].length <= 5, s.id);
    for (const h of HINTS[s.id]) assert.ok(h.length <= 90, h);
  }
  assert.deepEqual(
    START_SEQUENCE.map(s => s.id),
    ['breaker', 'chiller', 'filter', 'source', 'gas'],
  );
  for (const s of START_SEQUENCE) assert.ok(s.name && s.why && s.wrong);
});
test('экскурсия: позы, узлы, примеры, карточки', () => {
  assert.ok(TOUR.length >= 9 && TOUR.length <= 12);
  for (const s of TOUR) {
    assert.ok(POSES[s.pose], s.pose);
    assert.ok(!s.card || ids.has(s.card), s.card);
    assert.ok(s.frames.length >= 1 && s.frames.length <= 4, s.title);
    const parts = { xSource: 4, xHead: 5, xMotion: 3 }[s.pose];
    for (const f of s.frames) {
      assert.ok(f.text.length <= 170, `${f.text.length}: ${f.text}`);
      if (parts !== undefined) assert.ok(f.part >= 0 && f.part <= parts && f.k >= 0 && f.k <= 1, s.title);
      if (s.pose === 'xCut') assert.ok(CUT_DEMOS[f.demo], s.title);
    }
  }
  const r = CUT_DEMOS.map(d => evaluate(d.mat, d.t, d.set));
  assert.ok(r[0].score >= 90 && r[1].lag > 0.4 && r[2].dross > 0.5 && r[3].score >= 90);
  assert.ok(r.every(q => q.through));
});
test('без канцелярита и рекламных оборотов', () => {
  const all = JSON.stringify([CARDS, ORDERS, STEP_TEXT, HINTS, START_SEQUENCE, TOUR]);
  assert.ok(!/не просто .{1,40}, а |осуществля|данн(ый|ая|ое) (станок|метод|процесс)|является|уникальн|инновацион/i.test(all));
  assert.equal(bestGas('steel', 6), 'o2');
});
