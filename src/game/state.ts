// Сохранение: касса, звёзды, состояние головы и незаконченный заказ.
import type { Ctx } from '../core/types';
import type { BillLine, Cam, CutResult, CutSet, HeadState, MatId, Order, Shape } from './schema';
import type { StepId } from './texts';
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
  /** Снятые баллы: происшествия, непринятый размер, грат. */
  loss: number;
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
  if (s) return { ...structuredClone(FRESH), ...s };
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
  dross: 0,
  accepted: false,
  loaded: false,
});
