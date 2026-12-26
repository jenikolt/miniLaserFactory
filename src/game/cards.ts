// Энциклопедия цеха. Тексты и схемы лежат по темам в cards/. Ведёт гейм-дизайнер.
import type { Card } from './schema';
import { BEAM } from './cards/beam';
import { CUT } from './cards/cut';
import { MACHINE_CARDS } from './cards/machine';
import { PROCESS } from './cards/process';
import { METALS, SAFETY } from './cards/safety';
export const CARDS: Card[] = [...BEAM, ...CUT, ...MACHINE_CARDS, ...PROCESS, ...SAFETY, ...METALS];
/** Названия разделов в порядке показа. */
export const GROUPS: Record<Card['group'], string> = {
  beam: 'Луч',
  cut: 'Рез',
  machine: 'Станок',
  process: 'Работа',
  safety: 'Безопасность',
  metal: 'Металлы',
};
export const card = (id: string) => CARDS.find(c => c.id === id) ?? null;
