// Площадка за воротами: пандус с доклевеллером, асфальт с разметкой, бордюр и полоса земли под деревья (их ставит декоратор 2).
import { GATE, HALL, type V3 } from '../core/layout';
import type { Ctx } from '../core/types';
import { YARD } from './base';
import { FONT, INK, Kit } from './kit';
import { tread, zebra } from './surfaces';

/** Газон слева от проезда: сюда декоратор ставит деревья, фонарь и лавку. */
export const LAWN = { x0: 6.4, x1: 8.75, z0: -14.6, z1: -7.85 } as const;
const FLAT: V3 = [-Math.PI / 2, 0, 0];
export function buildYard(ctx: Ctx) {
  const k = new Kit(ctx, ctx.group('outside')),
    { x0, x1, z0, z1 } = YARD,
    L = LAWN,
    cz = (z0 + z1) / 2,
    d = z1 - z0,
    road = x1 - L.x1,
    rx = (x1 + L.x1) / 2;
  k.box('concrete', [x1 - x0, 0.1, d], [(x0 + x1) / 2, -0.16, cz], { cast: false });
  k.box('asphalt', [road, 0.055, d], [rx, -0.06, cz], { cast: false });
  k.box('soil', [L.x1 - x0 - 0.1, 0.06, d], [(L.x1 - 0.1 + x0) / 2, -0.06, cz], { cast: false });
  k.box('leaf', [L.x1 - x0 - 0.3, 0.05, d - 0.2], [(L.x1 - 0.1 + x0) / 2, -0.02, cz], { r: 0.02, cast: false });
  // бордюр секциями
  const curb = (a: V3, along: 'x' | 'z', len: number) => {
    const n = Math.round(len / 0.95),
      s = len / n;
    for (let i = 0; i < n; i++) {
      const q = s * (i + 0.5);
      k.box(
        'concrete',
        along === 'z' ? [0.13, 0.13, s - 0.015] : [s - 0.015, 0.13, 0.13],
        along === 'z' ? [a[0], -0.05, a[2] + q] : [a[0] + q, -0.05, a[2]],
        {
          r: 0.018,
        },
      );
    }
  };
  curb([L.x1 - 0.06, 0, z0], 'z', d);
  curb([x1 - 0.07, 0, z0], 'z', d - 0.25);
  // доклевеллер, буферы, направляющие колёс
  const gx = GATE.x;
  k.box(tread(), [GATE.w - 0.06, 0.022, 0.62], [gx, -0.008, HALL.z0 - 0.5], { rot: [0.012, 0, 0] });
  k.box(zebra(), [GATE.w - 0.06, 0.026, 0.07], [gx, -0.006, HALL.z0 - 0.79]);
  for (const s of [-1, 1]) {
    k.box('rubber', [0.16, 0.42, 0.13], [gx + s * 1.16, 0.22, HALL.z0 - 0.37], { r: 0.03 });
    k.pipe(
      'yellow',
      [
        [gx + s * 1.32, 0.09, -8.5],
        [gx + s * 1.32, 0.09, -10.6],
        [gx + s * 1.5, 0.09, -11.1],
      ],
      0.05,
      { bend: 0.3 },
    );
    for (const z of [-8.7, -9.6, -10.5]) k.cyl('dark', [0.03, 0.045, 0.1, 10], [gx + s * 1.32, -0.005, z]);
  }
  // разметка: место под грузовик, стрелка, подпись
  const y = 0.0015,
    line = (x: number, z: number, w: number, dd: number) => k.plane('white', w, dd, [x, y, z], { rot: FLAT });
  for (const s of [-1, 1]) line(gx + s * 1.62, -11.2, 0.09, 5.4);
  for (let q = L.x1 + 0.25; q < x1 - 0.2; q += 0.62) line(q + 0.16, z0 + 0.35, 0.32, 0.09);
  k.sign(
    1.7,
    0.5,
    (x, w, h) => {
      x.fillStyle = INK.paper;
      x.textAlign = 'center';
      x.font = `800 ${h}px ${FONT}`;
      x.fillText('ПОГРУЗКА', w / 2, h * 0.85, w);
    },
    [gx, 0.003, -9.6],
    FLAT,
    { cut: true },
  );
  k.sign(
    0.6,
    1.5,
    (x, w, h) => {
      x.fillStyle = INK.paper;
      x.beginPath();
      for (const [a, b] of [
        [0.5, 0],
        [1, 0.36],
        [0.66, 0.36],
        [0.66, 1],
        [0.34, 1],
        [0.34, 0.36],
        [0, 0.36],
      ])
        x.lineTo(a * w, b * h);
      x.fill();
    },
    [9.35, 0.003, -12.4],
    FLAT,
    { cut: true },
  );
  // люк
  k.cyl('iron', [0.27, 0.27, 0.012, 24], [9.4, -0.006, -9.9], { cast: false });
  k.ring('dark', 0.2, 0.012, [9.4, 0.006, -9.9], { rot: FLAT, cast: false });
}
