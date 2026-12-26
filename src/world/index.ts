import type { Ctx, Part } from '../core/types';
import { HALL } from '../core/layout';
import { Kit, INK, glowSigns } from './kit';
/** Архитектор: здание цеха, подставка макета, контора, ворота, площадка за ними, музейный зал. */
export function createWorld(ctx: Ctx): Part {
  const k = new Kit(ctx, ctx.group('hall'));
  k.box('floor', [HALL.x1 - HALL.x0, 0.2, HALL.z1 - HALL.z0], [0, -0.2, 0]);
  k.box('vermil', [2, 1, 1], [0, 0, 0], { r: 0.1 });
  k.box('wood', [2, 1, 1], [3, 0, 0], { r: 0.02 });
  k.cyl('steel', [0.4, 0.4, 1], [-3, 0, 0], { r: 0.06 });
  k.cyl('zinc', [0.2, 0.2, 2], [-3, 0.2, 2], { axis: 'x' });
  k.pipe(
    'copper',
    [
      [-5, 0, 0],
      [-5, 2, 0],
      [-2, 2, 0],
      [-2, 2, 2],
      [0, 2, 2],
    ],
    0.1,
    { bend: 0.4 },
  );
  k.hose(
    'yellow',
    [
      [5, 0, 0],
      [5, 1, 1],
      [6, 1, 2],
      [7, 0, 2],
    ],
    0.06,
  );
  k.sign(2, 0.5, ['ЛАЗЕР №7', { bg: INK.vermil, fg: INK.paper, border: INK.paper }], [0, 0.5, 0.505]);
  k.sign(2, 0.5, ['ГОРИТ', { bg: INK.dark, fg: INK.yellow }], [0, 1.8, 0.505], undefined, { glow: true });
  k.sign(2, 1, ['МЕТАЛЛ', { fg: INK.paper }], [0, 0.005, 2.5], [-Math.PI / 2, 0, 0], { cut: true });
  return { update: () => glowSigns(ctx.env.power) };
}
