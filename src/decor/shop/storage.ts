// Склад листа и лом: поддон с пачкой, бирки марок, деловые остатки, цветной лом отдельно, стремянка, прокладки.
import * as THREE from 'three';
import type { Ctx, V3 } from '../../core/types';
import { AT } from '../../core/layout';
import { Bits, INK, front, once, plate, rows, sway } from './bits';

/** Бирка марки металла: картонка на проволоке. */
export function tag(k: Bits, grade: string, size: string, p: V3, rot?: V3, w = 0.3) {
  k.sign(
    w,
    w * 0.5,
    rows(
      [
        [grade, 0.42],
        [size, 0.3, INK.vermil],
      ],
      { bg: '#ead9ae', edge: '#8a7a55', hole: true },
    ),
    p,
    rot,
  );
}
/** Меловая или маркерная надпись без фона. */
export const chalk = (text: string, color = '#f2efe4') => rows([[text, 0.7, color]]);

export function buildStorage(ctx: Ctx) {
  const k = Bits.area(ctx, 'storage', 23);
  pallet(k, ctx);
  offcuts(k, ctx);
  scrap(k, ctx);
  westWall(k, ctx);
  strap(k, ctx);

  const [rx, , rz] = AT.rack;
  // номера ярусов на стойке: сам стеллаж ставит аниматор, высоту и плоскость берём с модели
  if (ctx.assets.has('rack')) {
    const g = ctx.assets.model('rack'),
      x = 1.55;
    for (let i = 0; i < 5; i++) {
      const c = g.getObjectByName('c' + i);
      if (!c) continue;
      const y = c.getWorldPosition(new THREE.Vector3()).y + 0.12;
      k.sign(0.085, 0.14, rows([[String(i + 1), 0.8]], { bg: INK.yellow }), [rx + x, y, rz + front(g, x, y, 0.95) + 0.006]);
    }
  }
}

function pallet(k: Bits, ctx: Ctx) {
  // вдоль стены: полоса погрузчика и проход кладовщика остаются свободными
  const x = -11.25,
    z = 1.35,
    b = k.at([x, 0, z], Math.PI / 2);
  b.put('sheet_pallet', [0, 0, 0]);
  tag(b, 'Ст3', '6 мм', [0.95, 0.2, 0.735]);
  tag(k, 'Ст3', '6 мм', [x + 0.35, 0.19, z + 1.415]);
  k.sign(0.62, 0.18, chalk('на четверг', '#2d4f7c'), [x + 0.1, 0.266, z + 0.55], [-Math.PI / 2, 0, 0.1], { cut: true });
  // прокладки между пачками
  for (let i = 0; i < 7; i++)
    k.box('wood', [0.09, 0.07, 1.1], [-12.42 + (i % 3) * 0.13, 0.07 * Math.floor(i / 3), 0.55 + k.rnd() * 0.06], {
      rot: [0, (k.rnd() - 0.5) * 0.08, 0],
    });
  ctx.taps.add({
    id: 'sheet_pallet',
    obj: b.hit([2.8, 0.5, 1.45], [0, 0.25, 0]),
    label: 'Пачка листа',
    card: 'steel',
    say: 'Свежая сталь с завода, ещё в масле. Один лист весит как мотоцикл.',
    onTap: () => ctx.audio.play('sheetDown', { gain: 0.5 }),
  });
}

function offcuts(k: Bits, ctx: Ctx) {
  const [x, , z] = AT.offcuts;
  const g = k.put('offcut_rack', [x, 0, z]);
  ['Ст3', 'Ст3', 'AISI 304', 'АМг3', 'Л63', 'М1', '08пс'].forEach((t, i) =>
    plate(g, k, [0.15, 0.07], [-0.66 + i * 0.22, 0.075, 0.33], t, { size: 0.8 }),
  );
  tag(k, 'AISI 304', '2 мм', [x - 0.45, 0.98, z + 0.36], [0, 0, 0.06], 0.26);
  tag(k, 'Л63', '2 мм', [x, 0.92, z + 0.36], [0, 0, -0.05], 0.22);
  tag(k, 'М1', '3 мм', [x + 0.45, 1.0, z + 0.36], [0, 0, 0.04], 0.22);
  ctx.taps.add({
    id: 'offcuts',
    obj: k.hit([1.7, 1.5, 0.8], [x, 0.75, z]),
    label: 'Деловые остатки',
    card: 'nesting',
    say: 'Обрезок больше ладони — ещё не лом. Половина проб режется из этих.',
    onTap: () => ctx.audio.play('clank', { rate: 1.3 }),
  });
}

function scrap(k: Bits, ctx: Ctx) {
  const [x, , z] = AT.scrap;
  // контейнер ставит аниматор, он неподвижен: надпись на его табличке
  k.sign(0.84, 0.18, rows([['ЛОМ · СТАЛЬ', 0.7, INK.vermil]], { bg: INK.paper }), [x, 0.33, z + 0.746], [-0.044, 0, 0]);
  ctx.taps.add({
    id: 'scrap',
    obj: k.hit([3.05, 0.6, 1.55], [x, 0.3, z]),
    label: 'Контейнер лома',
    card: 'skeleton',
    say: 'Каркасы едут на переплавку и вернутся листом. Металл бессмертен.',
    onTap: () => ctx.audio.play('scrap', { gain: 0.6 }),
  });
  // цветной лом отдельно: по ведру на металл
  const bins: [string, 'yellow' | 'vermil' | 'blue', 'brass' | 'copper' | 'alu', string][] = [
    ['ЛАТУНЬ', 'yellow', 'brass', 'Латунь дороже стали в десять раз. Её обрезки считают поштучно.'],
    ['МЕДЬ', 'vermil', 'copper', 'Медная стружка: пахнет монетами и стоит почти так же.'],
    ['АЛЮМИНИЙ', 'blue', 'alu', 'Алюминий не магнитится, поэтому сортирую глазами и руками.'],
  ];
  bins.forEach(([name, paint, metal, say], i) => {
    const b = k.at([-8.05 + i * 0.56, 0, 0.13], 0.12 * (i - 1), true);
    b.cyl(paint, [0.21, 0.165, 0.4, 20], [0, 0, 0], { r: 0.012 });
    b.ring('zinc', 0.212, 0.009, [0, 0.395, 0], { rot: [Math.PI / 2, 0, 0], seg: 20 });
    b.disc(metal, 0.19, [0, 0.36, 0], { rot: [-Math.PI / 2, 0, 0], seg: 16 });
    for (let j = 0; j < 14; j++) {
      const a = b.rnd() * 6.28,
        r = Math.sqrt(b.rnd()) * 0.15;
      b.box(metal, [0.05 + b.rnd() * 0.1, 0.006, 0.02 + b.rnd() * 0.04], [Math.cos(a) * r, 0.37 + b.rnd() * 0.035, Math.sin(a) * r], {
        rot: [b.rnd() - 0.5, b.rnd() * 3, (b.rnd() - 0.5) * 1.2],
        cast: false,
      });
    }
    b.sign(0.24, 0.1, rows([[name, 0.6]], { bg: INK.paper }), [0, 0.22, 0.2], [-0.11, 0, 0]);
    ctx.taps.add({
      id: 'bin_' + metal,
      obj: k.hit([0.5, 0.5, 0.5], [-8.05 + i * 0.56, 0.25, 0.13]),
      label: 'Лом: ' + name.toLowerCase(),
      card: metal,
      say,
      onTap: () => {
        ctx.audio.play('slug', { rate: 1.1 + i * 0.12 });
        void once(b.root, 0.7, q => (b.root.rotation.z = sway(q, 0.13, 3)));
      },
    });
  });
}

function westWall(k: Bits, ctx: Ctx) {
  // стремянка у стены за стеллажом
  const lx = -12.5,
    lz = -3.1;
  k.put('ladder', [lx, 0, lz], Math.PI / 2 - 0.25);
  ctx.taps.add({
    id: 'ladder',
    obj: k.hit([0.8, 1.9, 0.8], [lx, 0.9, lz]),
    label: 'Стремянка',
    say: 'Выше третьей ступени только вдвоём. Кот Шайба правил не читал.',
    onTap: () => ctx.audio.play('knock'),
  });
  // длинные обрезки у стены под окном
  const mats = ['steel', 'inox', 'steel', 'brass'] as const;
  for (let i = 0; i < 4; i++) {
    const h = 1.15 - i * 0.17,
      tilt = 0.12 + i * 0.03;
    k.box(mats[i], [0.012, h, 1.5 - i * 0.22], [-12.84 + i * 0.05, 0.005, -0.9 + i * 0.12], { rot: [0, 0, tilt] });
  }
  k.box('wood', [0.09, 0.07, 1.6], [-12.62, 0, -0.9]);
}

/** Пустые поддоны и бухта упаковочной ленты у южного края, рядом с остатками. */
function strap(k: Bits, ctx: Ctx) {
  const x = -7.75,
    z = 6.85;
  for (let i = 0; i < 2; i++) k.put('pallet', [x, i * 0.143, z], i * 0.07 - 0.03);
  const c = k.at([x + 0.18, 0.289, z], 0, true);
  c.cyl('cardboard', [0.13, 0.13, 0.1, 20], [0, 0, 0]);
  for (let i = 0; i < 4; i++) c.ring('steel', 0.16 + i * 0.022, 0.012, [0, 0.022 + i * 0.012, 0], { rot: [Math.PI / 2, 0, 0], seg: 24 });
  c.ring('steel', 0.2, 0.03, [0, 0.032, 0], { rot: [Math.PI / 2, 0, 0], seg: 24 });
  c.ring('steel', 0.2, 0.03, [0, 0.07, 0], { rot: [Math.PI / 2, 0, 0], seg: 24 });
  ctx.taps.add({
    id: 'strap',
    obj: k.hit([1.25, 0.5, 0.85], [x, 0.24, z]),
    label: 'Бухта стальной ленты',
    say: 'Ею стягивают пачки листа. Режу только в очках: лента любит выстрелить.',
    onTap: () => {
      ctx.audio.play('clank', { rate: 1.5, gain: 0.7 });
      void once(c.root, 0.9, q => (c.root.rotation.y = sway(q, 0.7, 2)));
    },
  });
}
