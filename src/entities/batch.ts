// Партия деталей: одна сетка на все копии. Деталь лежит на листе, в стопке, на тележке, в ящике или летит.
import * as THREE from 'three';
import { rng } from '../core/anim';
import type { Item, Shape } from '../game/schema';
import type { Ctx } from '../core/types';
import { bbox } from '../game/geo';
import { dyn } from './kit';
import { partGeometry } from './plate';
import { onSheet, rolledMat } from './seam';
export type Place = 'sheet' | 'fly' | 'sort' | 'cart' | 'crate' | 'gone';
/** x, y, z — мировая точка середины нижней грани; pitch — наклон вокруг X (π — перевёрнута), yaw — поворот на столе. */
export interface Piece {
  at: Place;
  /** Порядковый номер в стопках. */
  slot: number;
  x: number;
  y: number;
  z: number;
  pitch: number;
  yaw: number;
  roll: number;
  /** Высота над опорой и наклон детали, которая встала на ребро. */
  up: number;
  loose: number;
  burr: number;
}
const E = new THREE.Euler(0, 0, 0, 'YXZ'),
  Q = new THREE.Quaternion(),
  P = new THREE.Vector3(),
  S = new THREE.Vector3(),
  M = new THREE.Matrix4();
export class Batch {
  readonly list: Piece[];
  readonly w: number;
  readonly h: number;
  readonly cx: number;
  readonly cy: number;
  readonly mesh: THREE.InstancedMesh;
  private burr: THREE.InstancedMesh;
  private dirty = true;
  constructor(
    ctx: Ctx,
    parent: THREE.Object3D,
    readonly shape: Shape,
    readonly items: Item[],
    readonly d: number,
    readonly mat: THREE.Material,
    readonly dross: number,
  ) {
    const b = bbox(shape.outline),
      r = rng(items.length * 97 + shape.outline.length);
    this.w = b.w;
    this.h = b.h;
    this.cx = (b.x0 + b.x1) / 2;
    this.cy = (b.y0 + b.y1) / 2;
    this.list = items.map(() => ({
      at: 'sheet',
      slot: -1,
      x: 0,
      y: 0,
      z: 0,
      pitch: 0,
      yaw: 0,
      roll: 0,
      up: 0,
      loose: (r() - 0.5) * 0.02,
      burr: 1,
    }));
    this.mesh = dyn(new THREE.InstancedMesh(onSheet(partGeometry(shape, d), items), rolledMat(mat, ctx.quality.level), items.length));
    this.burr = dyn(new THREE.InstancedMesh(burrGeometry(shape, 0.004 + dross * 0.02), ctx.mats.get('iron'), items.length));
    for (const m of [this.mesh, this.burr]) {
      m.frustumCulled = false;
      m.castShadow = m === this.mesh;
      m.receiveShadow = true;
      parent.add(m);
    }
  }
  touch() {
    this.dirty = true;
  }
  count(at: Place) {
    let n = 0;
    for (const p of this.list) if (p.at === at) n++;
    return n;
  }
  /** Записать матрицы, если что-то двигалось. */
  flush() {
    if (!this.dirty) return;
    this.dirty = false;
    this.list.forEach((p, i) => {
      E.set(p.pitch - Math.PI / 2, p.yaw, p.roll);
      Q.setFromEuler(E);
      const k = p.at === 'gone' ? 0 : 1;
      M.compose(P.set(p.x, p.y, p.z), Q, S.setScalar(k));
      this.mesh.setMatrixAt(i, M);
      M.compose(P, Q, S.set(k, k, k * p.burr));
      if (p.burr < 0.02) M.makeScale(0, 0, 0);
      this.burr.setMatrixAt(i, M);
    });
    this.mesh.instanceMatrix.needsUpdate = this.burr.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    for (const m of [this.mesh, this.burr]) {
      m.removeFromParent();
      m.geometry.dispose();
      m.dispose();
    }
  }
}
/** Грат: рваная кромка снизу по контуру. */
function burrGeometry(s: Shape, len: number) {
  const pts: number[] = [],
    r = rng(5);
  for (const ring of [s.outline, ...s.holes])
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i],
        b = ring[(i + 1) % ring.length],
        L = Math.hypot(b[0] - a[0], b[1] - a[1]),
        n = Math.max(1, Math.round(L / 0.016));
      for (let j = 0; j < n; j++) {
        const u = j / n,
          v = (j + 1) / n,
          m = (u + v) / 2,
          x = (k: number) => a[0] + (b[0] - a[0]) * k,
          y = (k: number) => a[1] + (b[1] - a[1]) * k;
        pts.push(x(u), y(u), 0.001, x(v), y(v), 0.001, x(m), y(m), -len * (0.35 + r()));
      }
    }
  const g = new THREE.BufferGeometry(),
    // обе стороны лепестков
    all = pts.slice();
  for (let i = 0; i < pts.length; i += 9)
    all.push(pts[i + 3], pts[i + 4], pts[i + 5], pts[i], pts[i + 1], pts[i + 2], pts[i + 6], pts[i + 7], pts[i + 8]);
  g.setAttribute('position', new THREE.Float32BufferAttribute(all, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((all.length / 3) * 2), 2));
  g.computeVertexNormals();
  return g;
}
