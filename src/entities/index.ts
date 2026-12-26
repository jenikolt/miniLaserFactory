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
  const machine = new Machine(ctx),
    crane = new Crane(ctx),
    rack = new Cassettes(ctx),
    truck = new Truck(ctx),
    finish = new Finish(ctx, truck),
    handling = new Handling(ctx, machine, crane, rack, finish),
    people = new People(ctx, finish),
    robot = new Robot(ctx, people.crowd),
    utility = new Utility(ctx);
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
      machine.update(dt, t);
      crane.update(dt);
      rack.update(dt);
      truck.update(dt, t);
      finish.update(dt, t);
      handling.update(dt);
      people.update(dt, t);
      robot.update(dt, t);
      utility.update(dt, t);
    },
  };
}
