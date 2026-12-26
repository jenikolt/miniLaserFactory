// Угол отдыха и раздевалка вдоль левой стены.
import type { Ctx, Part } from '../../core/types';
import { AT, HALL } from '../../core/layout';
import { ease, tween, wait } from '../../core/anim';
import { Room, cycle, hop, node, once } from './base';
import { INK, inMM, rect, text } from './draw';

export function createRest(ctx: Ctx): Part {
  const r = new Room(ctx, 'storage'),
    wall = HALL.x0,
    east = Math.PI / 2;
  /* --- кухонный уголок: тумба с кофемашиной, холодильник, кулер --- */
  const cz = AT.coffee[2] - 0.36,
    cx = wall + 0.32,
    cy = 0.88;
  r.box('green', [0.5, 0.78, 0.86], [cx, 0.06, cz], { r: 0.012 });
  r.box('dark', [0.42, 0.06, 0.8], [cx - 0.02, 0, cz]);
  r.box('wood', [0.58, 0.04, 0.88], [cx + 0.01, 0.84, cz], { r: 0.012 });
  for (const s of [-1, 1]) {
    r.box('ivory', [0.018, 0.68, 0.4], [cx + 0.255, 0.11, cz + s * 0.21], { r: 0.006 });
    r.box('zinc', [0.02, 0.14, 0.016], [cx + 0.275, 0.56, cz + s * 0.07], { r: 0.006 });
  }
  r.put('coffee_machine', [cx, cy, cz - 0.25], east);
  const mug = r.live('mug', [cx + 0.14, cy, cz + 0.0], 0.4);
  const radio = r.live('radio', [cx - 0.02, cy, cz + 0.22], east - 0.12);
  const fridge = r.put('fridge', [wall + 0.36, 0, cz - 0.77], east);
  r.put('water_cooler', [wall + 0.48, 0, 2.02], east);
  /* --- диван, столик --- */
  const sx = wall + 0.62,
    sz = 6.69;
  r.put('sofa', [sx, 0, sz], east, 0.96);
  r.box('deep', [1.7, 0.012, 1.5], [-11.65, 0.001, 6.62], { r: 0.005, cast: false });
  r.box('vermil', [1.54, 0.004, 1.34], [-11.65, 0.0125, 6.62], { cast: false });
  r.box('ivory', [1.42, 0.004, 1.22], [-11.65, 0.0155, 6.62], { cast: false });
  r.box('deep', [1.34, 0.004, 1.14], [-11.65, 0.0185, 6.62], { cast: false });
  r.put('coffee_table', [-11.6, 0.02, 6.66], east);
  r.put('mug', [-11.52, 0.405, 6.92], 2.2);
  /* --- раздевалка --- */
  const [lx, , lz] = AT.lockers;
  r.put('lockers', [lx + 0.08, 0, lz], east); // за шкафчиками колонна
  // щит СИЗ под полкой образцов (её ставит аниматор, y 1.28)
  r.put('ppe_board', [wall + 0.06, 0.2, 0.98], east);
  const ppe = new Room(ctx, r.group([wall + 0.06, 0.2, 0.98], [0, east, 0])),
    tag = (t: string, x: number, y: number, w: number, h: number) =>
      ppe.sign(
        w,
        h,
        inMM(w * 1000, h * 1000, (c, a, b) => {
          rect(c, 0, 0, a, b, INK.ivory);
          text(c, t, a / 2, b * 0.76, { size: b * 0.82, color: INK.deep, weight: 800, align: 'center', max: a - b * 0.3 });
        }),
        [x, y, 0.0275],
        undefined,
        { ppm: 600 },
      );
  tag('СРЕДСТВА ЗАЩИТЫ', 0, 0.88, 1.04, 0.1);
  ['каска', 'каска гостя', 'наушники', 'очки', 'перчатки', 'респиратор'].forEach((t, i) =>
    tag(t, -0.36 + (i % 3) * 0.36, i < 3 ? 0.47 : 0.09, 0.18, 0.036),
  );
  // записка на дверце
  const note = r.sign(
    0.2,
    0.2,
    inMM(200, 200, (x, w, h) => {
      rect(x, 0, 0, w, h, '#f0cf55');
      text(x, 'Кто съел', w / 2, 70, { size: 46, align: 'center', max: 180 });
      text(x, 'бутерброд?', w / 2, 118, { size: 46, align: 'center', max: 180 });
      text(x, 'Ш.', 170, 172, { size: 44, color: INK.vermil, weight: 800, align: 'right' });
    }),
    [lx + 0.342, 1.42, lz + 0.3],
    [0, east, 0.05],
    { ppm: 700 },
  );
  note.userData.dynamic = true;

  const at = (z: number, x = cx, y = 1): [number, number, number] => [x, y, z];
  r.tap('radio', 'Радио', [0.26, 0.4, 0.42], [cx - 0.02, cy + 0.15, cz + 0.22], {
    say: () => (ctx.audio.radioOn ? 'Волна цеха. Под неё и заусенцы снимаются ровнее.' : 'Тишина. Слышно, как думает чиллер.'),
    onTap() {
      ctx.audio.radio(!ctx.audio.radioOn);
      r.sound('click', at(cz + 0.22));
      if (ctx.audio.radioOn) void hop(radio, 0.04, 0.3);
    },
  });
  r.tap('coffee', 'Кофемашина', [0.4, 0.5, 0.36], [cx, cy + 0.22, cz - 0.25], {
    say: cycle(['Кофе готов. Давление 9 бар, почти как у азота.', 'Второй за смену. Третий врач не советует.']),
    onTap: once(async () => {
      r.sound('gasPuff', at(cz), 0.5, 1.5);
      await wait(0.6);
      r.sound('mug', at(cz));
      await hop(mug, 0.06, 0.4);
    }),
  });
  const door = node(fridge, 'door');
  if (door) door.userData.dynamic = true;
  r.tap('fridge', 'Холодильник', [0.66, 1.6, 0.66], [wall + 0.36, 0.8, cz - 0.77], {
    say: cycle(['Обед технолога. И чья-то рыба с надписью «Не трогать. Шайба».', 'Азот тут не хранят, только сметану.']),
    onTap: once(async () => {
      r.sound('open', at(cz - 0.77));
      if (!door) return wait(0.6);
      await tween(0.6, k => (door.rotation.y = -1.2 * k), ease.out);
      await wait(1.4);
      await tween(0.5, k => (door.rotation.y = -1.2 * (1 - k)), ease.io);
      r.sound('knock', at(cz - 0.77), 0.4);
    }),
  });
  r.tap('water', 'Кулер', [0.42, 1.4, 0.42], [wall + 0.48, 0.7, 2.02], {
    say: 'Вода для людей. У лазера своя, в чиллере.',
    card: 'chiller',
    onTap: () => r.sound('slug', at(2), 0.5, 0.6),
  });
  r.tap('sofa', 'Диван', [0.9, 0.9, 1.7], [sx, 0.45, sz], {
    say: cycle(['Пять минут отдыха не портят кромку.', 'Место у стены занято котом. По праву стажа.']),
  });
  r.tap('lockers', 'Шкафчики', [0.52, 1.9, 1.82], [lx, 0.95, lz], {
    say: cycle(['Телефон и кольца остаются здесь: станок украшений не любит.', 'Записка висит с марта. Следствие продолжается.']),
    onTap: once(async () => {
      r.sound('clank', at(lz), 0.4, 1.4);
      await tween(0.9, k => (note.rotation.z = 0.05 + Math.sin(k * 18) * 0.25 * (1 - k)), ease.lin);
      note.rotation.z = 0.05;
    }),
  });
  r.tap('ppe', 'Щит СИЗ', [0.2, 1.1, 1.25], [wall + 0.12, 0.7, 0.98], {
    card: 'glasses',
    say: 'Очки именно для волны 1 мкм. Солнечные не подойдут.',
    onTap: () => r.sound('click', at(0.7)),
  });
  return {};
}
