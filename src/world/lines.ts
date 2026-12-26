// Эстакада: что и откуда приходит в станок. Вытяжка → фильтр → улица, газы от рампы, криоцилиндра и компрессора,
// оптика от источника, питание от шкафа, вода от чиллера в напольном канале. Каждая линия своего цвета, с подписью и стрелкой.
import * as THREE from 'three';
import { AT, HALL, MACHINE, type V3 } from '../core/layout';
import type { Ctx, MatName } from '../core/types';
import { TRENCH } from './base';
import { COLS } from './walls';
import { bendPath, cylGeo, FONT, INK, Kit, type Draw } from './kit';
import { tread } from './surfaces';

/** Мост от стены к станку: середина по x, передняя стойка по z. Просвет между источником и чиллером виден из позы utility. */
const BRIDGE = { x: 0.17, z: -3.3 } as const;
/** Стояк вытяжки: в просвете между шкафом и источником. */
const DUCT = { x: -1.45, z: -3.2, y: 3.13, wall: -7.18, r: 0.165 } as const;
const REAR = MACHINE.cabin.z - MACHINE.cabin.d / 2;
const LANE = { z: -7.24, air: 2.82, o2: 2.7, n2: 2.58, tray: 2.34 } as const;

/** Наклейка-указатель: плашка со стрелкой в сторону потока. */
const flow =
  (text: string, bg: string, fg: string, dir: 1 | -1): Draw =>
  (x, w, h) => {
    const t = h * 0.55;
    x.fillStyle = bg;
    x.beginPath();
    if (dir > 0)
      for (const [a, b] of [
        [0, 0],
        [w - t, 0],
        [w, h / 2],
        [w - t, h],
        [0, h],
      ])
        x.lineTo(a, b);
    else
      for (const [a, b] of [
        [t, 0],
        [w, 0],
        [w, h],
        [t, h],
        [0, h / 2],
      ])
        x.lineTo(a, b);
    x.fill();
    x.fillStyle = fg;
    x.textAlign = 'center';
    let px = h * 0.78;
    x.font = `800 ${px}px ${FONT}`;
    const wide = x.measureText(text).width,
      room = w - t * 1.7;
    if (wide > room) x.font = `800 ${(px *= room / wide)}px ${FONT}`;
    x.fillText(text, w / 2 - dir * t * 0.35, h / 2 + px * 0.35);
  };

export function buildLines(ctx: Ctx) {
  const k = new Kit(ctx, ctx.group('utility'));
  brackets(k);
  extraction(ctx, k);
  gases(ctx, k);
  trays(ctx, k);
  portal(k);
  water(ctx, k);
  return warning(ctx, k);
}

/** Кронштейны на колоннах и между ними. */
function brackets(k: Kit) {
  const z0 = HALL.z0;
  for (const x of [-11.6, COLS.back[0], -8.7, -7.35, -5.75, COLS.back[1], -2.2, -0.75]) {
    k.box('deep', [0.045, 0.045, 0.5], [x, 2.9, z0 + 0.25]);
    k.box('deep', [0.045, 0.62, 0.04], [x, 2.3, z0 + 0.03]);
    k.box('deep', [0.035, 0.035, 0.52], [x, 2.69, z0 + 0.24], { rot: [-0.72, 0, 0] });
  }
}

/** Труба с фланцами: кольца через каждые step метров прямых участков. */
function duct(k: Kit, pts: V3[], r: number, step = 0.95) {
  k.pipe('zinc', pts, r, { bend: r * 1.9, seg: 24 });
  const path = bendPath(pts, r * 1.9),
    rings: { p: V3; rot: V3 }[] = [],
    g = cylGeo(r + 0.022, r + 0.022, 0.03, 24).translate(0, -0.015, 0),
    up = new THREE.Vector3(0, 1, 0),
    q = new THREE.Quaternion(),
    e = new THREE.Euler();
  for (let i = 0; i + 1 < path.length; i++) {
    const a = path[i],
      d = path[i + 1].clone().sub(a),
      l = d.length();
    if (l < 0.3) continue;
    e.setFromQuaternion(q.setFromUnitVectors(up, d.normalize()));
    const n = Math.max(1, Math.round(l / step));
    for (let j = 0; j <= n; j++) {
      const p = a.clone().addScaledVector(d, (l * j) / n);
      rings.push({ p: [p.x, p.y, p.z], rot: [e.x, e.y, e.z] });
    }
  }
  for (const o of rings) k.geo('steel', g, o.p, { rot: o.rot, cast: false });
}

function extraction(ctx: Ctx, k: Kit) {
  const { x, z, y, wall, r } = DUCT,
    [fx, , fz] = AT.filter;
  // зонт под столом → стояк → над проходом → вдоль стены → вход фильтра
  k.box('zinc', [0.72, 0.42, 0.16], [x, 0.2, REAR - 0.06], { r: 0.02 });
  k.shape(
    'zinc',
    [
      [-0.34, 0.2],
      [0.34, 0.2],
      [0.15, -0.2],
      [-0.15, -0.2],
    ],
    0.34,
    [x, 0.41, REAR - 0.31],
    { rot: [-Math.PI / 2, 0, 0], r: 0.01 },
  );
  duct(
    k,
    [
      [x, 0.41, REAR - 0.3],
      [x, 0.41, z],
      [x, y, z],
      [x, y, wall],
      [fx + 0.3, y, wall],
      [fx + 0.3, y, fz],
      [fx + 0.3, 2.12, fz],
    ],
    r,
  );
  k.box('dark', [0.42, 0.03, 0.42], [x, 0, z]); // опора стояка
  k.cyl('dark', [0.03, 0.03, 0.24], [x, 0.02, z]);
  // ревизионный люк и заслонка
  k.box('steel', [0.2, 0.26, 0.05], [x, 1.35, z + r - 0.01], { r: 0.012 });
  for (const s of [-1, 1]) k.cyl('yellow', [0.014, 0.014, 0.02, 8], [x + s * 0.07, 1.48, z + r + 0.035], { axis: 'z', cast: false });
  k.sign(0.86, 0.15, flow('ДЫМ И ПЫЛЬ', INK.paper, INK.dark, -1), [-3.35, y, wall + r + 0.012], undefined, { cut: true });
  k.sign(0.86, 0.15, flow('ДЫМ И ПЫЛЬ', INK.paper, INK.dark, -1), [-8.1, y, wall + r + 0.012], undefined, { cut: true });
  k.sign(0.7, 0.15, flow('В ФИЛЬТР', INK.paper, INK.dark, 1), [x + r + 0.012, y, -5.1], [0, Math.PI / 2, 0], { cut: true });
  // чистый воздух: из фильтра сквозь стену на улицу, труба с колпаком выше среза стены
  const ox = fx - 0.42,
    out = HALL.z0 - 0.75;
  duct(
    k,
    [
      [ox, 2.12, fz - 0.2],
      [ox, 2.92, fz - 0.2],
      [ox, 2.92, out],
      [ox, 5.35, out],
    ],
    0.14,
  );
  k.cyl('dark', [0.21, 0.21, 0.04], [ox, 2.92, HALL.z0 + 0.0], { axis: 'z' });
  k.cyl('zinc', [0.02, 0.3, 0.16, 24], [ox, 5.5, out]);
  for (let i = 0; i < 3; i++)
    k.box('steel', [0.02, 0.2, 0.02], [ox + Math.cos(i * 2.1) * 0.13, 5.32, out + Math.sin(i * 2.1) * 0.13], { cast: false });
  const hit = k.group([0, 0, 0], [0, 0, 0], true),
    h = new Kit(ctx, hit);
  h.hit([x - fx, 0.4, 0.4], [(x + fx) / 2, y, wall]);
  h.hit([0.4, y, 0.4], [x, y / 2, z]);
  h.hit([0.4, 0.4, z - wall], [x, y, (z + wall) / 2]);
  ctx.taps.add({
    id: 'w:duct',
    obj: hit,
    label: 'Воздуховод вытяжки',
    say: 'Дым забираем прямо под столом: через фильтр он выходит на улицу чистым.',
    card: 'fume',
    onTap: () => ctx.audio.play('knock', { pos: new THREE.Vector3(x, y, z) }),
  });
}

function gases(ctx: Ctx, k: Kit) {
  const { x, z } = BRIDGE,
    r = 0.03,
    list: {
      id: string;
      m: MatName;
      from: V3;
      y: number;
      dx: number;
      dz: number;
      low: number;
      text: string;
      bg: string;
      fg: string;
      at: number;
      say: string;
      card: string;
    }[] = [
      {
        id: 'air',
        m: 'white',
        from: [AT.compressor[0] + 0.55, 1.2, -6.85],
        y: LANE.air,
        dx: 0.46,
        dz: 0.12,
        low: 0.7,
        text: 'ВОЗДУХ',
        bg: INK.paper,
        fg: INK.dark,
        at: -6.95,
        say: 'Сжатый воздух: осушен, очищен, почти даром. Для тонкого листа хватает.',
        card: 'air-cut',
      },
      {
        id: 'o2',
        m: 'blue',
        from: [AT.oxygen[0] + 0.5, 1.45, -6.95],
        y: LANE.o2,
        dx: 0.46,
        dz: 0,
        low: 0.56,
        text: 'КИСЛОРОД',
        bg: INK.blue,
        fg: INK.paper,
        at: -5.0,
        say: 'Голубая труба — кислород. Маслу рядом с ней не место.',
        card: 'oxygen',
      },
      {
        id: 'n2',
        m: 'dark',
        from: [AT.nitrogen[0] + 0.2, 1.7, -6.95],
        y: LANE.n2,
        dx: 0.46,
        dz: -0.12,
        low: 0.42,
        text: 'АЗОТ',
        bg: INK.dark,
        fg: INK.yellow,
        at: -3.4,
        say: 'Чёрная труба — азот. Не горит и другим не даёт.',
        card: 'nitrogen',
      },
    ];
  for (const g of list) {
    const bx = x + g.dx - 0.06,
      bz = z + 0.16 + g.dz;
    k.pipe(
      g.m,
      [
        g.from,
        [g.from[0], g.from[1], LANE.z],
        [g.from[0], g.y, LANE.z],
        [bx, g.y, LANE.z],
        [bx, g.y, bz],
        [bx, g.low, bz],
        [bx, g.low, REAR + 0.02],
      ],
      r,
      { bend: 0.075, seg: 10 },
    );
    k.sign(0.62, 0.105, flow(g.text, g.bg, g.fg, 1), [g.at, g.y, LANE.z + r + 0.006], undefined, { cut: true });
    k.sign(0.62, 0.105, flow(g.text, g.bg, g.fg, 1), [g.at + 4.0 - (g.id === 'n2' ? 1.1 : 0.4), g.y, LANE.z + r + 0.006], undefined, {
      cut: true,
    });
    k.sign(0.62, 0.105, flow(g.text, g.bg, g.fg, -1), [bx + r + 0.006, g.y, -4.7], [0, Math.PI / 2, 0], { cut: true });
    // хомуты, вентиль у станка
    for (const cx of [-7.35, -5.75, COLS.back[1], -2.2, -0.75])
      if (cx > g.from[0] + 0.2) k.cyl('zinc', [r + 0.012, r + 0.012, 0.03, 12], [cx - 0.015, g.y, LANE.z], { axis: 'x', cast: false });
    k.cyl('brass', [0.045, 0.045, 0.09, 12], [bx, g.low, REAR - 0.36], { axis: 'z', cast: false });
    k.box(g.id === 'n2' ? 'yellow' : 'vermil', [0.022, 0.02, 0.17], [bx, g.low + 0.05, REAR - 0.32], { r: 0.006 });
    const hit = k.group([0, 0, 0], [0, 0, 0], true),
      h = new Kit(ctx, hit);
    h.hit([bx - g.from[0], 0.11, 0.14], [(bx + g.from[0]) / 2, g.y, LANE.z]);
    h.hit([0.14, 0.11, bz - LANE.z], [bx, g.y, (bz + LANE.z) / 2]);
    ctx.taps.add({
      id: 'w:pipe-' + g.id,
      obj: hit,
      label: g.text[0] + g.text.slice(1).toLowerCase(),
      say: g.say,
      card: g.card,
      onTap: () => ctx.audio.play('gasPuff', { pos: new THREE.Vector3(g.at, g.y, LANE.z), gain: 0.5 }),
    });
  }
}

/** Лотки: чёрное питание от шкафа и жёлтая оптика от источника. */
function trays(ctx: Ctx, k: Kit) {
  const { x, z } = BRIDGE,
    y = LANE.tray,
    zc = HALL.z0 + 0.2,
    a = AT.cabinet[0] - 0.35,
    tx = x - 0.12,
    half = 0.15;
  // лестничный лоток вдоль стены и по мосту
  const rail = (p: V3, s: V3) => k.box('zinc', s, p);
  rail([(a + tx + half) / 2, y, zc + half], [tx + half - a, 0.06, 0.012]);
  rail([(a + tx + half) / 2, y, zc - half], [tx + half - a, 0.06, 0.012]);
  rail([tx - half, y, (zc + z) / 2 + half / 2], [0.012, 0.06, z - zc - half]);
  rail([tx + half, y, (zc + z) / 2 - half / 2], [0.012, 0.06, z - zc + half]);
  const rungs: V3[] = [];
  for (let q = a + 0.12; q < tx - half; q += 0.24) rungs.push([q, y + 0.008, zc]);
  for (let q = zc + half + 0.1; q < z; q += 0.24) rungs.push([tx, y + 0.008, q]);
  for (const p of rungs) k.box('zinc', p[2] === zc ? [0.03, 0.012, half * 2] : [half * 2, 0.012, 0.03], p, { cast: false });
  // питание
  const cab = AT.cabinet;
  for (let i = 0; i < 3; i++) {
    const o = i * 0.045;
    k.pipe(
      'cable',
      [
        [cab[0] - 0.2 + i * 0.07, 2.0, cab[2] - 0.08],
        [cab[0] - 0.2 + i * 0.07, y + 0.04, cab[2] - 0.08],
        [cab[0] - 0.2 + i * 0.07, y + 0.04, zc - 0.1 + o],
        [tx - 0.11 + o, y + 0.04, zc - 0.1 + o],
        [tx - 0.11 + o, y + 0.04, z + 0.09 - o * 0.5],
        [tx - 0.11 + o, 0.3 + o, z + 0.09 - o * 0.5],
        [tx - 0.11 + o, 0.3 + o, REAR + 0.02],
      ],
      0.018,
      { bend: 0.08, seg: 7 },
    );
  }
  // оптика: из источника вверх, в лоток, по мосту в корпус станка. Радиус изгиба большой — стекло внутри
  const s = AT.source,
    fx = tx + 0.085,
    sx = s[0] + 0.45;
  k.pipe(
    'cableYellow',
    [
      [sx, 1.42, s[2] - 0.2],
      [sx, y + 0.05, s[2] - 0.2],
      [sx, y + 0.05, zc + 0.08],
      [fx, y + 0.05, zc + 0.08],
      [fx, y + 0.05, z + 0.2],
      [fx, 0.8, z + 0.2],
      [fx, 0.8, REAR + 0.02],
    ],
    0.034,
    { bend: 0.2, seg: 12 },
  );
  k.cyl('dark', [0.05, 0.05, 0.1, 16], [sx, 1.4, s[2] - 0.2]);
  k.cyl('dark', [0.055, 0.055, 0.08, 16], [fx, 0.8, REAR - 0.07], { axis: 'z' });
  k.sign(0.78, 0.13, flow('ОПТИКА · 6 кВт', INK.yellow, INK.dark, -1), [tx + half + 0.012, y + 0.02, -6.1], [0, Math.PI / 2, 0], {
    cut: true,
  });
  k.sign(0.62, 0.11, flow('ПИТАНИЕ 380 В', INK.vermil, INK.paper, 1), [-1.95, y + 0.03, zc + half + 0.012], undefined, { cut: true });
  // нижний торец моста: бирка на жёлтом кабеле видна спереди
  k.sign(0.3, 0.1, ['ЛУЧ ЗДЕСЬ', { bg: INK.yellow, fg: INK.dark }], [fx + 0.02, 1.5, z + 0.24]);
  const hit = k.group([0, 0, 0], [0, 0, 0], true),
    h = new Kit(ctx, hit);
  h.hit([0.3, 0.2, z - zc], [tx, y + 0.05, (z + zc) / 2]);
  h.hit([0.14, y - 0.7, 0.14], [fx, (y + 0.8) / 2, z + 0.2]);
  h.hit([tx - sx, 0.2, 0.3], [(tx + sx) / 2, y + 0.05, zc]);
  ctx.taps.add({
    id: 'w:fiber',
    obj: hit,
    label: 'Оптический кабель',
    say: 'В жёлтой броне одно волокно тоньше волоса. По нему едут все 6 киловатт.',
    card: 'delivery',
    onTap: () => ctx.audio.play('laserTap', { pos: new THREE.Vector3(fx, 1.5, z), gain: 0.5 }),
  });
}

/** Портал моста: стойки, ригель, косынки. На нём держатся лоток, газы и стояк вытяжки. */
function portal(k: Kit) {
  const { x, z } = BRIDGE,
    xs = [DUCT.x - 0.27, x - 0.36, x + 0.52],
    top = 3.0,
    a = xs[0],
    b = xs[2];
  for (const p of xs) {
    k.box('deep', [0.075, top, 0.075], [p, 0, z], { r: 0.01 });
    k.box('dark', [0.2, 0.02, 0.2], [p, 0, z], { r: 0.006 });
    k.box('yellow', [0.08, 0.34, 0.08], [p, 0.12, z], { r: 0.01, cast: false });
    for (const [q, w] of [
      [-0.07, -0.07],
      [0.07, 0.07],
    ])
      k.cyl('zinc', [0.014, 0.014, 0.03, 6], [p + q, 0.02, z + w], { cast: false });
  }
  k.box('deep', [b - a + 0.075, 0.09, 0.075], [(a + b) / 2, top, z], { r: 0.01 });
  // прогоны моста к стене
  for (const p of [xs[1], xs[2]]) k.box('deep', [0.05, 0.07, z - HALL.z0], [p, 2.2, (z + HALL.z0) / 2]);
  for (const q of [z - 0.02, -4.7, -6.1]) k.box('deep', [xs[2] - xs[1], 0.05, 0.05], [(xs[1] + xs[2]) / 2, 2.21, q]);
}

/** Вода: горячая и холодная в канале пола, рифлёная крышка, одна секция — решётка, под ней видны шланги. */
function water(ctx: Ctx, k: Kit) {
  const { x0, x1, z0, z1, y } = TRENCH,
    c = (x0 + x1) / 2,
    ch = AT.chiller,
    front = ch[2] + 0.45;
  for (const [s, m] of [
    [-1, 'hoseBlue'],
    [1, 'hoseRed'],
  ] as const) {
    const hx = c + s * 0.075;
    k.hose(
      m,
      [
        [hx + s * 0.02, 0.34, front - 0.03],
        [hx + s * 0.02, 0.3, front + 0.07],
        [hx, 0.02, z0 + 0.16],
        [hx, y + 0.055, z0 + 0.4],
        [hx, y + 0.055, (z0 + z1) / 2],
        [hx, y + 0.055, z1 - 0.4],
        [hx, 0.02, z1 - 0.13],
        [hx, 0.3, REAR - 0.09],
        [hx, 0.34, REAR + 0.02],
      ],
      0.042,
      { n: 56, seg: 10 },
    );
    k.cyl('brass', [0.055, 0.055, 0.05, 12], [hx, 0.335, REAR - 0.05], { axis: 'z', cast: false });
    // источник тоже греется: короткая петля вдоль стены
    k.hose(
      m,
      [
        [ch[0] - 0.55, 0.22 + s * 0.05, ch[2] - 0.1],
        [ch[0] - 0.78, 0.2 + s * 0.05, ch[2] - 0.06],
        [AT.source[0] + 0.85, 0.2 + s * 0.05, ch[2] - 0.06],
        [AT.source[0] + 0.62, 0.22 + s * 0.05, ch[2] - 0.1],
      ],
      0.03,
      { n: 16 },
    );
  }
  // рама канала и крышки
  for (const x of [x0 - 0.015, x1 + 0.015]) k.box('steel', [0.03, 0.016, z1 - z0], [x, 0, (z0 + z1) / 2], { cast: false });
  const from = z0 + 0.36,
    to = z1 - 0.3,
    n = 5,
    l = (to - from) / n;
  for (let i = 0; i < n; i++) {
    const z = from + l * (i + 0.5);
    if (i === 2) {
      for (let q = -l / 2 + 0.02; q < l / 2; q += 0.045) k.box('steel', [x1 - x0, 0.014, 0.012], [c, 0, z + q], { cast: false });
      for (const s of [-1, 0, 1]) k.box('steel', [0.012, 0.014, l - 0.02], [c + s * 0.12, 0, z], { cast: false });
    } else k.box(tread(), [x1 - x0, 0.014, l - 0.014], [c, 0, z], { cast: false });
  }
  k.sign(1.0, 0.17, flow('ВОДА 22 °C', INK.blue, INK.paper, -1), [x0 - 0.17, 0.012, -4.35], [-Math.PI / 2, 0, Math.PI / 2], { cut: true });
  k.sign(1.0, 0.17, flow('ТЁПЛАЯ', INK.vermil, INK.paper, 1), [x1 + 0.17, 0.012, -4.35], [-Math.PI / 2, 0, Math.PI / 2], { cut: true });
  ctx.taps.add({
    id: 'w:trench',
    obj: k.hit([0.6, 0.12, z1 - z0], [c, 0.04, (z0 + z1) / 2]),
    label: 'Канал охлаждения',
    say: 'По синему вода идёт к станку, по красному возвращается тёплой.',
    card: 'chiller',
  });
}

/** Световое табло на портале. Горит с питанием, во время реза мигает. */
function warning(ctx: Ctx, k: Kit) {
  const x = -0.64,
    y = 2.72,
    z = BRIDGE.z + 0.06,
    w = 0.86,
    h = 0.4;
  k.box('dark', [w + 0.08, h + 0.08, 0.1], [x, y - h / 2 - 0.04, z], { r: 0.02 });
  for (const s of [-1, 1]) k.box('zinc', [0.02, 0.14, 0.02], [x + s * 0.3, y + h / 2 + 0.02, z], { cast: false });
  const s = k.sign(
      w,
      h,
      (c, W, H) => {
        c.fillStyle = '#b3200f';
        c.fillRect(0, 0, W, H);
        c.strokeStyle = '#ffe9b8';
        c.lineWidth = H * 0.035;
        c.strokeRect(H * 0.05, H * 0.05, W - H * 0.1, H * 0.9);
        c.fillStyle = '#fff3d2';
        c.textAlign = 'center';
        c.font = `800 ${H * 0.36}px ${FONT}`;
        c.fillText('НЕ СМОТРЕТЬ', W / 2, H * 0.46, W * 0.88);
        c.fillText('НА ЛУЧ', W / 2, H * 0.83, W * 0.88);
      },
      [x, y, z + 0.054],
      undefined,
      { glow: true, ppm: 420 },
    ),
    m = (s.material as THREE.MeshBasicMaterial).clone();
  s.material = m;
  s.userData.dynamic = true;
  ctx.taps.add({
    id: 'w:warning',
    obj: k.hit([w + 0.1, h + 0.1, 0.16], [x, y, z]),
    label: 'Световое табло',
    say: 'Луч невидимый, а глаз жжёт по-настоящему. Поэтому кожух, стекло и очки.',
    card: 'laser-class',
  });
  return (_dt: number, t: number) => {
    const cut = ctx.env.arc.k > 0.02;
    m.color.setScalar(ctx.env.power * (cut ? 0.75 + 0.55 * Math.sign(Math.sin(t * 7)) * 0.6 : 0.72) + 0.16);
  };
}
