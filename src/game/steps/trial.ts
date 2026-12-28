import type { Game, StepView } from '../flow';
import { COUPON } from '../../core/layout';
import { COMP, GASES, LIMITS, MATERIALS } from '../data';
import { couponPart, plan } from '../geo';
import { evaluate, ideal, sizeError, speedRange } from '../sim';
import { charge } from '../ledger';
import type { GasId } from '../schema';
import { STEP_TEXT } from '../texts';
import { advice, changes, testKey } from './advice';
import { $, btn, el, fmt, plural } from '../../ui/dom';
import { edge } from '../../ui/draw';
import { seg, slider, starRow, table, text } from '../../ui/kit';
const COUPON_PRICE = 150;
/** Проба: ползунки меняют живой разрез, пробный рез даёт балл, кромку под микроскопом и ширину щели для поправки. */
export function trialStep(g: Game): StepView {
  const { ctx, ui, run, order } = g,
    { sheet, machine, operator, utility } = ctx.entities,
    { set } = run,
    key = order.mat + order.t,
    part = couponPart(),
    result = () => evaluate(order.mat, order.t, set, g.save.head),
    same = () => run.tested === testKey(set, g.save.head);
  let coupon = false,
    k = 0;
  const live = () => {
    ctx.process.exhibits.cut({ set, mat: order.mat, t: order.t, result: result(), head: g.save.head, run: true });
    utility.gas(set.g, set.bar);
  };
  const tips = advice({
    card: id => ui.card(id),
    fix: tab => {
      g.headTab = tab;
      g.open('head');
    },
  });
  const out = el('div'),
    fit = el('div'),
    lead = text('', 'dim'),
    main = btn('', () => (run.trial?.through && same() ? toCut() : void trial())),
    again = btn('Ещё проба', () => void trial(), 'ghost');
  const toCut = () => {
    const poor = run.trial!.score < order.edge;
    g.open('cut');
    if (poor) ui.say('Заказчик просил кромку получше. Но хозяин барин.');
  };
  const trial = async () => {
    const ok = await g.busy(async () => {
      const r = result(),
        p = plan(part, [{ x: 0, y: 0 }], { v: 0.42, from: [COUPON.w / 2 + 0.1, 0] });
      void operator.go('console');
      await ui.fade(true, 250);
      sheet.put(g.spec, { coupon: true });
      coupon = true;
      await g.go('bed');
      await ui.fade(false, 250);
      await machine.hood(false);
      sheet.prepare({
        shape: part,
        items: [{ x: 0, y: 0 }],
        plan: p,
        burn: Math.min(1, r.heat + r.ox * 0.4),
        through: r.through,
        heat: r.heat,
        ox: r.ox,
      });
      machine.tower('run');
      machine.screen({
        on: true,
        title: 'ПРОБА',
        right: 'обрезок',
        lines: [g.matName, `${fmt(set.p, 1)} кВт, ${fmt(set.v, 1)} м/мин`, `Фокус ${fmt(set.f, 1)} мм`],
      });
      g.cutter.speed = 1.4;
      await g.cutter.start({ plan: p, d: g.thick(order.t), result: r, bar: set.bar, gas: set.g });
      machine.tower('ready');
      run.trial = r;
      run.tested = testKey(set, g.save.head);
      run.trials++;
      if (run.trials > 1) charge(run, 'Обрезки на пробы', COUPON_PRICE);
      if (r.score >= 90) g.save.recipes[key] = { ...set };
      g.persist();
      ctx.audio.play(r.stars === 3 ? 'win' : r.through ? 'good' : 'bad');
    });
    if (!ok) return;
    g.idle();
    show();
    $('body').scrollTop = 0;
    void g.go('xCut');
  };
  /** После правки режима замечания остаются: меняются только кнопки и отметки. */
  const mark = () => {
    const r = run.trial,
      fresh = same();
    main.textContent = r?.through && fresh ? 'Резать лист' : 'Пробный рез';
    again.hidden = !(r?.through && fresh);
    lead.textContent = !r
      ? STEP_TEXT.trial.lead
      : fresh
        ? r.notes.some(n => n.bad)
          ? 'Замечания пробы ниже, у своих регуляторов.'
          : 'Режим удачный, менять ничего не нужно.'
        : 'Настройки изменены. Замечания от прошлой пробы.';
    tips.mark(changes(run.tested, set, g.save.head));
  };
  const show = () => {
    const r = run.trial;
    tips.fill(r?.notes ?? [], g.save.head);
    mark();
    if (!r) return;
    const err = text('', 'msg'),
      size = () => {
        const e = sizeError(r, run.cam);
        err.textContent =
          Math.abs(e) < 0.015
            ? 'Деталь выйдет точно в размер.'
            : `Деталь выйдет на ${fmt(Math.abs(e), 2)} мм ${e > 0 ? 'больше' : 'меньше'}. Допуск ±${fmt(order.tol, 2)}.`;
      };
    size();
    out.replaceChildren(
      el('div', 'res', edge(r, MATERIALS[order.mat]), el('div', 'score', el('b', '', String(r.score)), 'из 100', starRow(r.stars))),
    );
    fit.replaceChildren(
      ...(r.through
        ? [
            table([['Ширина щели на пробе', fmt(r.kerf, 2) + ' мм']]),
            slider({
              name: 'Поправка: луч идёт снаружи линии на',
              unit: 'мм',
              min: COMP[0],
              max: COMP[1],
              step: COMP[2],
              value: run.cam.comp,
              show: v => fmt(v, 2),
              on: v => {
                run.cam.comp = v;
                size();
              },
              done: () => g.persist(),
            }).el,
            err,
          ]
        : []),
    );
  };
  const changed = () => {
    live();
    mark();
  };
  const range = { ...LIMITS, v: speedRange(order.mat, order.t) };
  set.v = Math.min(range.v[1], Math.max(range.v[0], set.v));
  const num = (name: string, unit: string, id: 'p' | 'v' | 'f' | 'bar', d: number, log = false) =>
    slider({
      name,
      unit,
      min: range[id][0],
      max: range[id][1],
      step: range[id][2],
      value: set[id],
      log,
      show: v => (id === 'f' && v > 0 ? '+' : '') + fmt(v, d),
      on: v => {
        set[id] = v;
        changed();
      },
      done: () => g.persist(),
    });
  const S = {
    p: num('Мощность', 'кВт', 'p', 1),
    v: num('Скорость', 'м/мин', 'v', 1, true),
    f: num('Фокус', 'мм', 'f', 1),
    bar: num('Давление газа', 'бар', 'bar', 1, true),
  };
  const fact = text(GASES[set.g].fact, 'dim');
  const gas = seg(
    'Газ',
    (Object.keys(GASES) as GasId[]).map(q => [q, GASES[q].name] as [GasId, string]),
    set.g,
    q => {
      set.g = q;
      // у каждого газа свои рабочие давления: редуктор не выйдет за пределы
      const [a, b] = GASES[q].bar;
      S.bar.set((set.bar = Math.min(b, Math.max(a, set.bar))));
      fact.textContent = GASES[q].fact;
      ctx.audio.play('gasPuff');
      g.persist();
      changed();
    },
  );
  const recipe = g.save.recipes[key];
  /** Автонастройка: свой удачный режим из журнала, а пока его нет — табличный от мастера. */
  const auto = () => {
    Object.assign(set, recipe ?? ideal(order.mat, order.t));
    for (const q of ['p', 'v', 'f', 'bar'] as const) S[q].set(set[q]);
    gas.set(set.g);
    fact.textContent = GASES[set.g].fact;
    ctx.audio.play('good');
    ui.say(recipe ? 'Беру режим из журнала.' : 'Вот режим из моей таблицы. Голову я не трогал, проверьте на пробе.');
    g.persist();
    changed();
  };
  ui.panel({
    title: 'Подберите режим',
    step: g.index('trial'),
    body: [
      out,
      lead,
      tips.slots.top,
      tips.slots.head,
      btn(recipe ? 'Взять режим из журнала' : 'Спросить режим у мастера', auto, 'ghost'),
      text('Газ', 'lab'),
      gas.el,
      fact,
      tips.slots.g,
      S.p.el,
      tips.slots.p,
      S.v.el,
      tips.slots.v,
      S.f.el,
      tips.slots.f,
      S.bar.el,
      tips.slots.bar,
      fit,
      run.trials > 1 && text(`Сделано ${run.trials} ${plural(run.trials, 'проба', 'пробы', 'проб')}.`, 'dim'),
    ],
    foot: [again, main],
  });
  g.idle();
  show();
  live();
  void g.go('xCut');
  return {
    update(dt) {
      // разрез живёт сам, но первые полсекунды после прихода подталкиваем его к новому режиму
      if (k < 0.5) {
        k += dt;
        live();
      }
    },
    leave() {
      if (coupon) sheet.put(g.spec);
      ctx.process.exhibits.cut({ set, mat: order.mat, t: order.t, result: result(), head: g.save.head, run: false });
    },
  };
}
