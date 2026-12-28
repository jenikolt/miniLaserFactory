import type { Game, StepView } from '../flow';
import { STEP_TEXT } from '../texts';
import { btn, fmt } from '../../ui/dom';
import { metal } from '../geo';
import { MATERIALS } from '../data';
import { SHEET } from '../../core/layout';
import { wait } from '../../core/anim';
import { text } from '../../ui/kit';
/** Разборка: стол выезжает, детали выбивают касанием, каркас уезжает в лом. */
export function unloadStep(g: Game): StepView {
  const { ctx, ui, order } = g,
    { sheet, machine, operator } = ctx.entities,
    turn = g.turn;
  let flying = 0,
    sweeping = false;
  const count = text('', 'big'),
    all = btn('Выбить все', () => void everything()),
    draw = () => {
      count.textContent = `Осталось ${sheet.left()} из ${order.n}`;
      all.disabled = sweeping || !sheet.left();
    };
  const take = async (i: number) => {
    flying++;
    operator.act('work', 0.5);
    const p = sheet.take(i);
    draw();
    await p;
    flying--;
    // деталь долетела, а игрок уже в другом месте: чужую панель не трогаем
    if (turn === g.turn && !sheet.left() && !flying) scrap();
  };
  const everything = async () => {
    if (sweeping) return;
    sweeping = true;
    draw();
    for (let i = 0; i < order.n && turn === g.turn; i++) await Promise.race([take(i), wait(0.16)]);
    sweeping = false;
  };
  let asked = false;
  const scrap = () => {
    if (asked) return;
    asked = true;
    const kg = (SHEET.w * SHEET.h - order.n * metal(g.shape)) * order.t * MATERIALS[order.mat].rho;
    ui.panel({
      title: 'Остался каркас',
      step: g.index('unload'),
      body: [
        text(`Каркас весит около ${fmt(kg)} кг. Металл сортируют и сдают на переплавку: он вернётся новым листом.`),
        btn('Куда уходят обрезки', () => ui.card('skeleton'), 'link'),
      ],
      foot: [
        btn(
          'Каркас в лом',
          () =>
            void g
              .busy(async () => {
                void g.go('loading');
                await operator.go('loading');
                await sheet.scrap();
              })
              .then(ok => {
                if (!ok) return;
                g.run.loaded = false;
                g.open('check');
              }),
        ),
      ],
    });
  };
  const ready = () => {
    ui.panel({
      title: 'Выбейте детали',
      step: g.index('unload'),
      body: [text(STEP_TEXT.unload.lead), count, text('Касайтесь деталей на листе.', 'dim')],
      foot: [all],
    });
    draw();
    ctx.gesture = {
      up(p) {
        if (p.dist > 8 || g.locked) return;
        const i = sheet.pick(p.ray);
        if (i !== null) void take(i);
      },
    };
  };
  ui.panel({
    title: 'Стол выезжает',
    step: g.index('unload'),
    body: [text('Пока детали снимают, на второй стол уже можно класть следующий лист.')],
  });
  void g
    .busy(async () => {
      void g.go('loading');
      await machine.table('out');
      await operator.go('loading');
    })
    .then(ok => ok && (sheet.left() ? ready() : scrap()));
  return {};
}
