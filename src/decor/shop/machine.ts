// Окрестности станка: инструментальная тележка, доска смены, огнетушитель, окалина под столом, ящик с соплами.
import * as THREE from 'three';
import type { Ctx } from '../../core/types';
import { AT, CRANE, MACHINE } from '../../core/layout';
import { Bits, FONT, INK, hop, once, plate, rows, sway, tap } from './bits';
import { onto, serial, served, stick, worn } from './wear';
import { gloves, laserSign } from './utility';

export function buildMachine(ctx: Ctx) {
  const k = Bits.area(ctx, 'machine', 37);
  cart(k, ctx);
  board(k, ctx);
  dross(k, ctx);
  names(k);
  // огнетушитель у пульта на красном квадрате
  k.sign(
    0.42,
    0.42,
    (x, w, h) => {
      x.strokeStyle = INK.vermil;
      x.lineWidth = w * 0.12;
      x.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    },
    [3.38, 0.004, -0.1],
    [-Math.PI / 2, 0, 0],
    { cut: true },
  );
  const post = k.at([3.38, 0, -0.1], 0.4);
  post.box('dark', [0.2, 0.02, 0.2], [0, 0, -0.06], { r: 0.006 });
  post.box('vermil', [0.045, 0.78, 0.03], [0, 0.01, -0.118], { r: 0.008 });
  post.put('extinguisher', [0, 0.12, 0]);
  tap(ctx, {
    id: 'ext_machine',
    obj: k.hit([0.34, 0.7, 0.34], [3.38, 0.35, -0.1]),
    label: 'Огнетушитель',
    card: 'fire',
    say: 'Углекислотный. За всю историю цеха им остудили один арбуз.',
    onTap: play => play('extinguisher', { gain: 0.6 }),
  });
}

function cart(k: Bits, ctx: Ctx) {
  const x = -0.95,
    z = 1.0,
    ry = 0.12;
  // выдвижные ящики облезли там, где их тянут за ручку
  worn(
    k,
    k.put('tool_cart', [x, 0, z], ry),
    'vermil',
    [
      [0.2, 0.24],
      [-0.05, 0.4],
    ],
    0.11,
  );
  // перчатки на борту тележки
  const g = k.at([x + 0.26, 0.885, z + 0.235], ry, true);
  gloves(g, 'yellow');
  tap(ctx, {
    id: 'tool_cart',
    obj: k.hit([0.85, 1.4, 0.55], [x, 0.7, z]),
    label: 'Инструмент наладчика',
    card: 'nozzle',
    say: 'Сопла по размеру: 1, 1,5, 2 и 3 миллиметра. Терять нельзя, ронять тоже.',
    onTap: play => {
      play('nozzle');
      void once(g.root, 1, q => (g.root.rotation.x = -Math.abs(sway(q, 0.5, 2))));
    },
  });
  const b = k.at([x - 0.68, 0, z + 0.1], -0.25, true);
  plate(b.put('toolbox', [0, 0, 0]), k, [0.13, 0.05], [0, 0.09, 0.113], 'НАЛАДКА', { size: 0.8 });
  tap(ctx, {
    id: 'toolbox',
    obj: k.hit([0.56, 0.34, 0.34], [x - 0.68, 0.15, z + 0.1]),
    label: 'Ящик с ключами',
    say: 'Ключ на десять опять ушёл в отпуск. Остальные на месте.',
    onTap: play => {
      play('clank', { rate: 1.4 });
      void once(b.root, 0.6, q => (b.root.position.y = hop(q, 0.08)));
    },
  });
}

/** Таблички на неподвижном корпусе станка, шлифовального станка и колонне крана: сами модели ставит аниматор. */
function names(k: Bits) {
  const c = MACHINE.cabin,
    [dx, , dz] = AT.deburr;
  k.sign(0.88, 0.18, rows([['ЛУЧ-7 · ВОЛОКОННЫЙ · 6 кВт', 0.62, INK.paper]], { bg: INK.deep }), [c.x + 0.42, 0.62, c.z + 1.247]);
  k.sign(
    0.14,
    0.09,
    rows(
      [
        ['КЛАСС 1', 0.4],
        ['кожух закрыт', 0.24],
      ],
      { bg: INK.paper },
    ),
    [c.x + 2.04, 0.34, c.z + 1.243],
  );
  k.sign(0.095, 0.095, laserSign, [c.x + 2.04, 0.55, c.z + 1.242]);
  // дверцы обслуживания: сколы у замков, наклейки механика, заводские номера
  const mark = { key: 'обслужено', ppm: 600 };
  onto(k, 'cabin', [c.x, 0, c.z], g => {
    worn(k, g, 'ivory', [
      [-0.88, 0.47],
      [-0.7, 0.47],
    ]);
    stick(k, g, 'z', [-1.25, 0.62], [0.2, 0.1], served('апрель'), mark);
    stick(k, g, 'z', [-0.4, 0.62], [0.2, 0.08], serial('ЛУЧ-7 · СТАНОК', '№ 0024'), { ppm: 600 });
  });
  onto(k, 'deburr', AT.deburr, g => {
    worn(k, g, 'ivory', [
      [-0.11, 0.43],
      [0.59, 0.43],
    ]);
    stick(k, g, 'z', [-0.48, 0.56], [0.2, 0.1], served('апрель'), mark);
    stick(k, g, 'z', [0.25, 0.58], [0.2, 0.08], serial('ГЛАДЬ-1300', '№ 0311'), { ppm: 600 });
  });
  // крышка наклонена на 43°
  const a = (43 * Math.PI) / 180;
  k.sign(
    0.4,
    0.09,
    rows([['ГЛАДЬ-1300 · ГРАТ ДОЛОЙ', 0.62]], { bg: INK.paper }),
    [dx + 0.2, 1.25 + 0.003 * Math.sin(a), dz + 0.505 + 0.003 * Math.cos(a)],
    [-a, 0, 0],
  );
  k.sign(
    0.19,
    0.13,
    rows(
      [
        ['500 кг', 0.5, INK.vermil],
        ['под грузом не стоять', 0.17],
      ],
      { bg: INK.paper },
    ),
    [CRANE.x, 2.35, CRANE.z + 0.188],
  );
}

/** Доска смены на стойке: кто где стоит и что сегодня режем. */
function board(k: Bits, ctx: Ctx) {
  const b = k.at([5.0, 0, 0.55], -0.12);
  for (const s of [-1, 1]) {
    b.box('deep', [0.05, 1.55, 0.05], [s * 0.52, 0, 0], { r: 0.012 });
    b.box('deep', [0.06, 0.04, 0.5], [s * 0.52, 0, 0], { r: 0.012 });
  }
  b.box('wood', [1.12, 0.8, 0.04], [0, 0.72, 0], { r: 0.012 });
  b.sign(1.04, 0.72, shiftBoard, [0, 1.12, 0.022], undefined, { ppm: 480 });
  b.box('deep', [0.9, 0.025, 0.06], [0, 0.735, 0.045], { r: 0.006 });
  for (const [i, m] of (['vermil', 'blue', 'dark'] as const).entries())
    b.cyl(m, [0.009, 0.009, 0.1, 8], [-0.2 + i * 0.14, 0.77, 0.05], { axis: 'x' });
  tap(ctx, {
    id: 'shift_board',
    obj: b.hit([1.2, 1.55, 0.3], [0, 0.78, 0]),
    label: 'Доска смены',
    card: 'shift',
    say: 'Утром пять минут у доски — днём час без беготни.',
    onTap: play => play('pencil'),
  });
}
function shiftBoard(x: CanvasRenderingContext2D, w: number, h: number) {
  x.fillStyle = '#f7f5ec';
  x.fillRect(0, 0, w, h);
  x.fillStyle = INK.deep;
  x.fillRect(0, 0, w, h * 0.16);
  x.textBaseline = 'middle';
  x.fillStyle = INK.paper;
  x.font = `800 ${h * 0.11}px ${FONT}`;
  x.fillText('СМЕНА 08:00–17:00', w * 0.04, h * 0.085);
  x.textAlign = 'right';
  x.fillStyle = INK.yellow;
  x.fillText('ЛУЧ-7', w * 0.96, h * 0.085);
  const list: [string, string][] = [
    ['Технолог', 'раскрой'],
    ['Оператор', 'станок, газ'],
    ['Кладовщик', 'лист, лом'],
    ['Упаковка', 'до 16:00'],
    ['Кот Шайба', 'мыши'],
  ];
  x.font = `700 ${h * 0.085}px ${FONT}`;
  list.forEach(([a, b], i) => {
    const y = h * (0.25 + i * 0.115);
    x.textAlign = 'left';
    x.fillStyle = INK.dark;
    x.fillText(a, w * 0.05, y);
    x.fillStyle = '#2d5f9a';
    x.fillText(b, w * 0.34, y);
    x.fillStyle = 'rgba(44,74,64,.25)';
    x.fillRect(w * 0.04, y + h * 0.055, w * 0.58, 2);
  });
  // памятка пуска
  x.fillStyle = INK.vermil;
  x.font = `800 ${h * 0.075}px ${FONT}`;
  x.fillText('ПУСК', w * 0.68, h * 0.25);
  x.fillStyle = INK.dark;
  x.font = `600 ${h * 0.07}px ${FONT}`;
  ['1 рубильник', '2 чиллер', '3 вытяжка', '4 источник', '5 газ'].forEach((t, i) => x.fillText(t, w * 0.68, h * (0.345 + i * 0.09)));
  x.fillStyle = INK.green;
  x.fillRect(w * 0.04, h * 0.84, w * 0.92, h * 0.12);
  x.fillStyle = INK.paper;
  x.textAlign = 'center';
  x.font = `800 ${h * 0.085}px ${FONT}`;
  x.fillText('БЕЗ ТРАВМ 128 ДНЕЙ', w / 2, h * 0.905);
}

/** Окалина и мелкие высечки вокруг стола: пластинки одной сеткой. */
function dross(k: Bits, ctx: Ctx) {
  const list: { p: [number, number, number]; rot: [number, number, number]; s: [number, number, number] }[] = [],
    slugs: typeof list = [],
    n = ctx.quality.level ? 150 : 60,
    [ox, , oz] = MACHINE.out;
  for (let i = 0; i < n; i++) {
    // гуще у самого стола, реже к проходу
    const far = k.rnd() * k.rnd(),
      south = k.rnd() < 0.7,
      x = south ? ox - 1.7 + k.rnd() * 3.5 : ox - 1.55 - far * 0.6,
      z = south ? oz + 0.72 + far * 0.75 : oz - 0.8 + k.rnd() * 1.5;
    list.push({
      p: [x, 0.004, z],
      rot: [(k.rnd() - 0.5) * 0.3, k.rnd() * 6, (k.rnd() - 0.5) * 0.3],
      s: [0.4 + k.rnd() * 1.2, 1, 0.4 + k.rnd() * 0.9],
    });
  }
  for (let i = 0; i < 9; i++)
    slugs.push({
      p: [ox - 1.4 + k.rnd() * 2.9, 0.001, oz + 0.8 + k.rnd() * 0.45],
      rot: [0, k.rnd() * 6, 0],
      s: [0.7 + k.rnd() * 0.8, 1, 0.7 + k.rnd() * 0.8],
    });
  // обычные сетки: ядро прибавит их к железу и стали цеха, отдельных вызовов не будет
  for (const [mat, g, all] of [
    ['iron', new THREE.BoxGeometry(0.026, 0.004, 0.018), list],
    ['steel', new THREE.CylinderGeometry(0.022, 0.022, 0.008, 8).translate(0, 0.004, 0), slugs],
  ] as ['iron' | 'steel', THREE.BufferGeometry, typeof list][])
    for (const e of all) k.geo(mat, g, e.p, { rot: e.rot, cast: false }).scale.set(...e.s);
}
