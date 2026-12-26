import * as THREE from 'three';
import type { Ctx, Part } from '../core/types';
import { HALL } from '../core/layout';
/** Архитектор: здание цеха, подставка макета, контора, ворота, площадка за ними, музейный зал. Заготовка ведущего: пол. */
export function createWorld(ctx: Ctx): Part {
  const f = new THREE.Mesh(new THREE.BoxGeometry(HALL.x1 - HALL.x0, 0.2, HALL.z1 - HALL.z0).translate(0, -0.1, 0), ctx.mats.get('floor'));
  ctx.group('hall').add(f);
  return {};
}
