// Общее для сущностей: простые формы, поиск узлов моделей, прерываемые движения.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { bake } from '../core/bake';
import { ease, tween } from '../core/anim';
import type { Ctx, MatName, V3 } from '../core/types';
export const TAU = Math.PI * 2;
/** Подвижное: ядро не склеивает и не прячет. */
export const dyn = <T extends THREE.Object3D>(o: T): T => {
  o.userData.dynamic = true;
  return o;
};
/** Сборка из простых форм; build() склеивает их по материалам. */
export class Rough {
  g = new THREE.Group();
  constructor(private ctx: Ctx) {}
  add(mat: MatName | THREE.Material, geo: THREE.BufferGeometry, at: V3, rot: V3 = [0, 0, 0]) {
    const m = new THREE.Mesh(geo, typeof mat === 'string' ? this.ctx.mats.get(mat) : mat);
    m.position.set(...at);
    m.rotation.set(...rot);
    m.castShadow = m.receiveShadow = true;
    this.g.add(m);
    return this;
  }
  /** y — нижняя грань. */
  box(mat: MatName, [w, h, d]: V3, [x, y, z]: V3, r = 0.012, rot?: V3) {
    const q = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
    return this.add(mat, q > 0.002 ? new RoundedBoxGeometry(w, h, d, 1, q) : new THREE.BoxGeometry(w, h, d), [x, y + h / 2, z], rot);
  }
  cyl(mat: MatName, [rt, rb, h, seg = 18]: [number, number, number, number?], [x, y, z]: V3, rot?: V3) {
    return this.add(mat, new THREE.CylinderGeometry(rt, rb, h, seg), [x, y + h / 2, z], rot);
  }
  ball(mat: MatName, r: number, at: V3) {
    return this.add(mat, new THREE.SphereGeometry(r, 16, 12), at);
  }
  child(name: string, at: V3, o: THREE.Object3D) {
    const n = dyn(new THREE.Group());
    n.name = name;
    n.position.set(...at);
    n.add(o);
    this.g.add(n);
    return this;
  }
  build() {
    bake(this.g);
    return this.g;
  }
}
/** Модель Blender или простая форма, пока её нет. */
export function take(ctx: Ctx, name: string, rough: () => THREE.Group) {
  if (ctx.assets.has(name)) return ctx.assets.model(name);
  const g = new THREE.Group();
  g.name = name;
  g.add(rough());
  return g;
}
/** Подвижный узел модели по имени; если его нет — пустышка, чтобы движение не падало. */
export function node(root: THREE.Object3D, name: string): THREE.Object3D {
  let r: THREE.Object3D | null = null;
  root.traverse(o => {
    if (!r && o !== root && o.name === name) r = o;
  });
  if (!r) {
    r = new THREE.Group();
    (r as THREE.Group).name = name;
    root.add(r);
  }
  return dyn(r);
}
/** Одна «дорожка» движения: новое действие обрывает старое, но старые обещания всё равно завершаются. */
export class Track {
  private id = 0;
  stop() {
    this.id++;
  }
  /** Начать цепочку: возвращает проверку «я ещё главный». */
  begin() {
    const me = ++this.id;
    return () => me === this.id;
  }
  run(alive: () => boolean, d: number, fn: (k: number) => void, e = ease.io): Promise<boolean> {
    if (!alive()) return Promise.resolve(false);
    return tween(d, k => alive() && fn(k), e).then(alive);
  }
}
/** Лампа со своей яркостью. */
export function lamp(color: number) {
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.35), emissive: color, roughness: 0.35 });
  m.emissiveIntensity = 0;
  return m;
}
/** Все сетки узла получают материал. */
export function paint(o: THREE.Object3D, m: THREE.Material, only?: (name: string) => boolean) {
  o.traverse(q => {
    const x = q as THREE.Mesh;
    if (x.isMesh && (!only || only((x.material as THREE.Material).name))) x.material = m;
  });
}
export function eachMesh(o: THREE.Object3D, f: (m: THREE.Mesh) => void) {
  o.traverse(q => (q as THREE.Mesh).isMesh && f(q as THREE.Mesh));
}
export const v3 = (a: readonly number[]) => new THREE.Vector3(a[0], a[1], a[2]);
/** Угол в пределах −π..π. */
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
