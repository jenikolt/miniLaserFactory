import type { Card } from './schema';
/** Энциклопедия цеха. Ведёт гейм-дизайнер. */
export const CARDS: Card[] = [];
export const card = (id: string) => CARDS.find(c => c.id === id) ?? null;
