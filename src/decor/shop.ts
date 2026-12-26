import type { Ctx, Part } from '../core/types';
import { fuse } from './shop/bits';
import { buildUtility } from './shop/utility';
import { buildStorage } from './shop/storage';
import { buildMachine } from './shop/machine';
import { buildFinish, updateFinish } from './shop/finish';
import { buildShip } from './shop/ship';
/** Декоратор 1: производственная часть — склад, коммуникации, обстановка у станка, разборка, упаковка, отгрузка.
 * Корни приборов с подвижными узлами — в scene.userData.shop, ими управляет аниматор. */
export function createShop(ctx: Ctx): Part {
  const dev = buildUtility(ctx);
  buildStorage(ctx);
  buildMachine(ctx);
  buildFinish(ctx);
  buildShip(ctx);
  fuse();
  ctx.scene.userData.shop = { ...dev, dock: { x: 3.25, z: 6.9, ry: Math.PI } };
  return { update: dt => updateFinish(dt) };
}
