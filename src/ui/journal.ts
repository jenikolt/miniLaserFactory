// Энциклопедия цеха: список карточек и сама карточка.
import type { Ctx } from '../core/types';
import { CARDS, card } from '../game/cards';
import type { Card } from '../game/schema';
import type { UIRoot } from './index';
import { btn, el, html } from './dom';
export const GROUPS: Record<Card['group'], string> = {
  beam: 'Луч',
  cut: 'Рез',
  machine: 'Станок',
  process: 'Работа цеха',
  safety: 'Безопасность',
  metal: 'Металлы и газы',
};
const seen = (ctx: Ctx) => new Set(ctx.save.get<string[]>('cards', []));
export function openCard(ctx: Ctx, ui: UIRoot, id: string, back?: () => void) {
  const c = card(id);
  if (!c) return;
  const s = seen(ctx);
  if (!s.has(id)) ctx.save.set('cards', [...s, id]);
  ctx.audio.play('card');
  ui.openModal({
    title: c.title,
    body: [
      ...(c.svg ? [html('div', 'fig', c.svg)] : []),
      ...c.text.map(t => el('p', '', t)),
      ...(c.facts?.length ? [el('dl', '', ...c.facts.map(([k, v]) => el('div', '', el('dt', '', k), el('dd', '', v))))] : []),
      btn(back ? 'К списку' : 'Все карточки', back ?? (() => openJournal(ctx, ui)), 'link'),
    ],
  });
}
export function openJournal(ctx: Ctx, ui: UIRoot) {
  const s = seen(ctx),
    groups = Object.entries(GROUPS).map(([g, name]) => {
      const list = CARDS.filter(c => c.group === g);
      return (
        list.length > 0 &&
        el(
          'section',
          'cards',
          el('h3', '', name),
          ...list.map(c => {
            const b = btn(c.title, () => openCard(ctx, ui, c.id, () => openJournal(ctx, ui)), 'cardrow');
            if (s.has(c.id)) b.classList.add('seen');
            return b;
          }),
        )
      );
    });
  ui.openModal({
    title: 'Энциклопедия цеха',
    wide: true,
    body: [el('p', 'dim', `Прочитано ${CARDS.filter(c => s.has(c.id)).length} из ${CARDS.length}.`), ...(groups.filter(Boolean) as Node[])],
  });
}
