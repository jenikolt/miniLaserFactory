import type { Ctx, Part } from '../core/types';
import { createMuseum } from './rooms/museum';
import { createOffice } from './rooms/office';
import { createRest } from './rooms/rest';
import { createService } from './rooms/service';
import { createWalls } from './rooms/walls';
import { createYard } from './rooms/yard';
/** Декоратор 2: контора, оптика, ОТК, отдых, стены, площадка за воротами, музейный зал. */
export function createRooms(ctx: Ctx): Part {
  const parts = [createOffice(ctx), createService(ctx), createRest(ctx), createWalls(ctx), createYard(ctx), createMuseum(ctx)].filter(
    p => p.update,
  );
  return {
    update(dt, t) {
      for (const p of parts) p.update!(dt, t);
    },
  };
}
