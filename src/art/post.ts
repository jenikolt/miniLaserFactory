import * as THREE from 'three';
import type { Ctx } from '../core/types';
export interface Post {
  resize(w: number, h: number, pr: number): void;
  render(dt: number): void;
}
/** Сборка кадра. Пока прямой вывод. */
export function createPost(ctx: Ctx): Post {
  ctx.renderer.toneMapping = THREE.NeutralToneMapping;
  ctx.renderer.toneMappingExposure = 0.9;
  return { resize() {}, render: () => ctx.renderer.render(ctx.scene, ctx.camera) };
}
