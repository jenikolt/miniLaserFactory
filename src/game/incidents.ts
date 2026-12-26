import type { Cam, CutResult, CutSet, HeadState, Incident, Order } from './schema';
/** Происшествия будущего реза: зависят от решений игрока, а не от случая (0–2 штуки). seed — номер смены. */
export function incidents(_o: Order, _cam: Cam, _set: CutSet, _head: HeadState, _r: CutResult, _seed: number): Incident[] {
  return [];
}
