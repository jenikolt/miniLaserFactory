import type { Game, StepView } from '../flow';
import { bill } from '../economy';
import { plan } from '../geo';
import { camReport, stars } from '../sim';
import { card } from '../cards';
import { STEP_TEXT } from '../texts';
import { btn, el, fmt } from '../../ui/dom';
import { starRow, table, text } from '../../ui/kit';
/** Отгрузка: ящик, рольганг, грузовик, калькуляция. */
export function shipStep(g: Game): StepView {
  const { ctx, ui, run, order, save } = g,
    { finish, operator } = ctx.entities,
    shape = g.shape;
  void g.go('ship');
  finish.show(null);
  ui.panel({
    title: 'Упакуйте заказ',
    step: g.index('ship'),
    body: [text(STEP_TEXT.ship.lead), text(`${order.who}: ${order.n} шт., ${g.matName.toLowerCase()}.`, 'dim')],
    foot: [
      btn(
        'Упаковать и отправить',
        () =>
          void g
            .busy(async () => {
              void operator.go('ship');
              await finish.pack();
              ctx.audio.play('tape');
              await finish.ship();
            })
            .then(ok => ok && settle()),
      ),
    ],
  });
  const settle = () => {
    const score = Math.max(0, run.trial!.score - run.loss),
      // кромка хуже, чем просили, стоит звезды
      n = Math.max(0, stars(score) - (score < order.edge ? 1 : 0)),
      items = g.items,
      report = camReport(shape, items, run.cam, order.mat, order.t, plan(shape, items).cutLen),
      { lines, total } = bill(order, run.cam, report, run.set, { ...run.trial!, score }, run.extra);
    save.cash = Math.max(0, save.cash + total);
    save.done++;
    if (order.id !== 'own') save.stars[order.id] = Math.max(save.stars[order.id] ?? 0, n);
    save.trophies = [{ part: order.part, mat: order.mat, ...(order.part === 'sketch' ? { shape } : {}) }, ...save.trophies].slice(0, 6);
    save.run = null;
    g.plan();
    g.persist();
    finish.trophies(save.trophies.map(t => ({ shape: t.shape ?? g.part(t.part), mat: t.mat })));
    ctx.audio.play('cash');
    if (n === 3) ctx.audio.play('win');
    ctx.events.emit('shop', { what: 'done' });
    g.ticket();
    const open = order.cards.map(card).filter(c => !!c);
    ui.panel({
      title: 'Заказ сдан',
      step: g.index('ship'),
      body: [
        el('div', 'sum', starRow(n), el('b', '', `${total < 0 ? '−' : '+'}${fmt(Math.abs(total))} ₽`)),
        table([
          ...lines.map(
            l =>
              [l.note ? `${l.name}, ${l.note}` : l.name, `${l.sum < 0 ? '−' : ''}${fmt(Math.abs(l.sum))} ₽`, l.sum < 0 ? 'minus' : ''] as [
                string,
                string,
                string,
              ],
          ),
          ['Прибыль', `${total < 0 ? '−' : ''}${fmt(Math.abs(total))} ₽`, 'total'],
        ]),
        run.loss > 0 && text(`Снято баллов за решения по ходу смены: ${run.loss}.`, 'dim'),
        open.length > 0 && text('Почитать по теме', 'lab'),
        ...open.map(c => btn(c!.title, () => ui.card(c!.id), 'cardrow')),
      ],
      foot: [btn('Следующий заказ', () => g.open('order'))],
    });
  };
  return {};
}
