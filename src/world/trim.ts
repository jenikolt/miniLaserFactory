// Скрытые грани: низ вещей на полу и тыл того, что прижато к стенам. Камера всегда смотрит с юга и сверху, этих граней ей не увидеть.
import * as THREE from 'three';
import { HALL } from '../core/layout';
/** Низ ниже этой высоты лежит на полу или уходит в подставку. */
const FLOOR = 0.045;
/** Слой у стены: от стыка утеплителя с наружной панелью до мелочи, прижатой к штукатурке. Наружная панель нужна тени. */
const IN = -0.25,
  ON = 0.06;
export function trim(root: THREE.Object3D) {
  root.updateWorldMatrix(true, true);
  const p = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()],
    n = new THREE.Vector3(),
    e = new THREE.Vector3(),
    within = (axis: 'x' | 'z', w: number) => p.every(v => v[axis] > w + IN && v[axis] < w + ON),
    hidden = () =>
      (n.y < -0.95 && p.every(v => v.y < FLOOR)) || (n.z < -0.95 && within('z', HALL.z0)) || (n.x < -0.95 && within('x', HALL.x0));
  const cut = (m: THREE.Mesh) => {
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry,
      pos = g.attributes.position,
      keep: number[] = [];
    for (let i = 0; i < pos.count; i += 3) {
      p.forEach((v, j) => v.fromBufferAttribute(pos, i + j).applyMatrix4(m.matrixWorld));
      n.subVectors(p[1], p[0]).cross(e.subVectors(p[2], p[0])).normalize();
      if (!hidden()) keep.push(i, i + 1, i + 2);
    }
    if (keep.length === pos.count || !keep.length) return;
    const q = new THREE.BufferGeometry();
    for (const [name, a] of Object.entries(g.attributes)) {
      const s = a.itemSize,
        out = new Float32Array(keep.length * s);
      keep.forEach((v, i) => {
        for (let c = 0; c < s; c++) out[i * s + c] = a.getComponent(v, c);
      });
      q.setAttribute(name, new THREE.BufferAttribute(out, s));
    }
    m.geometry = q;
  };
  const walk = (o: THREE.Object3D) => {
    if (o.userData.dynamic || !o.visible) return;
    const m = o as THREE.Mesh;
    if (m.isMesh && !(m as THREE.InstancedMesh).isInstancedMesh && !(m.material as THREE.Material).transparent) cut(m);
    o.children.forEach(walk);
  };
  root.children.forEach(walk);
}
