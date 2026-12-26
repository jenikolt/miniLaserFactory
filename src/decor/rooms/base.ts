// Общее для комнат: набор примитивов области, модели по именам, живые предметы, короткие движения.
import * as THREE from 'three';
import type { AreaId, Ctx, SoundName, Tap, V3 } from '../../core/types';
import { ease, tween } from '../../core/anim';
import { fuse } from '../../entities/fuse';
import { Kit } from '../../world/kit';

export type TapOpt = Pick<Tap, 'say' | 'card' | 'onTap'>;
export class Room extends Kit {
  constructor(ctx: Ctx, area: AreaId | THREE.Object3D) {
    super(ctx, typeof area === 'string' ? ctx.group(area) : area);
  }
  /** Модель на место; пока её нет в наборе — пустой узел, а не коробка. */
  put(name: string, p: V3, ry = 0, s = 1) {
    if (this.ctx.assets.has(name)) return this.model(name, p, ry, s);
    console.warn('Комнаты ждут модель', name);
    return this.group(p, [0, ry, 0]);
  }
  /** То же, но подвижная целиком: сливается в один-два вызова. nodes — узлы, которые двигаются отдельно. */
  live(name: string, p: V3, ry = 0, nodes: string[] = []) {
    const g = this.put(name, p, ry);
    g.userData.dynamic = true;
    for (const n of nodes) {
      const o = node(g, n);
      if (o) o.userData.dynamic = true;
    }
    fuse(g);
    return g;
  }
  tap(id: string, label: Tap['label'], size: V3, at: V3, o: TapOpt = {}) {
    this.ctx.taps.add({ id: 'rooms:' + id, obj: this.hit(size, at), label, ...o });
  }
  sound(n: SoundName, at: V3, gain = 1, rate = 1) {
    this.ctx.audio.play(n, { pos: new THREE.Vector3(...at), gain, rate });
  }
}
/** Повторное касание во время движения ничего не ломает. */
export function once(f: () => Promise<unknown>) {
  let busy = false;
  return () => {
    if (busy) return;
    busy = true;
    void f().finally(() => (busy = false));
  };
}
/** Покачивание с затуханием вокруг основания. */
export const sway = (o: THREE.Object3D, amp = 0.14, sec = 1.1, waves = 3) => {
  const z = o.rotation.z;
  return tween(sec, k => (o.rotation.z = z + Math.sin(k * Math.PI * 2 * waves) * amp * (1 - k)), ease.lin);
};
/** Подскок на h метров. */
export const hop = (o: THREE.Object3D, h = 0.12, sec = 0.45) => {
  const y = o.position.y;
  return tween(sec, k => (o.position.y = y + Math.sin(k * Math.PI) * h), ease.lin);
};
/** Реплики по кругу. */
export function cycle(list: string[]) {
  let i = -1;
  return () => list[(i = (i + 1) % list.length)];
}
/** Узел модели по имени; у повторов Blender дописывает .001 */
export function node(o: THREE.Object3D, name: string): THREE.Object3D | null {
  let r: THREE.Object3D | null = null;
  o.traverse(q => {
    if (!r && q.name.replace(/[._]\d+$/, '') === name) r = q;
  });
  return r;
}
