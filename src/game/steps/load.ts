import type { Game, StepView } from '../flow';
import type { SheetSpec } from '../../core/types';
import { AT } from '../../core/layout';
import { rng } from '../../core/anim';
import { MATERIALS, THICK } from '../data';
import type { MatId } from '../schema';
import { STEP_TEXT } from '../words';
import { btn, el, fmt } from '../../ui/dom';
import { text } from '../../ui/kit';
/** Пять кассет: нужный лист и похожие на него. */
export function stockFor(spec: SheetSpec, seed: number): SheetSpec[] {
  const r = rng(seed * 97 + 13),
    mats = Object.keys(MATERIALS) as MatId[],
    others = THICK.filter(t => t !== spec.t),
    list: SheetSpec[] = [spec, { mat: spec.mat, t: others[Math.floor(r() * others.length)] }];
  while (list.length < 5) {
    const s = { mat: mats[Math.floor(r() * mats.length)], t: THICK[Math.floor(r() * THICK.length)] };
    if (!list.some(q => q.mat === s.mat && q.t === s.t)) list.push(s);
  }
  for (let i = 4; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
/** Металл: найти кассету, проверить толщину микрометром, позвать кран. */
export function loadStep(g: Game): StepView {
  const { ctx, ui, spec } = g,
    { sheet, machine, operator } = ctx.entities,
    stock = stockFor(spec, g.save.done + 1);
  let open: number | null = null;
  void g.go('storage');
  sheet.clear();
  sheet.stock(stock);
  void machine.hood(false);
  void machine.table('out');
  const pull = (i: number) =>
    void g
      .busy(async () => {
        open = i;
        ctx.audio.play('tableMove');
        await sheet.cassette(i);
      })
      .then(ok => ok && draw());
  const take = () => {
    const s = stock[open!];
    if (s.mat !== spec.mat || s.t !== spec.t) {
      ctx.audio.play('bad');
      return ui.say(
        s.mat !== spec.mat
          ? `Это ${MATERIALS[s.mat].name.toLowerCase()}, а в заявке ${MATERIALS[spec.mat].name.toLowerCase()}.`
          : `Металл тот, но толщина ${s.t} мм. Нужно ${spec.t}.`,
      );
    }
    void g
      .busy(async () => {
        void g.go('loading');
        void operator.go('loading');
        ui.say('Присоски держат лист вакуумом. Под груз не встаём.', undefined, 'crane');
        await sheet.fetch(spec);
        await sheet.cassette(null);
        void g.go('machine');
        ctx.audio.play('tableMove');
        await machine.table('in');
        ctx.audio.play('tableStop');
        g.run.loaded = true;
        g.persist();
      })
      .then(ok => ok && g.open('trial'));
  };
  const draw = () => {
    ctx.hotspots.clear('step:');
    if (open === null)
      g.spot('rack', [AT.rack[0] + 1.6, 1.3, AT.rack[2] + 0.9], 'Кассеты', ['home', 'storage'], () => void g.go('storage'));
    const s = open === null ? null : stock[open],
      // прокат всегда чуть тоньше номинала
      real = s && s.t * (0.975 + 0.004 * ((open! * 7) % 5));
    ui.panel({
      title: s ? `Кассета ${open! + 1}` : 'Найдите нужный лист',
      step: g.index('load'),
      body: [
        text(`В заявке: ${MATERIALS[spec.mat].full.toLowerCase()}, ${spec.t} мм.`),
        ...(s
          ? [
              text(`На бирке: ${MATERIALS[s.mat].full}.`),
              el('div', 'readout', fmt(real!, 2) + ' мм', el('small', '', 'микрометр')),
              text('Прокат обычно чуть тоньше, чем написано.', 'dim'),
            ]
          : [
              text(STEP_TEXT.load.lead, 'dim'),
              el(
                'ul',
                'checks',
                ...stock.map((q, i) =>
                  el(
                    'li',
                    '',
                    btn(`Кассета ${i + 1}: ${MATERIALS[q.mat].name.toLowerCase()}`, () => pull(i), ''),
                  ),
                ),
              ),
            ]),
      ],
      foot: s
        ? [
            btn('Задвинуть', () => void g.busy(() => sheet.cassette(null)).then(ok => ok && ((open = null), draw())), 'ghost'),
            btn('Берём этот', take),
          ]
        : [],
    });
  };
  ctx.gesture = {
    up(p) {
      if (p.dist > 8 || g.locked) return;
      const i = sheet.pickCassette(p.ray);
      if (i !== null && i !== open) pull(i);
    },
  };
  draw();
  return {
    leave() {
      void sheet.cassette(null);
    },
  };
}
