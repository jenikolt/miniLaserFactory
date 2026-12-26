import type { Ctx } from '../core/types';
export interface Post {
  resize(w: number, h: number, pr: number): void;
  render(dt: number): void;
}
/** Сборка кадра. Заготовка ведущего: прямой вывод. */
export function createPost(ctx: Ctx): Post {
  return { resize() {}, render: () => ctx.renderer.render(ctx.scene, ctx.camera) };
}
