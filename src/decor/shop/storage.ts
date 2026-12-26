// Склад листа и лом: поддон с пачкой, бирки марок, деловые остатки, цветной лом отдельно, стремянка, прокладки.
import * as THREE from 'three';
import type { Ctx, V3 } from '../../core/types';
import { AT } from '../../core/layout';
import { Bits, INK, front, once, rows, sway } from './bits';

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

  const [rx, , rz] = AT.rack;
  // номера ярусов на стойке: сам стеллаж ставит аниматор, высоту и плоскость берём с модели
  if (ctx.assets.has('rack')) {
    const g = ctx.assets.model('rack'),
      x = 1.6;
    for (let i = 0; i < 5; i++) {
      const c = g.getObjectByName('c' + i);
      if (!c) continue;
      const y = c.getWorldPosition(new THREE.Vector3()).y + 0.12;
      k.sign(0.11, 0.15, rows([[String(i + 1), 0.8]], { bg: INK.yellow }), [rx + x, y, rz + front(g, x, y, 0.95) + 0.006]);
    }
  }
  ctx.taps.add({
    id: 'rack',
    obj: k.hit([3.4, 2.1, 2], [rx, 1.05, rz]),
    label: 'Кассетный стеллаж',
    card: 'rack',
    say: 'Пять кассет, до трёх тонн в каждой. Чужую марку сюда не подмешивать!',
    onTap: () => ctx.audio.play('clank', { rate: 0.8 }),
  });
}

function pallet(k: Bits, ctx: Ctx) {
  const x = -10.9,
    z = 1.55;
  k.put('sheet_pallet', [x, 0, z]);
  tag(k, 'Ст3', '6 мм', [x - 0.6, 0.27, z + 0.78]);
  k.sign(0.5, 0.16, chalk('на четверг', '#f7f3e8'), [x + 0.55, 0.42, z + 0.35], [-Math.PI / 2, 0, 0.1], { cut: true });
  // прокладки между пачками
  for (let i = 0; i < 9; i++)
    k.box('wood', [1.1, 0.07, 0.09], [x - 0.35 + k.rnd() * 0.06, 0.07 * Math.floor(i / 3), z - 1.05 - (i % 3) * 0.13], {
      rot: [0, (k.rnd() - 0.5) * 0.08, 0],
    });
  ctx.taps.add({
    id: 'sheet_pallet',
    obj: k.hit([2.7, 0.5, 1.5], [x, 0.25, z]),
    label: 'Пачка листа',
    card: 'steel',
    say: 'Свежая сталь с завода, ещё в масле. Один лист весит как мотоцикл.',
    onTap: () => ctx.audio.play('sheetDown', { gain: 0.5 }),
  });
}

function offcuts(k: Bits, ctx: Ctx) {
  const [x, , z] = AT.offcuts;
  k.put('offcut_rack', [x, 0, z]);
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
    const b = k.at([-8.78, 0, 0.95 + i * 0.56], 0.12 * (i - 1), true);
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
      obj: k.hit([0.5, 0.5, 0.5], [-8.78, 0.25, 0.95 + i * 0.56]),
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
