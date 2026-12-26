// Южный ряд: разборка, шлифовка, упаковка. Середина рабочих поверхностей свободна: туда аниматор кладёт детали.
import * as THREE from 'three';
import type { Ctx, V3 } from '../../core/types';
import { AT } from '../../core/layout';
import { ORDERS } from '../../game/orders';
import { Bits, INK, hop, once, rows, sway } from './bits';
import { gloves } from './utility';
import { chalk, tag } from './storage';

export function buildFinish(ctx: Ctx) {
  const k = Bits.area(ctx, 'finish', 41);
  sort(k, ctx);
  deburr(k, ctx);
  pack(k, ctx);
  south(k, ctx);
}

/** Косынка: треугольник со скруглёнными углами и двумя отверстиями, лежит плашмя. */
function gusset(d: number) {
  const s = new THREE.Shape();
  s.moveTo(0.015, 0).lineTo(0.2, 0).quadraticCurveTo(0.215, 0, 0.215, 0.015).lineTo(0.215, 0.04).lineTo(0.04, 0.215);
  s.lineTo(0.015, 0.215).quadraticCurveTo(0, 0.215, 0, 0.2).lineTo(0, 0.015).quadraticCurveTo(0, 0, 0.015, 0);
  for (const [x, y] of [
    [0.045, 0.15],
    [0.15, 0.045],
  ])
    s.holes.push(new THREE.Path().absarc(x, y, 0.014, 0, Math.PI * 2, true));
  return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 5 }).rotateX(-Math.PI / 2).translate(-0.09, 0, 0.09);
}

function sort(k: Bits, ctx: Ctx) {
  const [x, top, z] = AT.sort;
  k.put('sort_table', [x, 0, z]);
  // киянка, маркер и перчатки по краям
  const m = k.at([x + 1.05, top + 0.04, z + 0.42], 2.5, true);
  m.cyl('wood', [0.015, 0.019, 0.34, 10], [-0.17, 0, 0], { axis: 'x' });
  m.cyl('rubber', [0.045, 0.045, 0.14, 18], [0.17, 0, -0.07], { axis: 'z', r: 0.008 });
  ctx.taps.add({
    id: 'mallet',
    obj: k.hit([0.5, 0.2, 0.4], [x + 1.05, top + 0.08, z + 0.42]),
    label: 'Киянка',
    card: 'joints',
    say: 'Один точный удар — и перемычка лопнула. Два удара — уже нервы.',
    onTap: () => {
      ctx.audio.play('knock');
      void once(m.root, 0.6, q => {
        m.root.rotation.z = q < 0.45 ? Math.sin((q / 0.45) * Math.PI) * 0.7 : 0;
        m.root.position.y = top + 0.04 + hop(q, 0.1);
      });
    },
  });
  gloves(k.at([x - 1.08, top + 0.015, z + 0.44], [-1.45, 0.5, 0]), 'leather');
  k.sign(0.72, 0.12, chalk('годные →', '#e9e5d4'), [x + 0.55, top + 0.004, z + 0.55], [-Math.PI / 2, 0, 0.02], { cut: true });
  k.sign(0.5, 0.12, chalk('← брак', '#e9e5d4'), [x - 0.5, top + 0.004, z + 0.55], [-Math.PI / 2, 0, -0.03], { cut: true });

  // тележка с готовыми косынками
  const cx = x - 2.15,
    cz = z + 0.25;
  k.put('parts_cart', [cx, 0, cz], 0.1);
  const c = k.at([cx, 0, cz], 0.1),
    g = gusset(0.009);
  for (const [i, n] of [7, 9, 5].entries())
    for (let j = 0; j < n; j++) c.geo('steel', g, [-0.27 + i * 0.27, 0.82 + j * 0.0105, 0.02], { rot: [0, (c.rnd() - 0.5) * 0.12 + (i === 1 ? Math.PI : 0), 0], cast: j === n - 1 });
  tag(c, 'КОСЫНКИ', '21 из 24', [0, 0.62, 0.312], [0, 0, 0.03], 0.3);
  ctx.taps.add({
    id: 'parts_cart',
    obj: k.hit([0.95, 1, 0.7], [cx, 0.5, cz]),
    label: 'Готовые косынки',
    card: 'cost',
    say: 'Двадцать одна косынка из двадцати четырёх. Три ещё спорят с ОТК.',
    onTap: () => ctx.audio.play('partDrop'),
  });
  // ведро для высечек
  const bx = x + 1.72,
    bz = z + 0.32;
  k.put('bin_waste', [bx, 0, bz]);
  ctx.taps.add({
    id: 'slugs',
    obj: k.hit([0.5, 0.8, 0.5], [bx, 0.4, bz]),
    label: 'Высечка',
    card: 'skeleton',
    say: 'Кружочки от отверстий. Из них выходят отличные шашки.',
    onTap: () => ctx.audio.play('slug'),
  });
}

function deburr(k: Bits, ctx: Ctx) {
  const [x, , z] = AT.deburr,
    sx = x + 1.62,
    sz = z - 0.35;
  // стойка с шлифовальными лентами
  k.cyl('dark', [0.17, 0.19, 0.03, 20], [sx, 0, sz], { r: 0.008 });
  k.cyl('zinc', [0.018, 0.018, 1.12, 10], [sx, 0.02, sz]);
  k.box('zinc', [0.5, 0.025, 0.025], [sx, 1.12, sz], { r: 0.008 });
  const belts = k.at([sx, 1.12, sz], 0, true);
  for (const [i, mat] of (['leather', 'woodDark', 'leather'] as const).entries()) {
    const w = 0.1,
      s = new THREE.Shape();
    s.absellipse(0, 0, 0.095, 0.27, 0, Math.PI * 2, false, 0);
    s.holes.push(new THREE.Path().absellipse(0, 0, 0.09, 0.265, 0, Math.PI * 2, true, 0));
    belts.geo(mat, new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 14 }), [-0.17 + i * 0.17, -0.25, -w / 2], { rot: [0, 0.12 * (i - 1), 0] });
  }
  k.sign(0.26, 0.13, rows([['P60 · P80 · P120', 0.34], ['беречь от воды', 0.24, INK.vermil]], { bg: INK.paper }), [sx, 1.215, sz + 0.016]);
  ctx.taps.add({
    id: 'belts',
    obj: k.hit([0.6, 1.25, 0.4], [sx, 0.65, sz]),
    label: 'Шлифовальные ленты',
    card: 'deburr',
    say: 'Крупная снимает грат, мелкая наводит красоту. Как наждак для великана.',
    onTap: () => {
      ctx.audio.play('paper');
      void once(belts.root, 1.1, q => (belts.root.rotation.x = sway(q, 0.3, 3)));
    },
  });
  // напольный вентилятор
  const fx = x + 1.55,
    fz = z + 1.45,
    fan = k.put('fan_floor', [fx, 0, fz], -2.6),
    bl = fan.getObjectByName('blades');
  if (bl) bl.userData.dynamic = true;
  ctx.taps.add({
    id: 'fan_floor',
    obj: k.hit([0.7, 0.8, 0.6], [fx, 0.4, fz]),
    label: 'Вентилятор',
    say: 'Сдувает жару с упаковки. Чертежи, увы, тоже.',
    onTap: () => {
      ctx.audio.play('whoosh');
      fanK = 1;
    },
  });
  spin = bl ? bl : null;
}
let spin: THREE.Object3D | null = null,
  fanK = 0;
/** Лопасти раскручиваются от касания и медленно останавливаются. */
export function updateFinish(dt: number) {
  if (fanK <= 0 || !spin) return;
  fanK = Math.max(0, fanK - dt * 0.16);
  spin.rotation.z += dt * 26 * Math.sqrt(fanK);
}

/** Наклейка заказа: получатель, груз, стрелки «верх». */
function orderLabel(i: number) {
  const o = ORDERS[i % ORDERS.length];
  return rows([['КОМУ: ' + o.who, 0.26], [o.what, 0.17, INK.blue], [`${o.n} шт · МИНИ-ЦЕХ`, 0.16, INK.vermil]], { bg: '#fbf8ee', edge: INK.dark });
}
export function stickBox(k: Bits, model: 'box_a' | 'box_b', p: V3, ry: number, i: number) {
  const g = k.put(model, p, ry),
    b = new THREE.Box3().setFromObject(g.children[0] ?? g),
    a = k.at(p, ry);
  g.updateMatrixWorld(true);
  // передняя грань в системе коробки
  const inv = g.matrixWorld.clone().invert(),
    q = new THREE.Box3();
  g.traverse(o => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.geometry.computeBoundingBox();
      q.union(m.geometry.boundingBox!.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld)));
    }
  });
  const h = q.max.y;
  a.sign(0.24, 0.12, orderLabel(i), [0.03, h * 0.5, q.max.z + 0.003]);
  return { g, h, b };
}

function pack(k: Bits, ctx: Ctx) {
  const [x, , z] = AT.pack;
  k.put('pack_table', [x, 0, z]);
  const top = 0.95;
  // бирки и коробка поменьше — на дальнем углу стола
  const roll = k.at([x + 0.6, top, z + 0.24], 0, true);
  roll.cyl('paper', [0.06, 0.06, 0.07, 20], [0, 0, 0]);
  roll.cyl('cardboard', [0.025, 0.025, 0.074, 12], [0, 0, 0]);
  k.sign(0.16, 0.09, rows([['ОСТОРОЖНО', 0.36, INK.paper], ['острые кромки', 0.24, INK.paper]], { bg: INK.vermil }), [x + 0.48, top + 0.003, z + 0.32], [-Math.PI / 2, 0, 0.3]);
  ctx.taps.add({
    id: 'pack_table',
    obj: k.hit([1.7, 1.15, 0.9], [x, 0.58, z]),
    label: 'Упаковка',
    say: 'Плёнка, картон, наклейка. Деталь без царапин стоит дороже детали с ними.',
    onTap: () => {
      ctx.audio.play('tape');
      void once(roll.root, 0.9, q => {
        roll.root.position.y = top + hop(q, 0.14);
        roll.root.rotation.y = q * Math.PI * 4;
      });
    },
  });
  // стопка плоского картона между ОТК и упаковкой
  for (let i = 0; i < 4; i++) k.put('box_flat', [x - 1.5, i * 0.115, z + 0.35 + (i % 2) * 0.02], (k.rnd() - 0.5) * 0.12);
}

function south(k: Bits, ctx: Ctx) {
  // коробки заказчиков на поддонах
  const stacks: [number, number, number][] = [
    [7.0, 6.35, 0.05],
    [8.75, 6.45, -0.08],
  ];
  stacks.forEach(([x, z, ry], n) => {
    k.put('pallet', [x, 0, z], ry);
    const b = k.at([x, 0.145, z], ry);
    const spots: [number, number][] = [
      [-0.32, 0.17],
      [0.2, 0.17],
      [-0.3, -0.2],
      [0.24, -0.2],
    ];
    spots.slice(0, n ? 3 : 4).forEach(([a, c], i) => stickBox(b, 'box_a', [a, 0, c], (b.rnd() - 0.5) * 0.1, n * 3 + i));
    stickBox(b, 'box_b', [n ? -0.25 : 0.05, 0.355, 0.1], 0.2 - n * 0.35, n * 3 + 4);
  });
  ctx.taps.add({
    id: 'boxes',
    obj: k.hit([1.4, 0.95, 1], [7.0, 0.47, 6.35]),
    label: 'Заказы на завтра',
    say: 'Снежинки, коты, шестерни. В одной коробке точно лежит чей-то праздник.',
    onTap: () => ctx.audio.play('boxClose'),
  });
  // бочка с маслом и канистры, метла, конусы
  k.put('barrel', [-6.35, 0, 6.45], 0.4);
  k.put('barrel', [-5.7, 0, 6.6], 1.2);
  k.sign(0.3, 0.15, rows([['МАСЛО И-20', 0.4], ['в редуктор крана', 0.22, INK.blue]], { bg: INK.paper }), [-6.35, 0.45, 6.75]);
  ctx.taps.add({
    id: 'oil',
    obj: k.hit([1.4, 0.95, 0.8], [-6, 0.47, 6.5]),
    label: 'Масло',
    say: 'Одна бочка для крана, вторая для разговоров с механиком.',
    onTap: () => ctx.audio.play('knock', { rate: 0.6 }),
  });
}
