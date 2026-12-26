import type { Game, StepView } from '../flow';
import { ORDERS } from '../orders';
import { MATERIALS, THICK } from '../data';
import { bbox } from '../geo';
import { getPart, setSketch } from '../parts';
import type { MatId, Order, Pt, Shape } from '../schema';
import { fairPay } from '../economy';
import { newRun } from '../state';
import { STEP_TEXT } from '../texts';
import { btn, el, fmt, html, plural } from '../../ui/dom';
import { drawing, partIcon, sketchPad } from '../../ui/draw';
import { seg, starRow, table, text } from '../../ui/kit';
/** Заказ: список, письмо с чертежом, свой эскиз. */
export function orderStep(g: Game): StepView {
  const { ctx, ui, save } = g;
  void g.go('office');
  save.run = null;
  g.persist();
  g.ticket();
  ctx.entities.finish.reset();
  ctx.entities.finish.show(null);
  ctx.entities.sheet.clear();
  g.idle();
  const draft: { mat: MatId; t: number; raw: Pt[]; shape: Shape | null; msg: string } = {
    mat: 'steel',
    t: 3,
    raw: [],
    shape: null,
    msg: '',
  };
  const list = () => {
    const open = ORDERS.filter(o => o.from <= save.done),
      soon = ORDERS.filter(o => o.from > save.done).sort((a, b) => a.from - b.from)[0];
    // новые заказы сверху: сданные на три звезды уходят вниз
    open.sort((a, b) => (save.stars[a.id] ?? -1) - (save.stars[b.id] ?? -1) || a.from - b.from);
    const rows = open.map(o => {
        const b = btn('', () => letter(o), 'card');
        b.append(
          partIcon(getPart(o.part)),
          el('span', 't', el('b', '', o.who), el('span', '', o.what), el('small', '', `${MATERIALS[o.mat].name}, ${o.t} мм, ${o.n} шт.`)),
          el('span', 'r', el('b', '', fmt(o.pay) + ' ₽'), save.stars[o.id] !== undefined && starRow(save.stars[o.id])),
        );
        return b;
      }),
      own = btn('', () => sketch(), 'card own');
    own.append(
      html('span', '', '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>'),
      el('span', 't', el('b', '', 'Свой эскиз'), el('span', '', 'Нарисуйте контур, станок его вырежет')),
    );
    const left = soon ? soon.from - save.done : 0;
    ui.panel({
      title: 'Выберите заказ',
      step: g.index('order'),
      body: [
        text(STEP_TEXT.order.lead, 'dim'),
        el('div', 'orders', ...rows, own),
        soon &&
          text(
            `Ещё через ${left} ${plural(left, 'сданный заказ', 'сданных заказа', 'сданных заказов')} придёт заказчик: ${soon.who}.`,
            'dim',
          ),
      ],
    });
  };
  const letter = (o: Order) => {
    ctx.audio.play('paper');
    const s = getPart(o.part),
      b = bbox(s.outline);
    g.screens.drawPart?.(s, o.who);
    ui.panel({
      title: o.what,
      step: g.index('order'),
      body: [
        o.letter ? el('div', 'letter', o.letter, el('b', '', o.who)) : null,
        drawing(s),
        table([
          ['Металл', `${MATERIALS[o.mat].full}, ${o.t} мм`],
          ['Количество', `${o.n} шт.`],
          ['Размер', `${fmt(b.w * 1000)} × ${fmt(b.h * 1000)} мм, допуск ±${fmt(o.tol, 2)}`],
          ['Кромка', o.edge >= 90 ? 'отличная' : o.edge >= 70 ? 'хорошая' : 'рабочая'],
          ['Оплата', fmt(o.pay) + ' ₽'],
        ]),
        MATERIALS[o.mat].fact ? text(MATERIALS[o.mat].fact, 'dim') : null,
      ],
      foot: [btn('К списку', list, 'ghost'), btn('Взять заказ', () => take(o))],
    });
  };
  const take = (o: Order) => {
    ctx.audio.play('stamp');
    save.run = newRun({ ...o });
    g.persist();
    g.open('cam');
  };
  const sketch = () => {
    const msg = text(draft.msg, 'msg'),
      ok = btn('Взять в работу', () => {
        setSketch(draft.shape!);
        save.sketch = draft.shape;
        const { mat, t } = draft;
        take({
          id: 'own',
          who: 'Свой эскиз',
          what: 'Деталь по вашему рисунку',
          letter: '',
          part: 'sketch',
          mat,
          t,
          n: 8,
          pay: fairPay('sketch', mat, t, 8),
          tol: 0.3,
          edge: 40,
          cards: ['drawing'],
          from: 0,
        });
      });
    /** Толстую медь станок не берёт: тепло утекает быстрее, чем приходит. */
    const able = () => !(draft.mat === 'copper' && draft.t >= 10),
      check = () => {
        ok.disabled = !draft.shape || !able();
        msg.textContent = able()
          ? draft.msg
          : 'Медь 10 мм этому станку не по силам: тепло уходит в лист быстрее, чем его приносит луч. Возьмите тоньше.';
      };
    check();
    ui.panel({
      title: 'Свой эскиз',
      step: g.index('order'),
      body: [
        text('Обведите фигуру одной линией, не отрывая палец.', 'dim'),
        sketchPad(draft.raw, r => {
          Object.assign(draft, r);
          check();
          if (r.shape) g.screens.drawPart?.(r.shape, 'Свой эскиз');
          ctx.audio.play(r.shape ? 'pencil' : 'bad');
        }),
        msg,
        seg(
          'Металл',
          Object.entries(MATERIALS).map(([k, m]) => [k as MatId, m.name] as [MatId, string]),
          draft.mat,
          v => {
            draft.mat = v;
            check();
          },
        ).el,
        seg(
          'Толщина',
          THICK.map(t => [t, t + ' мм'] as [number, string]),
          draft.t,
          v => {
            draft.t = v;
            check();
          },
        ).el,
      ],
      foot: [btn('Назад', list, 'ghost'), ok],
    });
  };
  list();
  return {};
}
