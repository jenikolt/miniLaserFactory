// Модель экспоната: узлы по именам, замена материалов, ломаная как кривая.
import * as THREE from 'three';
import type { Ctx, MatName } from '../core/types';

export function exhibit(ctx: Ctx, name: string) {
  const root = ctx.assets.model(name);
  root.userData.dynamic = true;
  return {
    root,
    /** Узел модели; нет такого — пустая группа, чтобы экспонат не упал. */
    node: (n: string): THREE.Object3D => root.getObjectByName(n) ?? new THREE.Group(),
  };
}
/** Сетки узла с этим материалом. */
export function meshes(o: THREE.Object3D, mat: MatName) {
  const out: THREE.Mesh[] = [];
  o.traverse(q => {
    const m = q as THREE.Mesh;
    if (m.isMesh && !Array.isArray(m.material) && m.material.name === mat) out.push(m);
  });
  return out;
}
export const swap = (o: THREE.Object3D, from: MatName, to: THREE.Material) => meshes(o, from).forEach(m => (m.material = to));
/** Кривая по частым точкам. */
export class Poly extends THREE.Curve<THREE.Vector3> {
  constructor(private p: THREE.Vector3[]) {
    super();
    this.arcLengthDivisions = Math.max(200, p.length * 2);
  }
  override getPoint(t: number, out = new THREE.Vector3()) {
    const f = Math.min(1, Math.max(0, t)) * (this.p.length - 1),
      i = Math.min(this.p.length - 2, Math.floor(f));
    return out.lerpVectors(this.p[i], this.p[i + 1], f - i);
  }
}
/** Те же сплайны, что у модельера (Catmull — Rom), частыми точками. */
export const spline = (pts: [number, number, number][], n: number) =>
  new THREE.CatmullRomCurve3(
    pts.map(p => new THREE.Vector3(...p)),
    false,
    'catmullrom',
    0.5,
  ).getPoints((pts.length - 1) * n);
