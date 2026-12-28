import type { Ctx, Entities, Part } from '../core/types';
import { wait } from '../core/anim';
import * as geo from '../game/geo';
import { getPart } from '../game/parts';
import { Cassettes } from './cassettes';
import { Crane } from './crane';
import { Finish } from './finish';
import { Handling } from './handling';
import { Machine } from './machine';
import { People } from './people';
import { Robot } from './robot';
import { Truck } from './truck';
import { Utility } from './utility';
/** Аниматор: всё, что движется в цехе. Заполняет ctx.entities.
 *
 * Обещания завершаются всегда: новое действие обрывает прежнее движение, но не его обещание.
 * Звуки механизмов (кожух, стол, кран, кассеты, киянка, лом, шлифовка, рольганг, ворота, грузовик, шаги, рубильник) играют здесь;
 * звуки реза, выпавших обрезков и деталей (ответ sheet.advance), пульта и штангенциркуля — за игрой.
 * Купон: put(s, {coupon, x, y}) — x, y это середина купона в координатах стола; детали и план купона считаются от его середины,
 * поэтому голову вести в (x + план.x, y + план.y). */
export function createEntities(ctx: Ctx): Part {
  // из скрытого цеха не слышно ни шагов, ни ударов; гул механизмов глушит сам звук
  const own: Ctx = Object.create(ctx, {
    audio: {
      value: {
        play: (n, o) => void (ctx.env.studio > 0 || ctx.audio.play(n, o)),
        loop: (n, k, tone) => ctx.audio.loop(n, k, tone),
      } satisfies Pick<Ctx['audio'], 'play' | 'loop'>,
    },
  });
  const machine = new Machine(own),
    crane = new Crane(own),
    rack = new Cassettes(own),
    truck = new Truck(own),
    finish = new Finish(own, truck),
    handling = new Handling(own, machine, crane, rack, finish),
    people = new People(own, finish),
    robot = new Robot(own, people.crowd),
    utility = new Utility(own);
  rack.onMove = (_level, open) => people.rackMoves(open);
  ctx.entities = {
    operator: people.operator,
    machine: machine.machine,
    utility: utility.utility,
    sheet: handling.sheet,
    finish: finish.finish,
  } satisfies Entities;
  if (ctx.qa) (window as any).__anim = { geo, wait, getPart, machine, crane, rack, truck, finish, handling, people, robot, utility };
  return {
    update(dt, t) {
      // виден музей: движение, которого ждёт игра, идёт до конца, а жизнь цеха стоит и продолжится с того же места
      const hidden = ctx.env.studio > 0;
      machine.update(dt, t, hidden);
      crane.update(dt);
      rack.update(dt);
      truck.update(dt, t);
      finish.update(dt, t, hidden);
      handling.update(dt);
      people.update(dt, t, hidden);
      if (!hidden) robot.update(dt, t);
      utility.update(dt, t, hidden);
    },
  };
}
