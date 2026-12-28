// Ход смены: какой шаг открыт, что показано в цехе, переходы и блокировка кнопок на время анимации.
import * as THREE from 'three';
import type { Ctx, SheetSpec, StationId } from '../core/types';
import { MACHINE } from '../core/layout';
import type { PoseId } from '../core/layout';
import type { UIRoot } from '../ui';
import { btn, el } from '../ui/dom';
import { partIcon, nestView } from '../ui/draw';
import { MATERIALS, GASES } from './data';
import { nest, plan, sceneSpeed } from './geo';
import { getPart, setSketch } from './parts';
import type { Item, Plan, Shape } from './schema';
import { Cutter, thick } from './cutter';
import { cancelOrder, charge, resumeAt } from './ledger';
import { loadSave, type Run, type Save } from './state';
import { STEPS, type StepId } from './texts';
import type { HeadTab } from './steps/advice';
export interface StepView {
  leave?(): void;
  update?(dt: number): void;
}
export type StepFn = (g: Game) => StepView | void;
/** Рисование на мониторах конторы (даёт декоратор 2). */
interface OfficeScreens {
  drawPart?(s: Shape, title?: string): void;
  drawNest?(s: Shape, items: Item[], done?: number): void;
  /** Галочки на доске «План смены». */
  drawPlan?(done: string[]): void;
}
export class Game {
  save: Save;
  cutter: Cutter;
  /** Меняется при каждом переходе: отложенные действия старого шага узнают, что устарели. */
  turn = 0;
  private view: StepView | null = null;
  locked = false;
  /** Вкладка, на которой надо открыть шаг «Голова». */
  headTab: HeadTab | null = null;
  constructor(
    public ctx: Ctx,
    public ui: UIRoot,
    private steps: Record<StepId, StepFn>,
  ) {
    this.save = loadSave(ctx);
    this.cutter = new Cutter(ctx);
    if (this.save.sketch) setSketch(this.save.sketch);
  }
  get run(): Run {
    return this.save.run!;
  }
  get order() {
    return this.run.order;
  }
  get shape() {
    return getPart(this.order.part);
  }
  get spec(): SheetSpec {
    return { mat: this.order.mat, t: this.order.t };
  }
  get items() {
    return nest(this.shape, this.order.n, this.run.cam.gap / 1000, this.run.cam.order).items;
  }
  /** Программа для готового раскроя. */
  program(items = this.items): Plan {
    return plan(this.shape, items, { v: sceneSpeed(this.run.set.v), from: [...MACHINE.park] });
  }
  get matName() {
    return `${MATERIALS[this.order.mat].name}, ${this.order.t} мм`;
  }
  get screens(): OfficeScreens {
    return (this.ctx.scene.userData.office as OfficeScreens) ?? {};
  }
  persist() {
    this.ctx.save.set('game', this.save);
  }
  index(id: StepId) {
    return STEPS.findIndex(s => s.id === id);
  }
  /** Выполнить анимацию с блокировкой кнопок. Возвращает false, если за это время шаг сменился. */
  async busy(fn: () => Promise<unknown>) {
    if (this.locked) return false;
    const t = this.turn;
    this.locked = true;
    this.ui.busy(true);
    try {
      await fn();
    } catch (e) {
      console.error('Шаг смены', e);
    }
    this.locked = false;
    this.ui.busy(false);
    return t === this.turn;
  }
  go(p: PoseId) {
    return this.ctx.rig.go(p);
  }
  /** Уйти с шага, не открывая новый (экскурсия, разрезы). */
  pause() {
    this.turn++;
    this.ui.hush();
    this.view?.leave?.();
    this.view = null;
    this.cutter.stop();
    this.ctx.gesture = null;
    this.ctx.hotspots.clear('step:');
  }
  open(id: StepId) {
    this.pause();
    if (this.save.run) {
      this.save.run.step = id;
      this.persist();
    }
    this.ticket();
    const at = STEPS[this.index(id)].at as StationId;
    void this.ctx.entities.operator.go(at);
    this.ctx.events.emit('step', { id });
    this.view = this.steps[id](this) ?? null;
  }
  ticket() {
    const r = this.save.run;
    this.ui.cash(this.save.cash);
    this.ui.ticket(
      r ? [partIcon(getPart(r.order.part)), el('span', '', el('b', '', r.order.who), `${this.matName}, ${r.order.n} шт.`)] : null,
    );
  }
  update(dt: number) {
    this.cutter.update(dt);
    this.view?.update?.(dt);
  }
  /** Метка шага в цехе. */
  spot(id: string, at: readonly [number, number, number], label: string, from: PoseId[], on: () => void, marked = true) {
    const { ctx } = this;
    ctx.hotspots.add({
      id: 'step:' + id,
      pos: new THREE.Vector3(...at),
      label,
      from,
      enabled: () => !this.locked,
      marked: () => marked,
      onUse: on,
    });
  }
  /** Привести цех к состоянию шага сразу, без анимаций: после загрузки страницы. */
  restore() {
    const { entities: e, env } = this.ctx,
      s = this.save,
      r = s.run,
      on = (k: string) => s.on.includes(k);
    env.power = env.powerTo = on('breaker') ? 1 : 0;
    if (on('breaker')) void e.utility.breaker(true);
    e.utility.chiller(on('chiller'));
    e.utility.filter(on('filter'));
    e.utility.source(on('source'));
    e.utility.gas(on('gas') && r ? r.set.g : null, r?.set.bar);
    this.idle();
    this.plan();
    e.finish.trophies(
      s.trophies.map(t => ({ shape: t.shape ?? (t.part === 'sketch' ? (s.sketch ?? getPart('gear')) : getPart(t.part)), mat: t.mat })),
    );
    e.machine.head(...MACHINE.park, 0.12);
    if (!r) return e.operator.place('office');
    // лист уже на столе, если его загрузили и ещё не разобрали
    if (r.loaded && ['head', 'trial', 'cut'].includes(r.step)) {
      e.sheet.put(this.spec);
      if (r.step === 'cut' && resumeAt(r.job)) this.cutSheet(resumeAt(r.job));
      void e.machine.table('in');
    } else if (r.step === 'unload') {
      e.sheet.put(this.spec);
      this.cutSheet();
      void e.machine.table('out');
    }
    e.operator.place(STEPS[this.index(r.step)].at as StationId);
  }
  /** Довести лист на столе до доли k программы без анимации. */
  private cutSheet(k = 1) {
    const { entities: e } = this.ctx,
      items = this.items,
      p = this.program(items),
      { heat, ox } = this.run.trial ?? { heat: 0.2, ox: 0 };
    e.sheet.prepare({ shape: this.shape, items, plan: p, burn: Math.min(1, heat + ox * 0.4), through: true, heat, ox });
    e.sheet.advance(k < 1 ? p.total * k : p.total + 1, 0.03);
  }
  plan() {
    this.screens.drawPlan?.(Object.keys(this.save.stars));
  }
  /** Станок ждёт. */
  idle() {
    const { machine } = this.ctx.entities,
      ready = this.save.on.length >= 5;
    machine.tower(ready ? 'ready' : this.save.on.includes('breaker') ? 'wait' : 'off');
    machine.screen(
      this.save.on.includes('breaker')
        ? {
            on: true,
            title: 'ЛУЧ-7',
            right: ready ? 'готов' : 'ожидание',
            lines: this.save.run
              ? [
                  this.order.who,
                  this.matName,
                  `${this.run.set.p.toFixed(1)} кВт, ${GASES[this.run.set.g].name.toLowerCase()}`,
                  this.run.trial ? `Проба: ${this.run.trial.score}` : 'Нужна проба',
                ]
              : ['Добрая смена!', 'Возьмите заказ в конторе'],
          }
        : { on: false },
    );
  }
  /** Экран пульта с картой раскроя. */
  mapScreen(title: string, items: Item[], done: number, k?: number) {
    this.ctx.entities.machine.screen({
      on: true,
      title,
      right: `${this.run.set.p.toFixed(1)} кВт  ${this.run.set.v.toFixed(1)} м/мин`,
      part: this.shape,
      items,
      done,
      head: this.cutter.running ? this.cutter.head : undefined,
      k,
    });
  }
  say(text: string, card?: string) {
    this.ui.say(text, undefined, card);
  }
  spend(name: string, sum: number) {
    charge(this.run, name, sum);
    this.persist();
  }
  /** Отказ от заказа: потраченное списано и записано раньше, чем обновится экран. */
  cancel() {
    this.pause();
    cancelOrder(this.save);
    this.persist();
    this.open('order');
  }
  next = (id: StepId, text: string) => btn(text, () => this.open(id));
  nestView = (way = false, items = this.items) => nestView(this.shape, items, way);
  thick = thick;
  part = getPart;
}
