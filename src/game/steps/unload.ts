import type { Game, StepView } from '../flow';
import { STEP_TEXT } from '../texts';
import { btn, fmt } from '../../ui/dom';
import { metal } from '../geo';
import { MATERIALS } from '../data';
import { SHEET } from '../../core/layout';
import { text } from '../../ui/kit';
/** Разборка: стол выезжает, детали выбивают касанием, каркас уезжает в лом. */
export function unloadStep(g: Game): StepView {
  const { ctx, ui, order } = g,
    { sheet, machine, operator } = ctx.entities;
  let flying = 0;
  const count = text('', 'big'),
    all = btn('Выбить все', () => void everything()),
    draw = () => {
      count.textContent = `Осталось ${sheet.left()} из ${order.n}`;
      all.disabled = !sheet.left();
    };
  const take = async (i: number) => {
    flying++;
    ctx.audio.play('knock');
    operator.act('work', 0.5);
    const p = sheet.take(i);
    draw();
    await p;
    flying--;
    if (!sheet.left() && !flying) scrap();
  };
  const everything = async () => {
    all.disabled = true;
    const t = g.turn;
    for (let i = 0; i < order.n && t === g.turn; i++) {
      const p = take(i);
      await Promise.race([p, new Promise(r => setTimeout(r, ctx.qa ? 0 : 160))]);
    }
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
      ctx.audio.play('tableMove');
      await machine.table('out');
      ctx.audio.play('tableStop');
      await operator.go('loading');
    })
    .then(ok => ok && (sheet.left() ? ready() : scrap()));
  return {};
}
