// Данные игры: заказ, программа, режим, голова, результат реза. Меняет только ведущий; числа и тексты — в соседних файлах гейм-дизайнера.
export type MatId = 'steel' | 'inox' | 'alu' | 'brass' | 'copper';
export type GasId = 'o2' | 'n2' | 'air';
export type Pt = [number, number];
/** Контур детали: метры сцены (1 = 1000 мм), середина около нуля. */
export interface Shape {
  outline: Pt[];
  holes: Pt[][];
}
export interface Material {
  name: string;
  full: string;
  /** Цвет и шероховатость листа в сцене. */
  color: number;
  rough: number;
  /** Множитель сложности реза: чем больше, тем медленнее. */
  k: number;
  /** Доли: поглощение луча 1 мкм холодным металлом, теплопроводность (сталь = 1), кг/дм³, цена ₽/кг. */
  absorb: number;
  heat: number;
  rho: number;
  price: number;
  /** Короткий факт для карточки. */
  fact: string;
}
/** Режим реза: мощность кВт, скорость м/мин, фокус мм (0 — поверхность, минус — внутрь листа), газ, давление бар. */
export interface CutSet {
  p: number;
  v: number;
  f: number;
  g: GasId;
  bar: number;
}
/** Состояние режущей головы. glass — загрязнение защитного стекла 0..1; off — смещение луча от центра сопла, мм; d — отверстие сопла, мм. */
export interface HeadState {
  glass: number;
  off: Pt;
  d: 1 | 1.5 | 2 | 3;
  kind: 'single' | 'double';
}
export interface Note {
  /** 0 — хорошо, 1 — заметно, 2 — плохо. */
  bad: 0 | 1 | 2;
  text: string;
  fix: string;
  /** Карточка энциклопедии по теме. */
  card?: string;
}
/** Итог реза: всё, что рисуют микроскоп, зона реза и ОТК. */
export interface CutResult {
  score: number;
  stars: 0 | 1 | 2 | 3;
  through: boolean;
  notes: Note[];
  /** Наклон штрихов 0..1, перегрев 0..1, грат 0..1, окисление 0..1, перекос кромки по сторонам −1..1. */
  lag: number;
  heat: number;
  dross: number;
  ox: number;
  skew: number;
  /** Ошибка фокуса со знаком, ширина реза мм, конусность мм. */
  focus: number;
  kerf: number;
  taper: number;
}
/** Программа раскроя. gap — мм между деталями; joints — перемычек на деталь; order — порядок деталей; comp — поправка на ширину реза, мм. */
export interface Cam {
  gap: number;
  joints: 0 | 1 | 2;
  order: 'row' | 'snake' | 'spread';
  comp: number;
}
export interface CamReport {
  /** Доля полезного металла 0..1, длина реза м, прожигов, оценка времени станка с, риск опрокидывания и перегрева 0..1. */
  use: number;
  cutLen: number;
  pierces: number;
  time: number;
  tip: number;
  hot: number;
  notes: Note[];
}
export interface Order {
  id: string;
  who: string;
  /** Одна строка для списка. */
  what: string;
  /** Письмо заказчика, 1–3 предложения. */
  letter: string;
  part: string;
  mat: MatId;
  t: number;
  n: number;
  pay: number;
  /** Допуск размера ±мм и требуемая кромка (минимальный балл пробы). */
  tol: number;
  edge: number;
  /** Чему учит заказ: карточки, которые откроются после сдачи. */
  cards: string[];
  /** С какого сданного заказа доступен. */
  from: number;
}
export interface Item {
  x: number;
  y: number;
}
export type SegKind = 'rapid' | 'pierce' | 'cut';
export interface Seg {
  k: SegKind;
  pts: Pt[];
  /** Накопленная длина по точкам. */
  cum: number[];
  t0: number;
  t1: number;
  part: number;
  /** Номер отверстия, −1 — наружный контур. */
  hole: number;
}
export interface Plan {
  segs: Seg[];
  total: number;
  cutLen: number;
}
/** Происшествие во время реза. at — доля программы 0..1. */
export interface Incident {
  id: 'tip' | 'glass' | 'gas' | 'lost' | 'heat' | 'reflect' | 'chiller';
  at: number;
  title: string;
  /** Что видит и слышит оператор. */
  text: string;
  choices: {
    /** Постоянное имя ответа для сохранения. */ key: string;
    text: string;
    good: boolean;
    reply: string;
    /** Потеря баллов качества, ₽ и секунд. */ score?: number;
    cost?: number;
  }[];
  card?: string;
}
export interface BillLine {
  name: string;
  /** Плюс — доход, минус — расход, ₽. */
  sum: number;
  note?: string;
}
export interface Card {
  id: string;
  group: 'beam' | 'cut' | 'machine' | 'process' | 'safety' | 'metal';
  title: string;
  /** 2–4 коротких абзаца простым языком. */
  text: string[];
  /** Цифры для таблички: подпись и значение. */
  facts?: [string, string][];
  /** Рисунок-схема (SVG строкой) или пусто. */
  svg?: string;
}
