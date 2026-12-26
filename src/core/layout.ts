// Карта цеха. Метры, +Y вверх, зритель смотрит с +Z (юг) и чуть справа. Стены только сзади (z = −7.5) и слева (x = −13). Меняет только ведущий.
export type V3 = [number, number, number];
/** Области: hall — коробка здания; exhibit — музейный зал разрезов глубоко под цехом, виден только из поз x*. */
export type AreaId = 'hall' | 'storage' | 'machine' | 'utility' | 'office' | 'service' | 'finish' | 'ship' | 'outside' | 'exhibit';
export const HALL_AREAS: AreaId[] = ['hall', 'storage', 'machine', 'utility', 'office', 'service', 'finish', 'ship', 'outside'];

/** Внутренние размеры цеха. Деревянная подставка макета выступает на 0.55 и опускается до y = −0.62. */
export const HALL = { x0: -13, x1: 13, z0: -7.5, z1: 7.5, h: 4.6, band: 1.35 } as const;
/** Ворота отгрузки в задней стене, за ними пандус и грузовик (область outside, z −8…−14). */
export const GATE = { x: 11.2, w: 1.9, h: 2.5, z: -7.5 } as const;
/** Стеклянная контора технолога у задней стены. Перегородки: z = z1 и x = x0, x = x1; дверь в южной перегородке. */
export const OFFICE = { x0: 3.4, x1: 9.2, z0: -7.5, z1: -3.7, h: 2.7, door: 8.5 } as const;
/** Жёлтые линии прохода на полу. */
export const WALKWAY = { x0: -4.6, x1: 10, z0: 1.9, z1: 2.9 } as const;

/** Лист 2.6×1.4 (1 = 1000 мм), купон для пробы. */
export const SHEET = { w: 2.6, h: 1.4 } as const;
export const COUPON = { w: 0.56, h: 0.4 } as const;
/** Станок. bed — середина листа на столе внутри кабины, out — на выдвинутом столе; y — верх гребёнок стола (низ листа).
 * Кабина cabin — середина следа и размеры; верх и перед закрыты оранжевым защитным стеклом, кожух откидывается назад. */
export const MACHINE = {
  cabin: { x: 0.6, z: -0.9, w: 4.4, d: 2.5, h: 0.95 },
  bed: [0.5, 0.88, -0.9] as V3,
  out: [-3.5, 0.88, -0.9] as V3,
  /** Парковка головы в координатах листа. */
  park: [1.62, 0] as [number, number],
} as const;
/** Поворотный кран-консоль с вакуумным захватом: колонна, вылет стрелы, высота стрелы. Достаёт до стеллажа, стола и лома. */
export const CRANE = { x: -6.6, z: -3.0, arm: 4.5, y: 3.5, rest: 2.4 } as const;

/** Места вещей: x, y (верх пола или стола), z. Декоратор ставит мебель, аниматор — подвижное. */
export const AT = {
  /** Кассетный стеллаж с листами 3.3×2.3×1.9; выдвинутая кассета даёт листу место rackTop. */
  rack: [-9.6, 0, -1.2] as V3,
  rackTop: [-9.6, 2.05, -1.2] as V3,
  /** Контейнер лома 3.0×0.55×1.5. */
  scrap: [-6.6, 0, 1.35] as V3,
  console: [3.55, 0, 0.95] as V3,
  // коммуникации вдоль задней стены, лицом к +Z
  filter: [-11.4, 0, -6.2] as V3,
  compressor: [-8.7, 0, -6.4] as V3,
  oxygen: [-6.7, 0, -6.6] as V3,
  nitrogen: [-5.1, 0, -6.4] as V3,
  cabinet: [-2.9, 0, -6.8] as V3,
  source: [-0.9, 0, -6.5] as V3,
  chiller: [1.3, 0, -6.4] as V3,
  // контора: стол у задней стены, два монитора лицом к +Z
  desk: [5.6, 0, -6.7] as V3,
  board: [8.0, 1.6, -7.45] as V3,
  /** Чистый стол оптики 1.8×0.9×0.8. */
  service: [5.6, 0, -2.2] as V3,
  // южный ряд: разборка, шлифовка, контроль, упаковка
  sort: [-2.6, 0.86, 4.2] as V3,
  deburr: [1.4, 0, 4.4] as V3,
  qc: [5.0, 0.86, 4.3] as V3,
  pack: [8.5, 0, 4.3] as V3,
  /** Ящик заказа на рольганге; рольганг x = 11.2, z от 2.6 до ворот, верх роликов y = 0.62. */
  crate: [11.2, 0.62, 1.7] as V3,
  // угол отдыха и приёмка
  coffee: [-12.2, 0, 5.8] as V3,
  lockers: [-12.6, 0, 3.4] as V3,
  offcuts: [-9.6, 0, 6.3] as V3,
} as const;

/** Музейный зал разрезов: середина, экспонаты в ряд по x. Верх подставки y = EXHIBIT.y. */
export const EXHIBIT = { x: 0, y: -40, z: 0 } as const;
export type ExhibitId = 'source' | 'head' | 'cut' | 'motion';
export const EXHIBIT_AT: Record<ExhibitId, V3> = { source: [-12, -40, 0], head: [0, -40, 0], cut: [12, -40, 0], motion: [24, -40, 0] };

export type StationId =
  'office' | 'storage' | 'loading' | 'machine' | 'console' | 'utility' | 'service' | 'sort' | 'deburr' | 'qc' | 'ship';
export type PoseId = 'title' | 'home' | StationId | 'bed' | 'rest' | 'xSource' | 'xHead' | 'xCut' | 'xMotion';

/** Поза камеры: точка взгляда, азимут (0 — с юга, + — справа), подъём, сколько метров должно войти по ширине и высоте свободной части экрана. */
export interface Pose {
  t: V3;
  az: number;
  el: number;
  w: number;
  h: number;
  /** Ширина для вертикального экрана, если отличается. */
  pw?: number;
  /** Пределы осмотра от середины: азимут, подъём. */
  lim: [number, number];
}
export const POSES: Record<PoseId, Pose> = {
  title: { t: [0, 0.9, -0.4], az: 0.62, el: 0.5, w: 31, h: 17, pw: 20, lim: [0.5, 0.3] },
  home: { t: [0, 0.8, -0.2], az: 0.42, el: 0.62, w: 30, h: 17, pw: 19, lim: [0.85, 0.45] },
  office: { t: [6.2, 1.05, -6.1], az: 0.16, el: 0.56, w: 5.6, h: 3.4, lim: [0.45, 0.3] },
  storage: { t: [-8.6, 1.1, -1.0], az: 0.34, el: 0.5, w: 7.6, h: 4.6, pw: 6, lim: [0.6, 0.35] },
  loading: { t: [-6.0, 1.1, -0.8], az: 0.32, el: 0.6, w: 10.5, h: 5.4, pw: 8.4, lim: [0.6, 0.35] },
  machine: { t: [0.2, 0.9, -0.8], az: 0.34, el: 0.6, w: 7.2, h: 4.2, pw: 5.4, lim: [0.8, 0.45] },
  bed: { t: [0.42, 0.95, -0.85], az: 0.2, el: 0.74, w: 3.3, h: 1.9, lim: [0.8, 0.5] },
  console: { t: [3.45, 1.25, 0.8], az: 0.16, el: 0.3, w: 1.7, h: 1.25, lim: [0.5, 0.3] },
  utility: { t: [-2.6, 1.15, -6.1], az: 0.2, el: 0.36, w: 11.5, h: 3.8, pw: 7, lim: [0.5, 0.35] },
  service: { t: [5.6, 1.05, -2.2], az: 0.14, el: 0.5, w: 2.5, h: 1.6, lim: [0.5, 0.35] },
  sort: { t: [-2.6, 0.95, 4.1], az: 0.16, el: 0.78, w: 4, h: 2.4, lim: [0.6, 0.4] },
  deburr: { t: [1.4, 0.95, 4.3], az: 0.3, el: 0.5, w: 4, h: 2.4, lim: [0.6, 0.35] },
  qc: { t: [5.0, 0.98, 4.25], az: 0.1, el: 0.72, w: 2.1, h: 1.3, lim: [0.5, 0.4] },
  ship: { t: [10.6, 1.1, -1.6], az: 0.2, el: 0.5, w: 7.5, h: 6.6, pw: 6, lim: [0.5, 0.35] },
  rest: { t: [-11.2, 1.1, 5.2], az: 0.5, el: 0.42, w: 5, h: 3.2, lim: [0.6, 0.35] },
  xSource: { t: [-12, -39.1, 0], az: 0.3, el: 0.42, w: 5.4, h: 2.9, lim: [1.1, 0.6] },
  xHead: { t: [0, -38.72, 0], az: 0.35, el: 0.2, w: 2.9, h: 3.4, lim: [1.3, 0.6] },
  xCut: { t: [12, -39.08, 0], az: 0.42, el: 0.3, w: 3.6, h: 2.5, lim: [1.0, 0.55] },
  xMotion: { t: [24, -39.1, 0], az: 0.4, el: 0.45, w: 4.6, h: 2.8, lim: [1.1, 0.6] },
};
export const isExhibit = (p: PoseId) => p[0] === 'x';

/** Где стоит оператор и куда смотрит (рыскание, 0 — на +Z, π — на −Z). */
export const STAND: Record<StationId | 'rest', { p: [number, number]; face: number; node: string }> = {
  office: { p: [6.9, -5.6], face: Math.PI, node: 'door' },
  storage: { p: [-7.35, -1.4], face: -Math.PI / 2, node: 'west' },
  loading: { p: [-5.45, -0.1], face: 2.0, node: 'west' },
  machine: { p: [2.0, 0.95], face: Math.PI, node: 'mid' },
  console: { p: [3.55, 1.65], face: Math.PI, node: 'con' },
  utility: { p: [-0.9, -5.2], face: Math.PI, node: 'back' },
  service: { p: [5.6, -1.3], face: Math.PI, node: 'east' },
  sort: { p: [-2.6, 3.2], face: 0, node: 'sort' },
  deburr: { p: [0.0, 3.3], face: 0.5, node: 'mid2' },
  qc: { p: [5.0, 3.45], face: 0, node: 'qc' },
  ship: { p: [10.1, 1.7], face: Math.PI / 2, node: 'ship' },
  rest: { p: [-11.2, 5.4], face: -Math.PI / 2, node: 'rest' },
};
/** Проходы: узлы и связи. Оператор ходит по ним (src/core/nav.ts), остальные люди и машины — тоже, чтобы не идти сквозь вещи. */
export const NODES: Record<string, [number, number]> = {
  rest: [-10.6, 4.6],
  west2: [-4.75, 2.4],
  west: [-4.75, 0.35],
  nw: [-5.6, -3.1],
  back: [-0.9, -4.6],
  ne: [2.9, -3.0],
  east: [4.0, -1.1],
  sort: [-2.6, 2.4],
  mid2: [0, 2.4],
  mid: [2.0, 2.4],
  con: [3.55, 2.4],
  qc: [5.0, 2.4],
  e2: [8.5, 2.4],
  ship: [9.6, 2.0],
  e3: [8.5, -1.1],
  door: [8.5, -3.2],
  inoff: [8.3, -5.4],
};
export const LINKS: [string, string][] = [
  ['rest', 'west2'],
  ['west2', 'west'],
  ['west2', 'sort'],
  ['sort', 'mid2'],
  ['mid2', 'mid'],
  ['mid', 'con'],
  ['con', 'qc'],
  ['qc', 'e2'],
  ['e2', 'ship'],
  ['e2', 'e3'],
  ['e3', 'door'],
  ['e3', 'east'],
  ['door', 'inoff'],
  ['door', 'ne'],
  ['ne', 'back'],
  ['back', 'nw'],
  ['east', 'ne'],
];
