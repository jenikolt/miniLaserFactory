import type { Game, StepView } from '../flow';
import { bbox } from '../geo';
import { sizeError } from '../sim';
import { MATERIALS } from '../data';
import { STEP_TEXT } from '../texts';
import { btn, el, fmt } from '../../ui/dom';
import { edge } from '../../ui/draw';
import { payFor, SIZE_LOSS, sizeCut } from '../economy';
import { charge, scrapSheet } from '../ledger';
import { slider, table, text } from '../../ui/kit';
/** Контроль: снять грат, свести губки штангенциркуля, решить судьбу партии. */
export function checkStep(g: Game): StepView {
  const { ctx, ui, run, order } = g,
    { finish, operator } = ctx.entities,
    res = run.trial!,
    nominal = bbox(g.shape.outline).w * 1000,
    size = nominal + sizeError(res, run.cam),
    fits = Math.abs(size - nominal) <= order.tol + 1e-6;
  const rough = () => {
    void g.go('sort');
    ui.panel({
      title: 'Снимите грат',
      step: g.index('check'),
      body: [
        text(
          run.dross > 0.35
            ? 'Снизу висят застывшие капли. О такую кромку легко порезаться.'
            : 'Капель почти нет, но острую кромку всё равно притупляют.',
        ),
        el('div', 'res', edge(res, MATERIALS[order.mat])),
        btn('Откуда берётся грат', () => ui.card('dross'), 'link'),
      ],
      foot: [
        btn(
          'На шлифовку',
          () =>
            void g
              .busy(async () => {
                void g.go('deburr');
                await operator.go('deburr');
                await finish.deburr();
                if (run.dross > 0.35) charge(run, 'Лишняя шлифовка', Math.round(run.dross * 60) * 10);
                run.dross = 0;
                run.accepted = true;
                g.persist();
              })
              .then(ok => ok && measure()),
        ),
      ],
    });
  };
  const measure = () => {
    void g.go('qc');
    void operator.go('qc');
    finish.show({ shape: g.shape, spec: g.spec, result: { ...res, dross: 0 } });
    finish.caliper(0);
    const lead = text(STEP_TEXT.check.lead, 'dim'),
      out = el('div', 'readout', '— мм', el('small', '', `по чертежу ${fmt(nominal, 2)} ±${fmt(order.tol, 2)}`)),
      verdict = el('div'),
      squeeze = slider({
        name: 'Губки штангенциркуля',
        min: 0,
        max: 100,
        step: 1,
        value: 0,
        show: v => (v < 100 ? 'сведите' : 'касание'),
        on: v => {
          const k = v / 100,
            mm = size + (1 - k) * 60;
          finish.caliper(k, mm);
          out.firstChild!.textContent = fmt(mm, 2) + ' мм';
          if (k < 1) return;
          ctx.audio.play('caliper');
          out.classList.add(fits ? 'good' : 'bad');
          decide();
        },
      });
    const off = sizeCut(payFor(order, Math.max(0, res.score - run.loss))),
      sheet = Math.round((2.6 * 1.4 * order.t * MATERIALS[order.mat].rho * MATERIALS[order.mat].price) / 10) * 10;
    const decide = () => {
      lead.remove();
      ctx.audio.play(fits ? 'good' : 'bad');
      const e = size - nominal;
      verdict.replaceChildren(
        text(
          fits
            ? 'В допуске. Партию можно отдавать.'
            : `Деталь ${e > 0 ? 'больше' : 'меньше'} на ${fmt(Math.abs(e), 2)} мм. Поправка на ширину щели была ${fmt(run.cam.comp, 2)}, а нужна ${fmt(res.kerf / 2, 2)}.`,
        ),
        fits ? '' : text(`Заказчик возьмёт и так, но снимет ${SIZE_LOSS} баллов. На новом листе поправка уже будет верной.`),
        table([
          ['Конусность кромки', fmt(res.taper, 2) + ' мм'],
          ['Ширина щели', fmt(res.kerf, 2) + ' мм'],
        ]),
        btn('Как проверяют детали', () => ui.card('qc'), 'link'),
      );
      foot(
        fits
          ? [btn('Принять партию', () => g.open('ship'))]
          : [
              btn(
                `Отдать: −${fmt(off)}\u00a0₽`,
                () => {
                  run.misfit = size - nominal;
                  g.open('ship');
                },
                off > sheet ? 'ghost' : 'main',
              ),
              btn(
                `Перерезать: −${fmt(sheet)}\u00a0₽`,
                () => {
                  run.cam.comp = Math.round((res.kerf / 2) * 100) / 100;
                  scrapSheet(run, sheet);
                  finish.reset();
                  finish.show(null);
                  g.open('load');
                  ui.say(`Лист в лом: ${fmt(sheet)} ₽ войдут в калькуляцию. Поправку исправили, берём новый.`);
                },
                off > sheet ? 'main' : 'ghost',
              ),
            ],
      );
    };
    const foot = (list: HTMLElement[]) => {
      document.getElementById('foot')!.replaceChildren(...list);
      ui.layout();
    };
    ui.panel({ title: 'Проверьте размер', step: g.index('check'), body: [lead, out, squeeze.el, verdict] });
  };
  run.accepted ? measure() : rough();
  return {
    leave() {
      ctx.audio.loop('grinder', 0);
      ctx.audio.loop('conveyor', 0);
    },
  };
}
