// Экскурсия «От розетки до детали»: остановки по порядку. Ведёт гейм-дизайнер.
import type { PoseId } from '../core/layout';
export interface Stop {
  pose: PoseId;
  title: string;
  /** Подписи по очереди, каждая — кадр остановки. */
  frames: {
    text: string;
    /** Что показать в музее: выделенный узел и число 0..1 (накачка, разнос, скорость). Для зоны реза — номер примера из CUT_DEMOS. */
    part?: number | null;
    k?: number;
    demo?: number;
  }[];
  card?: string;
}
export const TOUR: Stop[] = [];
/** Примеры для зоны реза: хороший режим, слишком быстро, перегрев, расфокус. */
export const CUT_DEMOS: { mat: import('./schema').MatId; t: number; set: import('./schema').CutSet; name: string }[] = [];
