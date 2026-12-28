import * as THREE from 'three';
import type { Ctx, Part } from '../core/types';
import { createBackdrop } from './backdrop';
import { createLights } from './lights';
import { createMats } from './materials';
import { patchStandard } from './shade';
/** Картинки с готовым цветом; остальные текстуры — служебные карты. */
export const PICTURES = ['poster_a', 'poster_b', 'poster_c', 'view_day', 'view_night', 'calendar'];
/** Художник: материалы, свет, фон. Кадр собирает post.ts. */
export function createArt(ctx: Ctx): Part {
  for (const n of PICTURES) {
    const t = ctx.assets.texture(n);
    if (!t) continue;
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  }
  // правка шейдера — до первой компиляции
  patchStandard(n => ctx.assets.texture(n), ctx.quality.level);
  ctx.mats = createMats(ctx);
  const lights = createLights(ctx);
  createBackdrop(ctx);
  return { update: (dt, t) => lights.update(dt, t) };
}
