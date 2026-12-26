import type { Game, StepView } from '../flow';
import { AT } from '../../core/layout';
import type { V3 } from '../../core/layout';
import { START_SEQUENCE, STEP_TEXT } from '../words';
import { btn, el } from '../../ui/dom';
import { text } from '../../ui/kit';
const PLACE: Record<string, V3> = {
  breaker: [AT.cabinet[0], 1.45, AT.cabinet[2] + 0.35],
  chiller: [AT.chiller[0], 1.5, AT.chiller[2] + 0.5],
  filter: [AT.filter[0], 1.7, AT.filter[2] + 0.7],
  source: [AT.source[0], 1.35, AT.source[2] + 0.5],
  gas: [(AT.oxygen[0] + AT.nitrogen[0]) / 2, 1.6, AT.oxygen[2] + 0.5],
};
/** Запуск: пять устройств в правильном порядке, касанием в цехе или в списке. */
export function startStep(g: Game): StepView {
  const { ctx, ui, save } = g,
    e = ctx.entities;
  void g.go('utility');
  const doing: Record<string, () => Promise<void> | void> = {
    breaker: async () => {
      e.operator.act('work', 1);
      ctx.audio.play('breaker');
      await e.utility.breaker(true);
      ctx.env.powerTo = 1;
      ctx.events.emit('shop', { what: 'power' });
    },
    chiller: () => {
      ctx.audio.play('relay');
      e.utility.chiller(true);
    },
    filter: () => {
      ctx.audio.play('relay');
      e.utility.filter(true);
    },
    source: () => {
      ctx.audio.play('beep');
      e.utility.source(true);
    },
    gas: () => {
      ctx.audio.play('valve');
      e.operator.act('valve', 1.4);
      e.utility.gas(g.run.set.g, g.run.set.bar);
    },
  };
  const ids = START_SEQUENCE.map(s => s.id as string),
    next = () => ids.find(i => !save.on.includes(i));
  const press = (id: string) => {
    if (g.locked || save.on.includes(id)) return;
    const want = next(),
      s = START_SEQUENCE.find(q => q.id === id)!;
    if (id !== want) {
      ctx.audio.play('bad');
      return ui.say(s.wrong);
    }
    void g
      .busy(async () => {
        await doing[id]?.();
        save.on.push(id);
        g.persist();
        g.idle();
        ui.say(s.why);
      })
      .then(ok => ok && draw());
  };
  const draw = () => {
    const done = !next();
    ctx.hotspots.clear('step:');
    for (const s of START_SEQUENCE)
      if (!save.on.includes(s.id)) g.spot(s.id, PLACE[s.id], s.name, ['utility', 'home'], () => press(s.id), false);
    ui.panel({
      title: done ? 'Станок готов' : 'Запустите цех',
      step: g.index('start'),
      body: [
        text(done ? 'Чиллер держит воду, вытяжка тянет, источник вышел на режим.' : STEP_TEXT.start.lead),
        el(
          'ul',
          'checks',
          ...START_SEQUENCE.map(s => {
            const on = save.on.includes(s.id),
              b = btn('', () => press(s.id), '');
            b.append(el('i'), el('span', '', s.name, on && el('small', '', s.why)));
            return el('li', on ? 'ok' : '', b);
          }),
        ),
      ],
      foot: [done && g.next('head', 'К режущей голове')],
    });
  };
  draw();
  return {};
}
