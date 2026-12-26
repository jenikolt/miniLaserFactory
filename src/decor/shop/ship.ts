// Отгрузка: рольганг до ворот, весы, поддоны, рохля, столбики у ворот.
import type { Ctx } from '../../core/types';
import { AT, GATE } from '../../core/layout';
import { Bits, INK, once, rows, sway } from './bits';
import { stickBox } from './finish';

export function buildShip(ctx: Ctx) {
  const k = Bits.area(ctx, 'ship', 53),
    x = AT.crate[0];
  // рольганг: секции по 1.5 м от приёмного конца до ворот
  for (let i = 0; i < 7; i++) k.put('conveyor_seg', [x, 0, 1.85 - i * 1.5]);
  k.box('vermil', [1.24, 0.2, 0.07], [x, 0.56, 2.64], { r: 0.02 });
  k.sign(0.8, 0.13, rows([['ВЕС ДО 300 КГ', 0.62, INK.paper]], { bg: INK.vermil }), [x, 0.66, 2.678]);
  ctx.taps.add({
    id: 'conveyor',
    obj: k.hit([1.25, 0.66, 7.6], [x, 0.33, -3.2]),
    label: 'Рольганг',
    say: 'Ролики без мотора: ящик толкают рукой, дальше помогает лёгкий уклон.',
    onTap: () => ctx.audio.play('slug', { rate: 0.7 }),
  });
  for (const s of [-1, 1]) k.put('bollard', [GATE.x + s * (GATE.w / 2 + 0.22), 0, GATE.z + 0.75]);

  scale(k, ctx);
  yard(k, ctx);
}

/** Напольные весы: масса заказа идёт в накладную. */
function scale(k: Bits, ctx: Ctx) {
  const x = 9.82,
    z = -0.35,
    s = k.at([x, 0, z], 0);
  s.box('deep', [0.92, 0.07, 0.92], [0, 0, 0], { r: 0.02 });
  s.box('zinc', [0.82, 0.02, 0.82], [0, 0.066, 0], { r: 0.006 });
  s.box('deep', [0.07, 0.95, 0.07], [-0.36, 0.03, -0.5], { r: 0.016 });
  const h = s.at([-0.36, 0.98, -0.47], [-0.35, 0, 0]);
  h.box('ivory', [0.32, 0.2, 0.08], [0, 0, 0], { r: 0.02 });
  h.sign(0.25, 0.1, rows([['148,6 кг', 0.66, '#8df0b0']], { bg: '#10241c' }), [0, 0.12, 0.0415], undefined, { glow: true });
  // коробка на весах
  const c = s.at([0.03, 0.087, 0.03], 0, true);
  stickBox(c, 'box_a', [0, 0, 0], 0.12, 5);
  ctx.taps.add({
    id: 'scale',
    obj: s.hit([1, 1.2, 1.1], [0, 0.6, 0]),
    label: 'Весы',
    card: 'cost',
    say: 'Металл продают по весу, работу — по метрам реза. В счёте есть и то и другое.',
    onTap: () => {
      ctx.audio.play('beep');
      void once(c.root, 0.6, q => (c.root.position.y = 0.087 - Math.abs(sway(q, 0.018, 3))));
    },
  });
}

function yard(k: Bits, ctx: Ctx) {
  // стопка пустых поддонов у стены конторы
  for (let i = 0; i < 6; i++) k.put('pallet', [9.86, i * 0.145, -6.55], Math.PI / 2 + (k.rnd() - 0.5) * 0.07);
  ctx.taps.add({
    id: 'pallets',
    obj: k.hit([0.95, 0.95, 1.3], [9.86, 0.45, -6.55]),
    label: 'Пустые поддоны',
    say: 'Тоже ходят по кругу: уезжают с заказом, возвращаются с листом.',
    onTap: () => ctx.audio.play('knock', { rate: 0.8 }),
  });
  k.put('pallet_boxes', [9.86, 0, -4.75], Math.PI / 2);
  // рохля и груз у начала рольганга
  k.put('pallet_boxes', [10.9, 0, 6.1], 0.06);
  const j = k.put('pallet_jack', [12.3, 0, 4.6], 0.18);
  const h = j.getObjectByName('handle');
  if (h) h.userData.dynamic = true;
  ctx.taps.add({
    id: 'pallet_jack',
    obj: k.hit([0.7, 1.15, 1.5], [12.3, 0.57, 4.6]),
    label: 'Рохля',
    say: 'Две тонны поднимаю одной рукой. Секрет — гидравлика и завтрак.',
    onTap: () => {
      ctx.audio.play('gasPuff', { rate: 0.7 });
      if (h) void once(h, 1.6, q => (h.rotation.x = Math.abs(Math.sin(q * Math.PI * 2)) * 0.5));
    },
  });
  for (const [cx, cz] of [
    [12.45, 2.2],
    [12.5, 1.55],
  ])
    k.put('cone', [cx, 0, cz]);
}
