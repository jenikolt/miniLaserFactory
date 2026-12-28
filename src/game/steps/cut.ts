import type { Game, StepView } from '../flow';
import { answer, beginJob, pending, resumeAt } from '../ledger';
import type { Incident } from '../schema';
import { STEP_TEXT } from '../texts';
import { btn, el, fmt } from '../../ui/dom';
import { bar, seg, text } from '../../ui/kit';
const shuffle = <T>(l: T[]) =>
  l
    .map(v => [Math.random(), v] as const)
    .sort((a, b) => a[0] - b[0])
    .map(q => q[1]);
/** Рез листа: наблюдение, скорость показа, пауза, происшествия. */
export function cutStep(g: Game): StepView {
  const { ctx, ui, run, order } = g,
    { sheet, machine, operator } = ctx.entities,
    res = run.trial!,
    // один раскрой на весь шаг: лист, программа, схема и экран пульта
    items = g.items,
    program = g.program(items),
    from = resumeAt(run.job) * program.total;
  void g.go('machine');
  g.idle();
  /** Программа уже шла: лист начат, режим менять поздно, принятые решения в силе. */
  const again = () => {
    const past = run.job!.stops.filter(s => s.choice).length,
      view = g.nestView(false, items),
      cut = program.segs.filter(s => s.k === 'cut' && s.hole < 0 && s.t1 <= from).length;
    view.done(cut);
    ui.panel({
      title: 'Рез прервался',
      step: g.index('cut'),
      body: [
        text(
          past
            ? 'Лист уже начат. Станок продолжит с места последней остановки, ваши решения в силе.'
            : 'Страница закрылась, и станок встал. Лист пройдём с начала, за это ничего не спишут.',
        ),
        view.el,
        past ? text(`Готово ${cut} из ${order.n}.`) : null,
        text(`Режим прежний: ${fmt(run.set.p, 1)} кВт, ${fmt(run.set.v, 1)} м/мин.`, 'dim'),
      ],
      foot: [btn('Продолжить рез', () => void start())],
    });
  };
  const intro = () =>
    ui.panel({
      title: 'Всё готово к резу',
      step: g.index('cut'),
      body: [
        text(STEP_TEXT.cut.lead),
        g.nestView(true, items).el,
        text(`Проба: ${res.score} из 100. Режим: ${fmt(run.set.p, 1)} кВт, ${fmt(run.set.v, 1)} м/мин.`, 'dim'),
      ],
      foot: [btn('Вернуться к пробе', () => g.open('trial'), 'ghost'), btn('Пуск', () => void start())],
    });
  /** Камера стоит у стола и видит весь лист. Если игрок уже здесь, его ракурс не трогаем. */
  const look = () => {
    if (ctx.rig.pose !== 'bed') void g.go('bed');
  };
  const ask = (i: Incident) =>
    new Promise<void>(ok => {
      ctx.audio.play('alarm');
      ctx.events.emit('shop', { what: 'incident' });
      machine.tower('alarm');
      const loose = Math.max(0, g.cutter.parts - 1);
      if (i.id === 'tip') sheet.tip(loose, true);
      look();
      ui.panel({
        title: 'Станок остановлен',
        step: g.index('cut'),
        body: [
          el('div', 'alarm', el('h2', '', i.title), i.text),
          text('Что делаем?', 'lab'),
          el(
            'div',
            'choices',
            ...shuffle(i.choices).map(c =>
              btn(
                c.text,
                () => {
                  if (!answer(g.save, i.id, c.key)) return;
                  g.persist();
                  ctx.audio.play(c.good ? 'good' : 'bad');
                  ui.panel({
                    title: c.good ? 'Верное решение' : 'Можно было лучше',
                    step: g.index('cut'),
                    body: [text(c.reply), i.card ? btn('Подробнее', () => ui.card(i.card!), 'link') : null],
                    foot: [
                      btn('Продолжить рез', () => {
                        if (i.id === 'tip') sheet.tip(loose, false);
                        machine.tower('run');
                        watch();
                        ok();
                      }),
                    ],
                  });
                },
                '',
              ),
            ),
          ),
          i.card ? btn('Почему так бывает?', () => ui.card(i.card!), 'link') : null,
        ],
      });
    });
  const view = g.nestView(false, items),
    progress = bar(),
    count = el('span', 'big'),
    left = el('span'),
    stop = btn(
      'Пауза',
      () => {
        g.cutter.paused = !g.cutter.paused;
        stop.textContent = g.cutter.paused ? 'Дальше' : 'Пауза';
        machine.tower(g.cutter.paused ? 'wait' : 'run');
        if (g.cutter.paused) machine.estop();
      },
      'stop',
    );
  const watch = () => {
    ui.panel({
      title: 'Идёт рез',
      step: g.index('cut'),
      body: [
        view.el,
        progress.el,
        el('div', 'row', count, left),
        text(
          run.set.g === 'o2'
            ? 'Железо горит в кислороде и само помогает лучу.'
            : 'Струя выдувает расплав вниз, поэтому искры летят под лист.',
          'dim',
        ),
        btn('Как это выглядит внутри щели', () => ui.card('cut-zone'), 'link'),
      ],
      foot: [
        seg(
          'Скорость показа',
          [
            [1, '×1'],
            [4, '×4'],
            [16, '×16'],
          ],
          g.cutter.speed,
          v => (g.cutter.speed = v),
        ).el,
        stop,
      ],
    });
    look();
  };
  const start = async () => {
    const turn = g.turn,
      job = beginJob(g.save);
    g.persist();
    const ok = await g.busy(async () => {
      void operator.go('console');
      sheet.put(g.spec);
      sheet.prepare({
        shape: g.shape,
        items,
        plan: program,
        burn: Math.min(1, res.heat + res.ox * 0.4),
        through: res.through,
        heat: res.heat,
        ox: res.ox,
      });
      await machine.hood(false);
      machine.tower('run');
    });
    if (!ok) return;
    let shown = -1;
    g.cutter.speed = 1;
    watch();
    await g.cutter.start({
      plan: program,
      from,
      d: g.thick(order.t),
      result: res,
      bar: run.set.bar,
      gas: run.set.g,
      stops: pending(job).map(i => ({ at: i.at, run: () => ask(i) })),
      progress(k, parts, sec) {
        progress.set(k);
        view.done(parts);
        if (parts !== shown) g.screens.drawNest?.(g.shape, items, (shown = parts));
        count.textContent = `Готово ${parts} из ${order.n}`;
        left.textContent = `ещё ${Math.ceil(sec)} с`;
        g.mapScreen('РЕЗКА', items, parts, k);
      },
    });
    if (turn !== g.turn) return;
    ctx.audio.play('beep');
    machine.tower('ready');
    // брызги оседают на защитном стекле: чем хуже режим, тем больше
    g.save.head.glass = Math.min(1, g.save.head.glass + 0.05 + (1 - res.score / 100) * 0.2);
    run.dross = res.dross;
    g.open('unload');
  };
  run.job ? again() : intro();
  return {};
}
