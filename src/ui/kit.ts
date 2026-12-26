// Элементы панели шага: ползунки, переключатели, таблички, заметки.
import type { Note } from '../game/schema';
import { btn, el, html } from './dom';
/** Ползунок с подписью. show — как печатать значение; to/from — своя шкала (например, логарифм). */
export function slider(o: {
  name: string;
  unit?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  show?: (v: number) => string;
  log?: boolean;
  on(v: number): void;
  done?(): void;
}) {
  const N = 1000,
    to = (v: number) => (o.log ? Math.round((N * Math.log(v / o.min)) / Math.log(o.max / o.min)) : v),
    from = (k: number) => (o.log ? Math.round((o.min * Math.pow(o.max / o.min, k / N)) / o.step) * o.step : k),
    show = o.show ?? (v => String(v)),
    b = el('b'),
    i = el('input') as HTMLInputElement,
    root = el('label', 'sl', el('span', '', o.name), el('output', '', b, o.unit ? ' ' + o.unit : ''), i);
  i.type = 'range';
  i.min = String(o.log ? 0 : o.min);
  i.max = String(o.log ? N : o.max);
  i.step = String(o.log ? 1 : o.step);
  const set = (v: number) => {
    i.value = String(to(v));
    b.textContent = show(v);
    i.setAttribute('aria-valuetext', `${show(v)} ${o.unit ?? ''}`);
  };
  i.oninput = () => {
    const v = from(+i.value);
    b.textContent = show(v);
    i.setAttribute('aria-valuetext', `${show(v)} ${o.unit ?? ''}`);
    o.on(v);
  };
  if (o.done) i.onchange = o.done;
  set(o.value);
  return { el: root, set };
}
/** Ряд с одним выбранным значением. */
export function seg<T extends string | number>(label: string, list: [T, string][], now: T | null, on: (v: T) => void, cls = 'seg') {
  const root = el('div', cls),
    set = (v: T | null) => [...root.children].forEach((b, i) => b.setAttribute('aria-pressed', String(list[i][0] === v)));
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', label);
  for (const [v, t] of list)
    root.append(
      btn(
        t,
        () => {
          set(v);
          on(v);
        },
        '',
      ),
    );
  set(now);
  return { el: root, set };
}
export const table = (rows: [string, string, string?][]) =>
  el('dl', '', ...rows.map(([k, v, c]) => el('div', c ?? '', el('dt', '', k), el('dd', '', v))));
export const starRow = (n: number) =>
  html(
    'span',
    'stars',
    [0, 1, 2]
      .map(
        i =>
          `<svg viewBox="0 0 20 20" class="${i < n ? 'on' : ''}" aria-hidden="true"><path d="M10 1.8l2.5 5.3 5.7.7-4.2 4 1.1 5.8L10 14.8l-5.1 2.8L6 11.8l-4.2-4 5.7-.7z"/></svg>`,
      )
      .join('') + `<span style="position:absolute;clip-path:inset(50%)">${n} из 3 звёзд</span>`,
  );
/** Одна заметка; card открывает статью, fix — кнопка, которая ведёт туда, где это исправляют. */
export const noteItem = (n: Note, open: (card: string) => void, fix?: HTMLElement) =>
  el('li', 'b' + n.bad, el('b', '', n.text), ' ' + n.fix + ' ', n.card && btn('Почему?', () => open(n.card!), ''), fix);
/** Заметки о кромке или раскрое. */
export const notes = (list: Note[], open: (card: string) => void) => el('ul', 'notes', ...list.map(n => noteItem(n, open)));
export const text = (t: string, cls = '') => el('p', cls, t);
export function bar() {
  const i = el('i'),
    root = el('div', 'bar', i);
  root.setAttribute('role', 'progressbar');
  return { el: root, set: (k: number) => void (i.style.transform = `scaleX(${k.toFixed(4)})`) };
}
