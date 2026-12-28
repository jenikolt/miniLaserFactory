// Сохранение: касса, звёзды, состояние головы и незаконченный заказ.
import type { Ctx } from '../core/types';
import type { BillLine, Cam, CutResult, CutSet, HeadState, Incident, MatId, Order, Shape } from './schema';
import type { StepId } from './texts';
/** Производственная попытка: один лист и его программа. Проба на обрезке сюда не входит. */
export interface Job {
  /** Номер смены при пуске: от него порядок ответов. */
  seed: number;
  /** Остановки назначены при пуске; choice — принятый ответ. */
  stops: { id: Incident['id']; at: number; choice?: string }[];
}
export interface Run {
  step: StepId;
  order: Order;
  cam: Cam;
  set: CutSet;
  /** Режим и состояние головы, с которыми сделана последняя проба (JSON). */
  tested: string;
  trial: CutResult | null;
  trials: number;
  /** Потери от происшествий и повторов. */
  extra: BillLine[];
  /** Баллы, снятые за ответы на происшествия. */
  loss: number;
  /** Партию отдали со скидкой: ошибка размера, мм. null — размер в допуске или решения ещё нет. */
  misfit: number | null;
  /** Начатый лист; null — программа ещё не пошла. */
  job: Job | null;
  dross: number;
  accepted: boolean;
  loaded: boolean;
}
export interface Save {
  cash: number;
  done: number;
  stars: Record<string, number>;
  trophies: { part: string; mat: MatId; shape?: Shape }[];
  recipes: Record<string, CutSet>;
  /** Включённое оборудование. */
  on: string[];
  head: HeadState;
  run: Run | null;
  sketch: Shape | null;
  tour: boolean;
}
const FRESH: Save = {
  cash: 0,
  done: 0,
  stars: {},
  trophies: [],
  recipes: {},
  on: [],
  head: { glass: 0.35, off: [0.22, -0.14], d: 1.5, kind: 'single' },
  run: null,
  sketch: null,
  tour: false,
};
const OLD = 'mini-laser-factory';
export function loadSave(ctx: Ctx): Save {
  const s = ctx.save.get<Partial<Save> | null>('game', null);
  if (s) return { ...structuredClone(FRESH), ...s, run: fixRun(s.run) };
  // первая версия игры хранила одну запись: переносим кассу и звёзды
  try {
    const o = JSON.parse(localStorage.getItem(OLD) ?? 'null');
    if (o)
      return {
        ...structuredClone(FRESH),
        cash: +o.cash || 0,
        done: +o.done || 0,
        stars: o.stars ?? {},
        trophies: (o.trophies ?? []).map((t: [string, MatId]) => ({ part: t[0], mat: t[1] })),
      };
  } catch {
    /* старой записи нет */
  }
  return structuredClone(FRESH);
}
export const newRun = (order: Order): Run => ({
  step: 'cam',
  order,
  cam: { gap: 12, joints: 0, order: 'row', comp: 0.1 },
  set: { p: 2, v: 6, f: 0, g: 'air', bar: 8 },
  tested: '',
  trial: null,
  trials: 0,
  extra: [],
  loss: 0,
  misfit: null,
  job: null,
  dross: 0,
  accepted: false,
  loaded: false,
});
/** Запись прежней версии: потери и баллы остаются как есть, а журнала листа в ней не было — рез начнётся с целого листа. */
export function fixRun(r?: Partial<Run> | null): Run | null {
  if (!r?.order) return null;
  const run = { ...newRun(r.order), ...r };
  if (!Array.isArray(run.job?.stops)) run.job = null;
  if (typeof run.misfit !== 'number') run.misfit = null;
  return run;
}
