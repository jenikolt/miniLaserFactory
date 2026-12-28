import type { Ctx, Part, PoseId } from '../core/types';
import { AT, MACHINE, isExhibit } from '../core/layout';
import type { UIRoot } from '../ui';
import { btn, el, fmt } from '../ui/dom';
import { openJournal } from '../ui/journal';
import { Game } from './flow';
import { openMenu } from './menu';
import { openMuseum } from './museum';
import { openTour } from './guide';
import { settleCash, spent } from './ledger';
import { HINTS, STEPS, type StepId } from './texts';
import { orderStep } from './steps/order';
import { camStep } from './steps/cam';
import { startStep } from './steps/start';
import { headStep } from './steps/head';
import { loadStep } from './steps/load';
import { trialStep } from './steps/trial';
import { cutStep } from './steps/cut';
import { unloadStep } from './steps/unload';
import { checkStep } from './steps/check';
import { shipStep } from './steps/ship';
/** Ход смены. */
export function createGame(ctx: Ctx): Part {
  const ui = ctx.ui as UIRoot,
    g = new Game(ctx, ui, {
      order: orderStep,
      cam: camStep,
      start: startStep,
      head: headStep,
      load: loadStep,
      trial: trialStep,
      cut: cutStep,
      unload: unloadStep,
      check: checkStep,
      ship: shipStep,
    }),
    { hooks } = ui;
  let endTour: (() => void) | void,
    away = false;
  const step = (): StepId => g.save.run?.step ?? 'order';
  /** Камера шага, чтобы вернуться к делу после осмотра. */
  let work: PoseId = 'home',
    look = false;
  const go = g.go.bind(g);
  g.go = p => {
    work = p;
    return go(p);
  };
  const resume = () => {
    away = false;
    endTour = undefined;
    g.open(step());
  };
  const free = () => {
    if (!g.locked && !g.cutter.running) return true;
    ui.toast(g.cutter.running ? 'Дождитесь конца реза: станок не оставляют без присмотра.' : 'Секунду, идёт работа.');
    return false;
  };
  /** Из разрезов тоже можно: экскурсия вернёт к тому же шагу. */
  const tour = () => {
    if (endTour || !free()) return;
    away = true;
    endTour = openTour(g, resume);
  };
  hooks.start = () => {
    if (g.save.run) ui.toast('Продолжаем с того же места.');
    g.open(step());
  };
  hooks.tour = tour;
  hooks.back = () => {
    if (endTour) return endTour();
    if (away) return resume();
    look = false;
    void ctx.rig.go(work);
  };
  hooks.nav.home = () => {
    if (away) hooks.back();
    if (ctx.rig.pose === 'home' && work !== 'home') return hooks.back();
    look = true;
    void ctx.rig.go('home');
  };
  hooks.nav.xray = () => {
    if (away && !endTour) return resume();
    if (endTour || !free()) return;
    away = true;
    openMuseum(g, step() === 'trial' ? 'xCut' : step() === 'head' ? 'xHead' : 'xSource', resume);
  };
  hooks.nav.journal = () => openJournal(ctx, ui);
  hooks.nav.menu = () =>
    openMenu(
      g,
      tour,
      endTour
        ? 'Вы уже на экскурсии.'
        : g.cutter.running
          ? 'Экскурсия подождёт: станок не оставляют без присмотра.'
          : g.locked
            ? 'Секунду, идёт работа.'
            : '',
    );
  const night = (n: number) => {
    ctx.env.nightTo = n;
    ctx.save.set('night', n);
  };
  hooks.nav.night = () => {
    night(ctx.env.nightTo > 0.5 ? 0 : 1);
    ctx.audio.play('relay');
  };
  let muted = ctx.save.get('mute', false);
  const mute = () => {
    ctx.audio.mute(muted);
    ui.muted(muted);
    ctx.save.set('mute', muted);
  };
  hooks.nav.mute = () => {
    muted = !muted;
    mute();
  };
  hooks.key = code => {
    const k = ({ KeyH: 'home', KeyX: 'xray', KeyJ: 'journal', KeyN: 'night', KeyM: 'mute' } as const)[code as 'KeyH'];
    if (k) hooks.nav[k]();
  };
  /** Отказ: сначала показать, во что он обойдётся. */
  const refuse = () => {
    const lost = spent(g.run),
      left = settleCash(g.save.cash, -lost);
    ui.openModal({
      title: 'Отказаться от заказа?',
      body: [
        el(
          'p',
          '',
          lost > 0
            ? `На заказ уже потрачено ${fmt(lost)} ₽. Их спишут из кассы: было ${fmt(g.save.cash)} ₽, станет ${fmt(left)} ₽.`
            : 'Денег на заказ ещё не потратили, касса не изменится.',
        ),
        lost > g.save.cash ? el('p', 'dim', 'Денег в кассе меньше, поэтому недостачу цех простит.') : '',
        el(
          'p',
          'dim',
          g.run.extra.some(l => l.name === 'Защитное стекло')
            ? 'Оплаты и звёзд не будет. Новое стекло и настройка головы останутся.'
            : 'Оплаты и звёзд не будет. Настройка головы останется.',
        ),
        btn('Работать дальше', () => ui.closeModal()),
        btn(
          'Отказаться',
          () => {
            ui.closeModal();
            g.cancel();
          },
          'ghost',
        ),
      ].filter(q => typeof q !== 'string'),
    });
  };
  hooks.steps = () => {
    const now = g.index(step());
    ui.openModal({
      title: 'Ход смены',
      body: [
        el('ol', 'steplist', ...STEPS.map((s, i) => el('li', i < now ? 'past' : i === now ? 'now' : '', el('b', '', s.name), s.why))),
        ...(g.save.run && now < g.index('cut') && !g.locked ? [btn('Отказаться от заказа', refuse, 'link')] : []),
      ],
    });
  };
  hooks.ticket = () => {
    const r = g.save.run;
    if (!r) return;
    ui.openModal({
      title: r.order.what,
      body: [
        ...(r.order.letter ? [el('div', 'letter', r.order.letter, el('b', '', r.order.who))] : []),
        el('p', '', `${g.matName}, ${r.order.n} шт. Допуск ±${r.order.tol} мм.`),
      ],
    });
  };
  // осмотр цеха: метки участков в общем виде и «К делу», когда камера ушла от рабочего места
  const place = (id: string, pos: readonly number[], label: string, to: PoseId) =>
    ctx.hotspots.add({
      id: 'area:' + id,
      pos: ctx.camera.position.clone().set(pos[0], pos[1], pos[2]),
      label,
      from: ['home'],
      enabled: () => !g.locked && !away,
      onUse: () => ((look = true), void ctx.rig.go(to)),
    });
  place('storage', [AT.rack[0], 2.2, AT.rack[2]], 'Склад металла', 'storage');
  place('machine', [MACHINE.cabin.x, 1.8, MACHINE.cabin.z], 'Станок ЛУЧ-7', 'machine');
  place('utility', [AT.source[0], 1.9, AT.source[2]], 'Источник, газ, чиллер', 'utility');
  place('office', [AT.desk[0], 1.9, AT.desk[2]], 'Контора технолога', 'office');
  place('service', [AT.service[0], 1.5, AT.service[2]], 'Стол оптики', 'service');
  place('sort', [AT.sort[0], 1.4, AT.sort[2]], 'Разборка', 'sort');
  place('qc', [AT.qc[0], 1.4, AT.qc[2]], 'Контроль', 'qc');
  place('ship', [AT.crate[0], 1.6, AT.crate[2]], 'Отгрузка', 'ship');
  place('rest', [AT.coffee[0], 1.7, AT.coffee[2]], 'Угол отдыха', 'rest');
  ctx.hotspots.add({
    id: 'area:work',
    pos: ctx.camera.position.clone().set(0, 1, 0),
    label: 'К делу',
    from: ['home', 'storage', 'machine', 'utility', 'office', 'service', 'sort', 'qc', 'ship', 'rest'],
    enabled: () => look && !away && ctx.rig.pose !== work && !isExhibit(ctx.rig.pose) && !g.locked,
    marked: () => true,
    onUse: () => hooks.back(),
  });
  // подсказка оператора по шагу: её произносит аниматор, когда оператора касаются
  ctx.scene.userData.hint = () => {
    const list = HINTS[step()] ?? [];
    return list[Math.floor(Math.random() * list.length)] ?? 'Работаем.';
  };
  ctx.env.night = ctx.env.nightTo = ctx.save.get('night', 0);
  ctx.audio.volume('all', ctx.save.get('vol-all', 0.8));
  ctx.audio.volume('radio', ctx.save.get('vol-radio', 0.5));
  mute();
  g.restore();
  g.ticket();
  (ctx as unknown as { game: Game }).game = g;
  return { update: dt => g.update(dt) };
}
