// Фигурка из жёстких частей: сетки одного материала сливаются в одну скелетную, чтобы человек рисовался за несколько вызовов.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export function fuse(root: THREE.Object3D) {
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert(),
    bones: THREE.Bone[] = [],
    binds: THREE.Matrix4[] = [],
    index = new Map<THREE.Object3D, number>(),
    bins = new Map<string, { mat: THREE.Material; geo: THREE.BufferGeometry[] }>(),
    dead: THREE.Mesh[] = [];
  const boneOf = (o: THREE.Object3D): number => {
    let p: THREE.Object3D = o;
    while (p !== root && !p.userData.dynamic) p = p.parent!;
    let i = index.get(p);
    if (i === undefined) {
      i = bones.length;
      index.set(p, i);
      // узел остаётся узлом модели, кость лишь повторяет его матрицу
      const b = new THREE.Bone();
      p.add(b);
      bones.push(b);
      binds.push(p.matrixWorld.clone().invert());
    }
    return i;
  };
  root.traverse(o => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || Array.isArray(m.material) || m.material.transparent) return;
    const b = boneOf(m),
      g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()) as THREE.BufferGeometry;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    const n = g.attributes.position.count;
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    for (const k of Object.keys(g.attributes)) {
      const a = g.attributes[k];
      if (a.array instanceof Float32Array && !(a as unknown as { isInterleavedBufferAttribute?: boolean }).isInterleavedBufferAttribute) continue;
      const f = new Float32Array(a.count * a.itemSize);
      for (let i = 0; i < a.count; i++) for (let j = 0; j < a.itemSize; j++) f[i * a.itemSize + j] = a.getComponent(i, j);
      g.setAttribute(k, new THREE.BufferAttribute(f, a.itemSize));
    }
    g.applyMatrix4(inv.clone().multiply(m.matrixWorld));
    const si = new Uint16Array(n * 4),
      sw = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      si[i * 4] = b;
      sw[i * 4] = 1;
    }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    const e = bins.get(m.material.uuid);
    e ? e.geo.push(g) : bins.set(m.material.uuid, { mat: m.material, geo: [g] });
    dead.push(m);
  });
  if (!dead.length) return;
  const skel = new THREE.Skeleton(
    bones,
    binds.map(b => b.multiply(root.matrixWorld)),
  );
  for (const { mat, geo } of bins.values()) {
    const g = geo.length > 1 ? mergeGeometries(geo) : geo[0];
    if (!g) continue;
    const s = new THREE.SkinnedMesh(g, mat);
    s.castShadow = s.receiveShadow = true;
    s.frustumCulled = false;
    root.add(s);
    s.bind(skel, new THREE.Matrix4());
  }
  for (const m of dead) {
    if (m.children.length) m.geometry = new THREE.BufferGeometry();
    else m.removeFromParent();
  }
}
