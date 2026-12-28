// Меню: громкость, качество, начать заново.
import type { Game } from './flow';
import { btn, el } from '../ui/dom';
import { seg, slider, text } from '../ui/kit';
import { parseQuality } from '../core/quality';
/** why — почему экскурсия сейчас недоступна; пусто — доступна. */
export function openMenu(g: Game, tour: () => void, why = '') {
  const { ctx, ui } = g;
  let q = 'auto';
  try {
    q = String(parseQuality(localStorage.getItem('mlf:quality')) ?? 'auto');
  } catch {
    /* приватный режим */
  }
  const vol = (kind: 'all' | 'radio', name: string, d: number) =>
    slider({
      name,
      unit: '%',
      min: 0,
      max: 100,
      step: 5,
      value: Math.round(ctx.save.get('vol-' + kind, d) * 100),
      on: v => {
        ctx.audio.volume(kind, v / 100);
        ctx.save.set('vol-' + kind, v / 100);
      },
    }).el;
  const erase = btn(
    'Начать с начала',
    () => {
      if (!erase.dataset.sure) {
        erase.dataset.sure = '1';
        erase.textContent = 'Стереть кассу, звёзды и текущий заказ?';
        return;
      }
      ctx.save.clear();
      try {
        localStorage.removeItem('mini-laser-factory');
      } catch {
        /* */
      }
      location.reload();
    },
    'link',
  );
  const guide = btn(
    'Экскурсия по цеху',
    () => {
      ui.closeModal();
      tour();
    },
    'ghost',
  );
  guide.disabled = !!why;
  ui.openModal({
    title: 'Меню',
    body: [
      guide,
      ...(why ? [text(why, 'dim')] : []),
      el('h3', '', 'Звук'),
      vol('all', 'Громкость', 0.8),
      vol('radio', 'Радио', 0.5),
      el('h3', '', 'Картинка'),
      seg(
        'Качество',
        [
          ['auto', 'Авто'],
          ['0', 'Быстро'],
          ['1', 'Средне'],
          ['2', 'Красиво'],
        ],
        q,
        v => {
          try {
            v === 'auto' ? localStorage.removeItem('mlf:quality') : localStorage.setItem('mlf:quality', v);
          } catch {
            /* */
          }
          location.reload();
        },
      ).el,
      text('Смена качества перезагрузит страницу. Заказ сохранится.', 'dim'),
      el('h3', '', 'Управление'),
      text(
        'Тяните, чтобы осмотреться. Колесо или два пальца приближают. Клавиши: H весь цех, X разрезы, J энциклопедия, N ночь, M звук, Esc назад к делу.',
      ),
      erase,
    ],
  });
}
