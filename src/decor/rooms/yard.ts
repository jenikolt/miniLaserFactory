// Площадка за воротами: зелень, забор, фонарь, скамейка с велосипедом.
import type { Ctx, Part } from '../../core/types';
import { rng } from '../../core/anim';
import { LAWN } from '../../world/yard';
import { Room, cycle, once, sway } from './base';

export function createYard(ctx: Ctx): Part {
  const r = new Room(ctx, 'outside'),
    { x0, x1, z0, z1 } = LAWN,
    y = 0.03,
    q = rng(12);
  // забор: дальняя сторона и бок газона
  for (let x = x0 + 1.05; x + 0.9 < 13.1; x += 2) r.put('fence_seg', [x, x < x1 - 0.5 ? y : 0, z0 + 0.12]);
  for (let z = z0 + 1.15; z + 0.9 < z1; z += 2) r.put('fence_seg', [x0 + 0.1, y, z], Math.PI / 2);
  // деревья
  (
    [
      [7.15, -13.4, 1],
      [7.0, -11.0, 0.86],
      [7.75, -8.75, 0.72],
    ] as const
  ).forEach(([x, z, s], i) => r.put('tree', [x, y, z], i * 2.1, s));
  for (let i = 0; i < 6; i++) r.put('bush', [x0 + 0.65 + q() * 0.3, y, z0 + 1.0 + i * 1.02 + q() * 0.2], q() * 6, 0.55 + q() * 0.35);
  // фонарь у дорожки, скамейка лицом к проезду, велосипед
  r.put('lamp_post', [x1 - 0.4, y, -12.1], Math.PI / 2);
  const bx = 7.85,
    bz = -10.35;
  r.box('concrete', [1.3, 0.03, 2.9], [bx + 0.2, y - 0.012, bz], { r: 0.01, cast: false });
  r.put('bench', [bx, y + 0.018, bz - 0.45], Math.PI / 2);
  const bike = r.live('bike', [bx + 0.05, y + 0.018, bz + 0.95], 0.5);
  r.tap('bike', 'Велосипед технолога', [0.7, 1, 1.4], [bx + 0.05, 0.5, bz + 0.95], {
    say: cycle(['Передача одна, зато звонок громче сирены.', 'Раму варила сама. Косынки, понятно, лазерные.']),
    onTap: once(() => (r.sound('beep', [bx, 1, bz], 0.6, 1.8), sway(bike, 0.05, 0.9))),
  });
  r.tap('bench', 'Скамейка', [0.6, 0.9, 1.5], [bx, 0.45, bz - 0.45], { say: 'Лучшее место, чтобы подождать грузовик.' });
  return {};
}
