// Замечания пробы стоят у своих регуляторов и живут до следующей пробы. Что относится к голове, получает кнопку «исправить».
import type { CutSet, HeadState, Note } from '../schema';
import { btn, el, fmt } from '../../ui/dom';
import { noteItem, text } from '../../ui/kit';
export type HeadTab = 'nozzle' | 'glass' | 'center';
export type Knob = keyof CutSet;
type Place = Knob | HeadTab | 'top';
/** Тема замечания → регулятор, под которым оно стоит, и всё, чем это можно исправить. */
const PLACE: Record<string, [Place, ...Knob[]]> = {
  speed: ['v'],
  striations: ['v'],
  'heat-zone': ['v', 'p'],
  power: ['p'],
  reflect: ['p'],
  focus: ['f'],
  dross: ['bar'],
  oxygen: ['bar', 'g'],
  nitrogen: ['g', 'bar'],
  'air-cut': ['g', 'bar'],
  inox: ['g'],
  glass: ['glass'],
  centering: ['center'],
  nozzle: ['nozzle'],
};
const HEAD: [HeadTab, string][] = [
  ['glass', 'Заменить стекло'],
  ['center', 'Отцентровать луч'],
  ['nozzle', 'Сменить сопло'],
];
export const placeOf = (n: Note): Place => (n.bad && n.card && PLACE[n.card]?.[0]) || 'top';
/** Условия пробы одной строкой: режим и состояние головы. */
export const testKey = (set: CutSet, head: HeadState) => JSON.stringify({ set, head });
/** Что изменилось после пробы. */
export function changes(tested: string, set: CutSet, head: HeadState): Set<Place> {
  const out = new Set<Place>();
  let was: { set?: CutSet; head?: HeadState } = {};
  try {
    was = JSON.parse(tested || '{}');
  } catch {
    /* запись испорчена: считаем, что пробы не было */
  }
  if (!was.set || !was.head) return out;
  for (const k of ['p', 'v', 'f', 'g', 'bar'] as Knob[]) if (was.set[k] !== set[k]) out.add(k);
  if (was.head.glass !== head.glass) out.add('glass');
  if (was.head.off[0] !== head.off[0] || was.head.off[1] !== head.off[1]) out.add('center');
  if (was.head.d !== head.d || was.head.kind !== head.kind) out.add('nozzle');
  return out;
}
const offText = (h: HeadState) => `Луч сдвинут от оси сопла на ${fmt(Math.hypot(...h.off), 2)} мм, это видно в разрезе.`;
export function advice(o: { card(id: string): void; fix(tab: HeadTab): void }) {
  const slots = {} as Record<Knob | 'top' | 'head', HTMLElement>,
    marks: [HTMLElement, Place[]][] = [];
  for (const k of ['p', 'v', 'f', 'g', 'bar', 'top', 'head'] as const) slots[k] = el('div', 'advice');
  const item = (n: Note, fix?: HTMLElement) => {
    const li = noteItem(n, o.card, fix);
    marks.push([li, (n.card && PLACE[n.card]) || []]);
    return li;
  };
  const list = (box: HTMLElement, items: HTMLElement[]) => box.replaceChildren(...(items.length ? [el('ul', 'notes', ...items)] : []));
  return {
    slots,
    /** Разложить замечания последней пробы. Без пробы видно только состояние головы. */
    fill(notes: Note[], head: HeadState) {
      marks.length = 0;
      for (const k of ['p', 'v', 'f', 'g', 'bar', 'top'] as const)
        list(
          slots[k],
          notes.filter(n => placeOf(n) === k).map(n => item(n)),
        );
      const rows = HEAD.flatMap(([tab, name]) => {
        const button = () => btn(name, () => o.fix(tab), 'fix'),
          mine = notes.filter(n => placeOf(n) === tab),
          off = tab === 'center' && Math.hypot(...head.off) > 0.06;
        if (mine.length)
          return mine.map((n, i) =>
            item(off && !i ? { ...n, text: `${n.text} ${offText(head)}` } : n, i === mine.length - 1 ? button() : undefined),
          );
        if (off) return [noteItem({ bad: 1, text: offText(head), fix: '', card: 'centering' }, o.card, button())];
        if (tab === 'glass' && head.glass > 0.12)
          return [
            noteItem({ bad: 1, text: `Защитное стекло в нагаре: ${fmt(head.glass * 100)} %.`, fix: '', card: 'glass' }, o.card, button()),
          ];
        return [];
      });
      list(slots.head, rows);
      slots.head.prepend(text('Режущая голова', 'lab'));
      if (!rows.length) slots.head.append(text('Стекло чистое, луч идёт по центру сопла.', 'dim'));
    },
    /** Отметить замечания, по которым после пробы что-то поменяли. Текст остаётся. */
    mark(changed: Set<Place>) {
      for (const [li, by] of marks)
        li.classList.toggle(
          'done',
          by.some(k => changed.has(k)),
        );
    },
  };
}
