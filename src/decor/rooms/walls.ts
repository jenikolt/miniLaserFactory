// Стены цеха: плакаты, таблички, часы с настоящим временем.
import type { Ctx, Part, V3 } from '../../core/types';
import { HALL } from '../../core/layout';
import type { Print } from './draw';
import { print } from './draw';
import { POSTERS, picture } from './posters';
import { Room, cycle, node, once, sway } from './base';

const Z = HALL.z0,
  X = HALL.x0,
  E = Math.PI / 2;
/** Время суток в часах, минутах, секундах без создания объектов. */
const shift = new Date().getTimezoneOffset() * 60000;
const local = () => ((Date.now() - shift) / 1000) % 86400;
const two = (n: number) => String(Math.floor(n)).padStart(2, '0');

export function createWalls(ctx: Ctx): Part {
  const r = new Room(ctx, 'hall');
  /** Плакат на планшете: на задней стене (x, y) или на левой (z, y). */
  const hang = (a: Print, side: 'back' | 'left', u: number, y: number, m = 1): V3 => {
    const w = (a.w / 1000) * m,
      h = (a.h / 1000) * m,
      p: V3 = side === 'back' ? [u, y, Z + 0.026] : [X + 0.026, y, u];
    r.box(
      'woodDark',
      side === 'back' ? [w + 0.05, h + 0.05, 0.022] : [0.022, h + 0.05, w + 0.05],
      side === 'back' ? [u, y - h / 2 - 0.025, Z + 0.011] : [X + 0.011, y - h / 2 - 0.025, u],
      { r: 0.006 },
    );
    print(r, a, p, side === 'back' ? undefined : [0, E, 0], m);
    return p;
  };
  const size = (a: Print, side: 'back' | 'left', m = 1): V3 =>
    side === 'back' ? [(a.w / 1000) * m, (a.h / 1000) * m, 0.08] : [0.08, (a.h / 1000) * m, (a.w / 1000) * m];
  const poster = (
    id: string,
    label: string,
    a: Print,
    side: 'back' | 'left',
    u: number,
    y: number,
    m: number,
    card: string | undefined,
    say: string | (() => string),
  ) => {
    const p = hang(a, side, u, y, m);
    r.tap(id, label, size(a, side, m), p, { card, say, onTap: () => r.sound('paper', p, 0.6) });
  };
  // задняя стена: простенок между оборудованием и трубами (y 1.45…2.45), над чиллером труб нет
  poster(
    'p-startup',
    'Порядок запуска',
    POSTERS.startup,
    'back',
    -9.22,
    1.95,
    0.8,
    'shift',
    'Сначала вода, потом свет. Наоборот выходит дорого.',
  );
  poster(
    'p-gases',
    'Плакат «Газы»',
    POSTERS.gases,
    'back',
    -6.85,
    2.13,
    0.78,
    'gas-safety',
    'Баллон узнают по цвету и надписи, а не по памяти.',
  );
  poster(
    'p-eye',
    'Плакат «Не смотри на луч»',
    POSTERS.eye,
    'back',
    1.75,
    2.72,
    0.98,
    'laser-class',
    'Внутри кабины класс 4, снаружи класс 1. Разницу делает стекло.',
  );
  // левая стена: полоса под окнами (y 1.38…2.0)
  poster(
    'p-honor',
    'Доска почёта',
    POSTERS.honor,
    'left',
    6.2,
    1.69,
    0.9,
    undefined,
    cycle(['Шайба на доске третий год подряд. Конкурентов нет.', 'Фото оператора сделали до первой чашки кофе.']),
  );
  poster(
    'p-path',
    'Путь луча',
    POSTERS.path,
    'left',
    -1.4,
    1.7,
    1.08,
    'beam-birth',
    'От диода до металла свет идёт по волокну. Зеркала не нужны.',
  );
  poster(
    'p-eyes',
    'Плакат «Береги глаза»',
    picture(ctx, 'poster_a', 420, 630),
    'left',
    -0.14,
    1.69,
    1,
    'glasses',
    'Кожух закрыт – можно без очков. Открыт – только в них.',
  );
  poster(
    'p-exact',
    'Плакат «Делай точно»',
    picture(ctx, 'poster_c', 420, 630),
    'back',
    0.86,
    2.72,
    1.1,
    'tolerance',
    'Десятая доля миллиметра – это толщина листа бумаги.',
  );
  poster(
    'p-order',
    'Плакат «Порядок экономит часы»',
    picture(ctx, 'poster_b', 500, 750),
    'back',
    -8.4,
    1.93,
    1,
    undefined,
    'Ключ на 13 висит на месте. Значит, день хороший.',
  );

  /* --- часы --- */
  const cx = 3.17,
    cy = 2.8,
    clock = r.put('clock_wall', [cx, cy, Z + 0.02]),
    hands = ['h', 'm', 's'].map(n => node(clock, n));
  for (const q of hands) if (q) q.userData.dynamic = true;
  r.tap('clock', () => `Часы: ${two(local() / 3600)}:${two((local() / 60) % 60)}`, [0.7, 0.7, 0.12], [cx, cy + 0.32, Z + 0.08], {
    say: () => {
      const h = local() / 3600;
      return h < 6
        ? 'Ночная смена. Даже кот удивлён.'
        : h < 11
          ? 'Утро. Самое время прогреть станок.'
          : h < 14
            ? 'Скоро обед. Лазер подождёт, суп – нет.'
            : h < 19
              ? 'До конца смены рукой подать.'
              : 'Вечер. Последний лист – и домой.';
    },
    onTap: once(() => (r.sound('tick', [cx, cy, Z]), sway(clock, 0.05, 0.8))),
  });

  let last = -1;
  return {
    update() {
      const t = Math.floor(local());
      if (t === last) return;
      last = t;
      const [h, m, s] = hands;
      if (h) h.rotation.z = (-(t % 43200) / 43200) * Math.PI * 2;
      if (m) m.rotation.z = (-(t % 3600) / 3600) * Math.PI * 2;
      if (s) s.rotation.z = (-(t % 60) / 60) * Math.PI * 2;
    },
  };
}
