import { CLEAN, evaluate, ideal } from '../../game/sim';
import type { CutIn } from './state';
/** Хороший рез, пока игра не задала свой. */
export function clean(): CutIn {
  const set = ideal('steel', 6, 4);
  return {
    set,
    mat: 'steel',
    t: 6,
    result: { ...evaluate('steel', 6, set, CLEAN), lag: 0.08, dross: 0, heat: 0, ox: 0.1, skew: 0 },
    head: CLEAN,
    run: true,
  };
}
