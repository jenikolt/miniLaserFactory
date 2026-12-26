// Тексты шагов с запасным вариантом: пока текста нет, берём строку «зачем» из STEPS.
import * as T from './texts';
type Words = Record<T.StepId, { lead: string; tips: string[] }>;
type Start = { id: string; name: string; why: string; wrong: string }[];
const all = T as unknown as { STEP_TEXT?: Words; START_SEQUENCE?: Start };
export const STEP_TEXT: Words = all.STEP_TEXT ?? (Object.fromEntries(T.STEPS.map(s => [s.id, { lead: s.why + '.', tips: [] }])) as unknown as Words);
export const START_SEQUENCE: Start =
  all.START_SEQUENCE ??
  [
    ['breaker', 'Рубильник'],
    ['chiller', 'Чиллер'],
    ['filter', 'Вытяжка'],
    ['source', 'Источник'],
    ['gas', 'Газ'],
  ].map(([id, name]) => ({ id, name, why: '', wrong: 'Сначала предыдущее устройство.' }));
