// Калькуляция заказа: из чего складывается цена детали. Ставки округлены, порядок величин настоящий.
import { MATERIALS } from './data';
import { SHEET, lengthOf, metal, nest, plan } from './geo';
import { getPart } from './parts';
import { bestNozzle, camReport, ideal } from './sim';
import type { BillLine, Cam, CamReport, CutResult, CutSet, GasId, MatId, Order } from './schema';

/** Лом: цена приёмки, ₽/кг. */
export const SCRAP: Record<MatId, number> = { steel: 22, inox: 90, alu: 150, brass: 450, copper: 720 };
/** Газ, ₽ за нормальный кубометр: азот из криоцилиндра, кислород из баллонов, воздух — только электричество компрессора. */
export const GAS_PRICE: Record<GasId, number> = { n2: 35, o2: 70, air: 4 };
export const RATE = {
  /** Час станка: износ, ремонт, оператор, аренда. */
  machine: 4200,
  /** Наладка на заказ: программа, голова, проба. */
  setup: 900,
  /** Электричество, ₽/кВт·ч. */
  power: 9,
  /** Сопла, стёкла, фильтры на час реза. */
  wear: 420,
  /** Шлифовка и контроль на деталь, упаковка на заказ. */
  finish: 14,
  pack: 350,
} as const;
/** Расход газа через сопло, м³/ч. Струя выходит со скоростью звука, поэтому расход растёт с площадью отверстия и давлением. */
export const gasFlow = (d: number, bar: number) => 0.2 * ((Math.PI * d * d) / 4) * (bar + 1) * 3.6;
/** Мощность из розетки, кВт: источник отдаёт в луч около 38 %, остальное забирают чиллер, вытяжка и приводы. */
export const wallPower = (p: number) => p / 0.38 + 14;
/** Размер вне допуска, но заказчик берёт: доля оплаты и снятые баллы. */
export const SIZE_OFF = 0.2;
export const SIZE_LOSS = 20;
const tens = (x: number) => Math.round(x / 10) * 10;
/** Оплата при такой оценке кромки, ₽. */
export const payFor = (o: Order, score: number) => (score >= o.edge ? o.pay : tens(o.pay * (0.45 + (0.45 * score) / Math.max(1, o.edge))));
/** Скидка за размер вне допуска, ₽. */
export const sizeCut = (pay: number) => Math.max(10, tens(pay * SIZE_OFF));

/** Калькуляция заказа: оплата, металл, газ, электричество, расходники, потери. extra — потери от происшествий и повторных проб, ₽; misfit — ошибка размера, с которой партию отдали, мм. */
export function bill(
  o: Order,
  _cam: Cam,
  r: CamReport,
  set: CutSet,
  res: CutResult,
  extra: BillLine[] = [],
  misfit: number | null = null,
): { lines: BillLine[]; total: number } {
  const M = MATERIALS[o.mat],
    shape = getPart(o.part),
    good = metal(shape) * o.n,
    strip = Math.min(SHEET.w * SHEET.h, good / Math.max(0.05, r.use)),
    kg = strip * o.t * M.rho,
    back = Math.max(0, strip - good) * o.t * M.rho * SCRAP[o.mat],
    // настоящая скорость игрока, а не табличная
    cutting = (r.cutLen / Math.max(0.1, set.v)) * 60,
    idle = Math.max(0, r.time - (r.cutLen / ideal(o.mat, o.t).v) * 60),
    hours = (cutting + idle) / 3600,
    gas = gasFlow(bestNozzle(o.mat, o.t).d, set.bar) * (cutting / 3600) * GAS_PRICE[set.g],
    ok = res.score >= o.edge,
    pay = payFor(o, res.score),
    lines: BillLine[] = [
      { name: 'Оплата заказа', sum: pay, note: ok ? 'кромка принята' : `скидка: просили кромку от ${o.edge}, вышло ${res.score}` },
      ...(misfit === null
        ? []
        : [
            {
              name: 'Скидка за размер',
              sum: -sizeCut(pay),
              note: `${Math.round(SIZE_OFF * 100)} %, деталь ${misfit > 0 ? 'больше' : 'меньше'} на ${Math.abs(misfit).toFixed(2).replace('.', ',')} мм при допуске ±${String(o.tol).replace('.', ',')}`,
            },
          ]),
      { name: 'Металл', sum: -tens(kg * M.price), note: `${kg.toFixed(1).replace('.', ',')} кг, занятая полоса листа` },
      { name: 'Каркас в лом', sum: tens(back), note: `${SCRAP[o.mat]} ₽ за кг` },
      {
        name: 'Время станка',
        sum: -tens(hours * RATE.machine + RATE.setup),
        note: `наладка и ${Math.max(1, Math.round(hours * 60))} мин работы`,
      },
      { name: 'Газ', sum: -tens(Math.max(10, gas)), note: { n2: 'азот', o2: 'кислород', air: 'сжатый воздух' }[set.g] },
      {
        name: 'Электричество',
        sum: -tens(Math.max(10, wallPower(set.p) * hours * RATE.power)),
        note: `${Math.round(wallPower(set.p))} кВт из розетки`,
      },
      { name: 'Расходники', sum: -tens(Math.max(20, hours * RATE.wear)), note: 'сопла, стёкла, фильтры' },
      { name: 'Зачистка и упаковка', sum: -tens(o.n * RATE.finish + RATE.pack) },
      ...extra,
    ];
  return { lines, total: lines.reduce((s, l) => s + l.sum, 0) };
}
/** Себестоимость и честная цена для детали: по ней назначены заказы, ею же можно оценить свой эскиз. */
export function fairPay(part: string, mat: MatId, t: number, n: number, margin = 1.45): number {
  const shape = getPart(part),
    cam: Cam = { gap: 12, joints: 0, order: 'snake', comp: 0.1 },
    items = nest(shape, n, 0.012).items,
    set = ideal(mat, t),
    r = camReport(shape, items, cam, mat, t, plan(shape, items).cutLen),
    o: Order = { id: '', who: '', what: '', letter: '', part, mat, t, n: items.length, pay: 0, tol: 1, edge: 0, cards: [], from: 0 };
  return Math.round((-bill(o, cam, r, set, { score: 100 } as CutResult).total * margin) / 100) * 100;
}
/** Длина контуров детали, м. */
export const partLength = (part: string) => {
  const s = getPart(part);
  return [s.outline, ...s.holes].reduce((q, c) => q + lengthOf([...c, c[0]]), 0);
};
