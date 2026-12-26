// Контора технолога: стол с двумя экранами, плоттер, папки, доска, образцы металлов.
import * as THREE from 'three';
import type { Ctx, MatId, Part, V3 } from '../../core/types';
import type { Item, Shape } from '../../game/schema';
import { AT, OFFICE } from '../../core/layout';
import { ease, tween } from '../../core/anim';
import { nest } from '../../game/geo';
import { PARTS, getPart } from '../../game/parts';
import { ORDERS } from '../../game/orders';
import { MATERIALS } from '../../game/data';
import { fuse } from '../../entities/fuse';
import { Room, cycle, node, once, sway, hop } from './base';
import { INK, print, rect, text } from './draw';
import { POSTERS, picture } from './posters';
import { Live, drawing, nesting, paperDrawing, planBoard } from './screens';

export interface OfficeApi {
  /** Экран 1: деталь с размерами. */
  drawPart(shape: Shape, title: string): void;
  /** Экран 2: лист с раскладкой, done — сколько деталей готово. */
  drawNest(shape: Shape, items: Item[], done: number): void;
  /** Доска: какие заказы сданы (id из ORDERS). */
  drawPlan(done: string[]): void;
}
export function createOffice(ctx: Ctx): Part {
  const r = new Room(ctx, 'office'),
    [dx, , dz] = AT.desk,
    F = 0.02, // дощатый пол конторы
    top = F + 0.75;
  /* --- стол --- */
  r.put('desk', [dx, F, dz]);
  const s1 = new Live(768, 560, true, 'office:cad'),
    s2 = new Live(768, 560, true, 'office:nest');
  const monitor = (p: V3, ry: number, s: Live) => {
    const m = r.put('monitor', p, ry),
      q = node(m, 'screen') as THREE.Mesh | null;
    q?.traverse(o => {
      const e = o as THREE.Mesh;
      if (e.isMesh && ((e.material as THREE.Material).name === 'screen' || q === e)) {
        e.material = s.mat;
        e.castShadow = e.receiveShadow = false;
      }
    });
  };
  const mz = dz - 0.14;
  monitor([dx - 0.44, top, mz], 0.13, s1);
  monitor([dx + 0.44, top, mz], -0.13, s2);
  r.put('keyboard_mouse', [dx - 0.05, top, dz + 0.2]);
  r.put('lamp_desk', [dx - 1.0, top, dz - 0.15], 0.5);
  const mug = r.live('mug', [dx + 0.72, top, dz + 0.2], -0.6),
    cactus = r.group([dx + 0.99, top, dz - 0.02], [0, 0, 0], true);
  prickly(new Room(ctx, cactus));
  fuse(cactus);
  // стопка чертежей и карандаш
  for (let i = 0; i < 4; i++)
    r.box('paper', [0.3, 0.004, 0.21], [dx - 0.72 + i * 0.004, top + i * 0.004, dz + 0.17], { rot: [0, 0.18 - i * 0.05, 0], cast: false });
  r.cyl('yellow', [0.006, 0.006, 0.17, 6], [dx - 0.78, top + 0.024, dz + 0.2], { axis: 'x', rot: [0, 0.5, 0] });
  // телефон
  const ph = r.group([dx + 0.98, top, dz + 0.28], [0, -0.35, 0]),
    pk = new Room(ctx, ph);
  pk.box('vermil', [0.2, 0.05, 0.17], [0, 0, 0], { r: 0.018 });
  pk.box('dark', [0.09, 0.006, 0.09], [0.035, 0.05, 0.015], { r: 0.002 });
  const tube = r.group([dx + 0.98, top, dz + 0.28], [0, -0.35, 0], true),
    tk = new Room(ctx, tube);
  tk.box('vermil', [0.045, 0.03, 0.2], [-0.065, 0.058, 0], { r: 0.014 });
  // кресло — место технолога (SEAT в src/entities/people.ts)
  const chair = r.put('chair_office', [5.15, F, -5.8], Math.PI),
    seat = node(chair, 'seat');
  if (seat) {
    seat.userData.dynamic = true;
    fuse(seat);
  }

  /* --- вдоль стен --- */
  r.put('cabinet_files', [3.92, F, -7.22]);
  r.put('plotter', [3.84, F, -5.45], Math.PI / 2);
  r.put('plant_big', [4.02, F, -4.27], 0.6, 0.82);
  // корзина с рулонами чертежей под доской
  r.cyl('deep', [0.17, 0.14, 0.42, 20], [8.85, F, -7.2], { r: 0.012 });
  (
    [
      [-0.05, 0.03, 0.74],
      [0.06, 0.05, 0.66],
      [0.02, -0.06, 0.82],
      [-0.07, -0.05, 0.6],
    ] as V3[]
  ).forEach(([a, b, h], i) =>
    r.cyl('paper', [0.032, 0.032, h, 12], [8.85 + a, 0.03, -7.2 + b], { rot: [b * 1.6, 0, -a * 1.8 + (i % 2 ? 0.04 : -0.03)] }),
  );
  /* --- доска --- */
  const [bx, by, bz] = AT.board,
    plan = new Live(1024, 640, false, 'office:plan');
  r.put('whiteboard', [bx, by - 0.55, bz]);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.58, 0.985), plan.mat);
  face.position.set(bx, by + 0.02, bz + 0.045);
  face.receiveShadow = true;
  r.root.add(face);
  // план эвакуации на левой перегородке
  r.box('deep', [0.02, 0.66, 0.85], [OFFICE.x0 + 0.045, 1.42, -5.3], { r: 0.006 });
  print(r, POSTERS.evac, [OFFICE.x0 + 0.0575, 1.75, -5.3], [0, Math.PI / 2, 0], 0.8);
  r.tap('evac', 'План эвакуации', [0.06, 0.62, 0.82], [OFFICE.x0 + 0.06, 1.75, -5.3], {
    card: 'fire',
    say: 'Один раз прошли пешком. Запомнили лучше, чем с листа.',
    onTap: () => r.sound('paper', [3.5, 1.7, -5.3], 0.6),
  });
  /* --- на стене: график и образцы металлов --- */
  const wz = OFFICE.z0 + 0.03;
  print(r, POSTERS.shifts, [dx + 1.12, 1.92, wz], undefined, 0.8);
  print(r, picture(ctx, 'calendar', 400, 600), [dx - 0.88, 1.88, wz]);
  const gx = dx + 0.01;
  r.box('wood', [1.28, 0.62, 0.03], [gx, 1.61, wz - 0.012], { r: 0.012 });
  r.sign(
    1.16,
    0.12,
    (x, w, h) => text(x, 'ОБРАЗЦЫ МЕТАЛЛА', w / 2, h * 0.78, { size: h * 0.86, color: '#4a2f1b', weight: 800, align: 'center', max: w }),
    [gx, 2.145, wz + 0.022],
    undefined,
    { cut: true, ppm: 500 },
  );
  (['steel', 'inox', 'alu', 'brass', 'copper'] as MatId[]).forEach((m, i) => {
    const x = gx - 0.48 + i * 0.24;
    r.box(ctx.mats.sheet(m), [0.19, 0.26, 0.014], [x, 1.795, wz + 0.018], { r: 0.004 });
    r.sign(
      0.2,
      0.075,
      (c, w, h) => (
        rect(c, 0, 0, w, h, INK.ivory),
        text(c, MATERIALS[m].name, w / 2, h * 0.76, { size: h * 0.74, align: 'center', max: w * 0.92 })
      ),
      [x, 1.7, wz + 0.022],
      undefined,
      { ppm: 560 },
    );
    r.tap('metal-' + m, MATERIALS[m].name, [0.22, 0.4, 0.08], [x, 1.83, wz + 0.04], {
      card: m,
      say: METAL[m],
      onTap: () => r.sound('laserTap', [x, 1.9, wz], 0.5, 0.8 + i * 0.12),
    });
  });

  /* --- плоттер: чертёж ползёт по бумаге модели (кривая та же, что в b_shop_office.py) --- */
  const roll = new Live(512, 458, false, 'office:plot'),
    curve = new THREE.CatmullRomCurve3(
      (
        [
          [0.205, 0.84],
          [0.25, 0.8],
          [0.262, 0.7],
          [0.255, 0.5],
          [0.2, 0.36],
          [0.1, 0.3],
        ] as const
      ).map(([z, y]) => new THREE.Vector3(0, y, z)),
    ),
    N = 20,
    strip = new THREE.PlaneGeometry(0.82, 1, 1, N),
    sp = strip.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i <= N; i++) {
    const p = curve.getPointAt(i / N),
      t = curve.getTangentAt(i / N);
    for (const j of [0, 1]) sp.setXYZ(i * 2 + j, (j ? 0.41 : -0.41) - 0.08, p.y + t.z * 0.006, p.z - t.y * 0.006);
  }
  strip.computeVertexNormals();
  r.geo(roll.mat, strip, [3.84, F, -5.45], { rot: [0, Math.PI / 2, 0], cast: false });
  let part = { shape: getPart('bracket'), title: 'Косынка, сталь 6 мм' };
  const print1 = () =>
    roll.paint((x, w, h) => {
      rect(x, 0, 0, w, h, '#f6f1e2');
      x.translate(14, 40);
      paperDrawing(x, w - 28, h - 80, part.shape, part.title);
    });
  // сдвиг картинки: −1 лист чистый, 0 чертёж целиком на виду
  roll.tex.offset.y = -0.12;
  const plot = once(async () => {
    print1();
    for (let i = 0; i < 8; i++) {
      r.sound(i % 4 ? 'pencil' : 'paper', [4, 1, -5.4], 0.5, 0.9 + (i % 2) * 0.2);
      await tween(0.42, k => (roll.tex.offset.y = -1 + (i + k) / 8), ease.io);
    }
  });

  /* --- живое --- */
  const api: OfficeApi = {
    drawPart(shape, title) {
      part = { shape, title };
      s1.paint((x, w, h) => drawing(x, w, h, shape, title));
    },
    drawNest(shape, items, done) {
      s2.paint((x, w, h) => nesting(x, w, h, shape, items, done));
    },
    drawPlan(done) {
      const rows = ORDERS.map(o => ({
        who: o.who,
        what: `${PARTS[o.part]?.name ?? 'Эскиз'}, ${o.n} шт.`,
        done: done.includes(o.id),
      }));
      plan.paint((x, w, h) => planBoard(x, w, h, rows, note(rows.filter(q => q.done).length, rows.length)));
    },
  };
  ctx.scene.userData.office = api;
  api.drawPart(part.shape, part.title);
  api.drawNest(getPart('gear'), nest(getPart('gear'), 12).items, 0);
  api.drawPlan([]);
  print1();

  r.tap('cad', 'Чертёж', [0.74, 0.5, 0.16], [dx - 0.44, 1.05, mz], {
    card: 'drawing',
    say: 'Сначала размеры и допуски, потом красота.',
    onTap: () => r.sound('key', [dx, 1, dz]),
  });
  r.tap('nest', 'Раскрой', [0.74, 0.5, 0.16], [dx + 0.44, 1.05, mz], {
    card: 'nesting',
    say: 'Чем плотнее уложишь, тем меньше уйдёт в лом.',
    onTap: () => r.sound('key', [dx, 1, dz]),
  });
  r.tap('mug', 'Кружка технолога', [0.17, 0.2, 0.17], [dx + 0.72, 0.84, dz + 0.2], {
    say: cycle(['Остыл. Как и вчера.', 'На дне осадок третьей степени точности.']),
    onTap: once(() => (r.sound('mug', [dx, 1, dz]), hop(mug, 0.07))),
  });
  r.tap('cactus', 'Кактус Гоша', [0.24, 0.36, 0.24], [dx + 0.99, 0.93, dz - 0.02], {
    say: cycle(['Кактус Гоша. Поливать по пятницам, не чаще.', 'Он тоже режет без контакта. Почти.']),
    onTap: once(() => sway(cactus, 0.16)),
  });
  r.tap('phone', 'Телефон', [0.24, 0.16, 0.22], [dx + 0.98, 0.83, dz + 0.28], {
    say: cycle(['«Да, успеем к пятнице. Нет, не к этой».', '«Чертёж в векторе, пожалуйста. Фото салфетки не режется».']),
    onTap: once(async () => {
      r.sound('phone', [dx, 1, dz]);
      await tween(0.5, k => (tube.rotation.z = Math.sin(k * 40) * 0.05 * (1 - k)), ease.lin);
      tube.rotation.z = 0;
    }),
  });
  r.tap('chair', 'Кресло', [0.55, 0.9, 0.5], [5.15, 0.45, -5.76], {
    say: 'Полтора оборота, и раскрой видно с другой стороны.',
    onTap: once(async () => {
      if (!seat) return;
      const a = seat.rotation.y;
      await tween(1.4, k => (seat.rotation.y = a + Math.sin(k * Math.PI * 4) * 0.3 * (1 - k)), ease.lin);
      seat.rotation.y = a;
    }),
  });
  r.tap('plotter', 'Плоттер', [0.7, 1.15, 1.35], [3.86, 0.57, -5.45], {
    card: 'drawing',
    say: 'Печатает чертёж в цех. Бумага не зависает, в отличие от программы.',
    onTap: plot,
  });
  r.tap('files', 'Архив чертежей', [0.95, 1.95, 0.45], [3.92, 0.98, -7.2], {
    card: 'tolerance',
    say: cycle(['Здесь каждый заказ с допусками. Даже тот, с усами.', 'Папка «Срочно» самая толстая.']),
    onTap: () => r.sound('paper', [4, 1, -7]),
  });
  r.tap('plan', 'План смены', [1.7, 1.1, 0.1], [bx, by, bz + 0.05], {
    card: 'shift',
    say: 'Утром составили, к обеду переписали. Обычное дело.',
    onTap: () => r.sound('pencil', [bx, by, bz]),
  });
  r.tap('shifts', 'График смен', [0.8, 0.56, 0.06], [dx + 1.12, 1.92, wz + 0.02], {
    say: 'Шайба работает круглосуточно. По его словам.',
    card: 'shift',
  });
  // экраны конторы на отдельной линии: чертёж нужен ещё до того, как включат рубильник цеха
  return {};
}
/** Кактус Гоша: горшок с киноварным ободком, рёбра и цветок. */
function prickly(k: Room) {
  k.cyl('ivory', [0.055, 0.04, 0.075, 20], [0, 0, 0], { r: 0.006 });
  k.cyl('soil', [0.047, 0.047, 0.004, 16], [0, 0.074, 0], { cast: false });
  const rib = (r: number, h: number, p: V3, lean = 0) => {
    for (let i = 0; i < 4; i++) k.ball('leaf', r, p, 12, { squash: [1, h / r, 0.42], rot: [0, (i / 4) * Math.PI, lean] });
  };
  rib(0.043, 0.085, [0, 0.145, 0]);
  rib(0.019, 0.036, [0.055, 0.165, 0.004], -0.35);
  rib(0.017, 0.03, [-0.05, 0.185, 0], 0.4);
  k.ball('clothRed', 0.014, [0.006, 0.232, 0.004], 8);
}
const note = (a: number, n: number) =>
  a === 0 ? 'Начинаем с того, что срочно вчера' : a < n ? `Сдано ${a} из ${n}. Идём ровно!` : 'Всё сдано. Всем спасибо!';
const METAL: Record<MatId, string> = {
  steel: 'Чёрная сталь: в кислороде горит и помогает лучу резать.',
  inox: 'Нержавейка любит азот: кромка остаётся светлой.',
  alu: 'Алюминий лёгкий, но быстро уносит тепло.',
  brass: 'Латунь блестит и норовит отразить луч.',
  copper: 'Медь самая упрямая: отражает почти весь луч, пока холодная.',
};
