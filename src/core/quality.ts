import type { Quality } from './types';
/** Уровень качества из адреса или настроек; всё, кроме «0», «1» и «2», — не уровень. */
export const parseQuality = (s: string | null | undefined): Quality['level'] | null =>
  s === '0' ? 0 : s === '1' ? 1 : s === '2' ? 2 : null;
/** Порядок: адрес → настройка → по устройству. */
export const chooseLevel = (url: string | null, saved: string | null, mobile: boolean): Quality['level'] =>
  parseQuality(url) ?? parseQuality(saved) ?? (mobile ? 1 : 2);
