import type { Game, StepView } from '../flow';
import { nest, plan } from '../geo';
import { camReport, nominalKerf } from '../sim';
import { COMP } from '../data';
import { STEP_TEXT } from '../words';
import { el, fmt } from '../../ui/dom';
import { nestView } from '../../ui/draw';
import { notes, seg, slider, table, text } from '../../ui/kit';
/** Раскрой: зазор, перемычки, порядок; отчёт меняется сразу. */
export function camStep(g: Game): StepView {
  const { ui, run } = g,
    { cam, order } = run,
    out = el('div');
  void g.go('office');
  const max = nest(g.shape, 999, cam.gap / 1000).capacity;
  if (max < order.n) order.n = max;
  const draw = () => {
    const items = g.items,
      p = plan(g.shape, items),
      r = camReport(g.shape, items, cam, order.mat, order.t, p.cutLen);
    out.replaceChildren(
      nestView(g.shape, items, true).el,
      table([
        ['В дело пойдёт', `${fmt(r.use * 100)} % занятого металла`],
        ['Длина реза', `${fmt(r.cutLen, 1)} м, прожигов ${r.pierces}`],
        ['Работа станка', `${Math.floor(r.time / 60)} мин ${Math.round(r.time % 60)} с`],
      ]),
      notes(r.notes, id => ui.card(id)),
    );
    if (items.length < order.n) out.append(text(`На лист помещается только ${items.length}. Уменьшите зазор.`, 'msg'));
    g.screens.drawNest?.(g.shape, items, 0);
    ok.disabled = items.length < order.n;
  };
  const ok = g.next(g.save.on.length < 5 ? 'start' : 'head', 'Программа готова');
  ok.addEventListener('click', () => g.ctx.audio.play('key'));
  ui.panel({
    title: 'Раскрой листа',
    step: g.index('cam'),
    body: [
      text(STEP_TEXT.cam.lead, 'dim'),
      out,
      slider({
        name: 'Зазор между деталями',
        unit: 'мм',
        min: 2,
        max: 40,
        step: 1,
        value: cam.gap,
        on: v => {
          cam.gap = v;
          draw();
        },
        done: () => g.persist(),
      }).el,
      slider({
        name: 'Поправка на ширину реза',
        unit: 'мм',
        min: COMP[0],
        max: COMP[1],
        step: COMP[2],
        value: cam.comp,
        show: v => fmt(v, 2),
        on: v => {
          cam.comp = v;
          draw();
        },
        done: () => g.persist(),
      }).el,
      text(
        `Луч выжигает щель около ${fmt(nominalKerf(order.mat, order.t), 2)} мм, поэтому ведут его снаружи линии на половину. Точную ширину покажет проба.`,
        'dim',
      ),
      text('Перемычки на деталь', 'lab'),
      seg(
        'Перемычки',
        [
          [0, 'Нет'],
          [1, 'Одна'],
          [2, 'Две'],
        ],
        cam.joints,
        v => {
          cam.joints = v as 0 | 1 | 2;
          g.ctx.audio.play('tick');
          draw();
        },
      ).el,
      text('Порядок реза', 'lab'),
      seg(
        'Порядок',
        [
          ['row', 'Подряд'],
          ['snake', 'Змейкой'],
          ['spread', 'Вразброс'],
        ],
        cam.order,
        v => {
          cam.order = v as typeof cam.order;
          g.ctx.audio.play('tick');
          draw();
        },
      ).el,
    ],
    foot: [ok],
  });
  draw();
  return {};
}
