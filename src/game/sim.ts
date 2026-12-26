// Модель реза: режим, металл и состояние головы → что получится на кромке. Ведёт гейм-дизайнер; подписи не менять.
import type { Cam, CamReport, CutResult, CutSet, HeadState, MatId, Note, Shape, Item } from './schema';
import { GASES, MATERIALS } from './data';
import { metal } from './geo';
export const CLEAN: HeadState = { glass: 0, off: [0, 0], d: 1.5, kind: 'single' };
export const bestGas = (m: MatId, t: number) => (m === 'steel' && t >= 3 ? 'o2' : 'n2') as 'o2' | 'n2';
/** Сопло, подходящее металлу, толщине и газу. */
export const bestNozzle = (m: MatId, t: number): Pick<HeadState, 'd' | 'kind'> =>
  bestGas(m, t) === 'o2' ? { d: t >= 8 ? 2 : 1.5, kind: 'double' } : { d: t >= 5 ? 3 : t >= 3 ? 2 : 1.5, kind: 'single' };
export function ideal(m: MatId, t: number, p = 3): CutSet {
  const g = bestGas(m, t),
    v = Math.min(30, Math.max(1, (9 * p) / (MATERIALS[m].k * Math.pow(t, 1.1)))),
    f = g === 'o2' ? Math.min(3, Math.round(t * 0.4) / 2 + 0.5) : -Math.round(t * 1.1) / 2;
  return { p, v: Math.round(v * 10) / 10, f, g, bar: g === 'o2' ? 0.8 : Math.min(18, 10 + t) };
}
export const stars = (s: number) => (s >= 90 ? 3 : s >= 70 ? 2 : s >= 40 ? 1 : 0) as 0 | 1 | 2 | 3;
export function evaluate(m: MatId, t: number, s: CutSet, _head: HeadState = CLEAN): CutResult {
  const b = ideal(m, t, s.p),
    r = s.v / ((9 * s.p) / (MATERIALS[m].k * Math.pow(t, 1.1))),
    fe = (s.f - b.f) / (1 + t * 0.12),
    notes: Note[] = [],
    lag = Math.max(0, r - 0.8),
    heat = Math.max(0, 0.8 - r),
    through = r * (1 + 0.05 * fe * fe) <= 1.4;
  let score = 100 - Math.max(0, r - 1.1) * 130 - Math.min(60, heat * 95) - Math.min(45, Math.abs(fe) > 0.45 ? Math.abs(fe) * 13 : 0);
  if (s.g !== b.g) score -= 20;
  score = through ? Math.round(Math.max(12, Math.min(100, score))) : 0;
  notes.push(
    through
      ? { bad: 0, text: 'Кромка ровная.', fix: 'Можно резать лист.' }
      : { bad: 2, text: 'Луч не прошёл насквозь.', fix: 'Снизьте скорость или добавьте мощность.' },
  );
  return {
    score,
    stars: stars(score),
    through,
    notes,
    lag,
    heat,
    dross: Math.min(1, Math.abs(fe) / 3),
    ox: s.g === b.g ? 0 : 0.6,
    skew: 0,
    focus: fe,
    kerf: 0.15 + t * 0.02,
    taper: 0.02 * t,
  };
}
/** Разбор программы раскроя: польза, время, риски. */
export function camReport(shape: Shape, items: Item[], cam: Cam, m: MatId, t: number, cutLen: number): CamReport {
  const use = (metal(shape) * items.length) / (2.6 * 1.4);
  return {
    use,
    cutLen,
    pierces: items.length * (shape.holes.length + 1),
    time: (cutLen / ideal(m, t).v) * 60,
    tip: cam.joints ? 0.1 : 0.6,
    hot: cam.order === 'spread' ? 0.1 : 0.4,
    notes: [],
  };
}
export { GASES };
