// Окрестности станка: инструментальная тележка, доска смены, огнетушитель, окалина под столом, ящик с соплами.
import * as THREE from 'three';
import type { Ctx } from '../../core/types';
import { MACHINE } from '../../core/layout';
import { Bits, FONT, INK, hop, once, sway, rows } from './bits';
import { gloves } from './utility';

export function buildMachine(ctx: Ctx) {
  const k = Bits.area(ctx, 'machine', 37);
  cart(k, ctx);
  board(k, ctx);
  dross(k, ctx);
  // огнетушитель у пульта на красном квадрате
  k.sign(
    0.42,
    0.42,
    (x, w, h) => {
      x.strokeStyle = INK.vermil;
      x.lineWidth = w * 0.12;
      x.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    },
    [3.12, 0.004, 0.12],
    [-Math.PI / 2, 0, 0],
    { cut: true },
  );
  k.put('extinguisher', [3.12, 0, 0.12], 0.4);
  ctx.taps.add({
    id: 'ext_machine',
    obj: k.hit([0.34, 0.7, 0.34], [3.12, 0.35, 0.12]),
    label: 'Огнетушитель',
    card: 'fire',
    say: 'Углекислотный. За всю историю цеха им остудили один арбуз.',
    onTap: () => ctx.audio.play('extinguisher', { gain: 0.6 }),
  });
}

function cart(k: Bits, ctx: Ctx) {
  const x = -0.95,
    z = 1.0,
    ry = 0.12,
    top = 0.9;
  k.put('tool_cart', [x, 0, z], ry);
  const t = k.at([x, top, z], ry);
  // ящик с соплами: медные конусы в гнёздах
  t.box('plywood', [0.26, 0.035, 0.18], [-0.17, 0, 0.02], { r: 0.006 });
  for (let i = 0; i < 12; i++)
    t.cyl('copper', [0.007, 0.017, 0.034, 10], [-0.265 + (i % 4) * 0.063, 0.034, -0.035 + Math.floor(i / 4) * 0.055]);
  const mallet = t.at([0.17, 0.03, 0.02], [0, 0.7, 0], true);
  mallet.cyl('wood', [0.013, 0.016, 0.3, 10], [-0.15, 0, 0], { axis: 'x' });
  mallet.cyl('rubber', [0.038, 0.038, 0.12, 16], [0.15, 0, -0.06], { axis: 'z', r: 0.006 });
  ctx.taps.add({
    id: 'tool_cart',
    obj: k.hit([0.8, 1.05, 0.55], [x, 0.52, z]),
    label: 'Инструмент наладчика',
    card: 'nozzle',
    say: 'Сопла по размеру: 1, 1,5, 2 и 3 миллиметра. Терять нельзя, ронять тоже.',
    onTap: () => {
      ctx.audio.play('nozzle');
      void once(mallet.root, 0.6, q => {
        mallet.root.position.y = 0.03 + hop(q, 0.09);
        mallet.root.rotation.z = sway(q, 0.3, 1);
      });
    },
  });
  // перчатки на борту тележки
  gloves(k.at([x + 0.3, top - 0.02, z + 0.25], ry), 'yellow');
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
  ctx.taps.add({
    id: 'shift_board',
    obj: b.hit([1.2, 1.55, 0.3], [0, 0.78, 0]),
    label: 'Доска смены',
    card: 'shift',
    say: 'Утром пять минут у доски — днём час без беготни.',
    onTap: () => ctx.audio.play('pencil'),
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
  k.many('iron', new THREE.BoxGeometry(0.026, 0.004, 0.018), list, { cast: false });
  k.many('steel', new THREE.CylinderGeometry(0.022, 0.022, 0.008, 12).translate(0, 0.004, 0), slugs, { cast: false });
}
