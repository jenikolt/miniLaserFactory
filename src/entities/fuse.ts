// Подвижная модель за один-два вызова отрисовки: непрозрачные детали всех материалов сливаются в одну сетку,
// цвет, шероховатость и металл лежат в вершинах, подвижные узлы становятся костями с жёсткой привязкой.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { dress } from '../art/shade';
import type { MatName } from '../core/types';
let mixMat: THREE.MeshStandardMaterial | null = null;
/** Общий материал: оттенок и блеск из вершин, фактура — средняя для цеха. */
export function mix(): THREE.MeshStandardMaterial {
  if (mixMat) return mixMat;
  const m = (mixMat = dress(new THREE.MeshStandardMaterial({ name: 'entity-mix', vertexColors: true, roughness: 1, metalness: 1 }), {
      grime: 0.18,
      scratch: 0.25,
      wear: 0.35,
      dust: 0.3,
      peel: 0.05,
      peelT: 0.2,
      under: 0x9a9c98,
    })),
    look = m.onBeforeCompile;
  m.onBeforeCompile = function (this: THREE.Material, p, r) {
    look.call(this, p, r);
    p.vertexShader = p.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aRM; varying vec3 vRM;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRM = aRM;');
    p.fragmentShader = p.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRM;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRM.x;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRM.y;')
      // огоньки: свет в третьем числе, гаснут вместе с питанием цеха
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * vRM.z * aENV.y;');
  };
  m.customProgramCacheKey = () => 'entity-mix';
  return m;
}
const own = (m: THREE.Material) =>
  m.transparent || /^screen$|^sheet:|^console-screen$/.test(m.name) || !(m as THREE.MeshStandardMaterial).isMeshStandardMaterial;
/** keep — материалы, которые остаются отдельными (дерево ящика с рисунком); узлы с userData.solo не трогаются. */
export function fuse(root: THREE.Object3D, keep: MatName[] = [], reach = 1.25) {
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert(),
    holders: THREE.Object3D[] = [],
    bins = new Map<string, { mat: THREE.Material; geo: THREE.BufferGeometry[]; bone: Uint16Array[]; cast: boolean }>(),
    dead: THREE.Mesh[] = [];
  const holder = (o: THREE.Object3D): number => {
    let p: THREE.Object3D = o;
    while (p !== root && !p.userData.dynamic) p = p.parent!;
    let i = holders.indexOf(p);
    if (i < 0) i = holders.push(p) - 1;
    return i;
  };
  const walk = (o: THREE.Object3D) => {
    if (o.userData.solo || (!o.visible && !(o as THREE.Mesh).isMesh)) return;
    const m = o as THREE.Mesh;
    if (
      m.isMesh &&
      m.visible &&
      !Array.isArray(m.material) &&
      !(m as THREE.InstancedMesh).isInstancedMesh &&
      m.geometry.attributes.position
    ) {
      const src = m.material as THREE.MeshStandardMaterial,
        alone = own(src) || keep.includes(src.name as MatName),
        b = holder(m),
        g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(),
        n = g.attributes.position.count;
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
      for (const k of Object.keys(g.attributes)) {
        const a = g.attributes[k],
          f = new Float32Array(n * a.itemSize);
        for (let i = 0; i < n; i++) for (let j = 0; j < a.itemSize; j++) f[i * a.itemSize + j] = a.getComponent(i, j);
        g.setAttribute(k, new THREE.BufferAttribute(f, a.itemSize));
      }
      g.applyMatrix4(inv.clone().multiply(m.matrixWorld));
      if (!alone) {
        // рисунок дерева и кирпича темнее единицы — вернуть заявленный оттенок
        const lit = src.name.startsWith('glow'),
          c = lit ? src.emissive.clone() : src.color.clone().multiplyScalar(src.map ? 0.62 : 1),
          col = new Float32Array(n * 3),
          rm = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) {
          col[i * 3] = c.r;
          col[i * 3 + 1] = c.g;
          col[i * 3 + 2] = c.b;
          rm[i * 3] = src.roughness;
          rm[i * 3 + 1] = src.metalness;
          rm[i * 3 + 2] = lit ? src.emissiveIntensity : 0;
        }
        g.deleteAttribute('uv');
        g.setAttribute('color', new THREE.BufferAttribute(col, 3));
        g.setAttribute('aRM', new THREE.BufferAttribute(rm, 3));
      }
      const mat = alone ? src : mix(),
        cast = !mat.transparent && src.name !== 'glowLamp';
      let e = bins.get(mat.uuid);
      if (!e) bins.set(mat.uuid, (e = { mat, geo: [], bone: [], cast }));
      e.geo.push(g);
      e.bone.push(new Uint16Array(n).fill(b));
      dead.push(m);
    }
    [...o.children].forEach(walk);
  };
  [...root.children].forEach(walk);
  if (!dead.length) return root;
  const rigid = holders.length === 1 && holders[0] === root;
  let skel: THREE.Skeleton | null = null;
  if (!rigid) {
    const bones = holders.map(h => {
      const b = new THREE.Bone();
      h.add(b);
      return b;
    });
    skel = new THREE.Skeleton(
      bones,
      holders.map(h => h.matrixWorld.clone().invert().multiply(root.matrixWorld)),
    );
  }
  for (const { mat, geo, bone, cast } of bins.values()) {
    const g = geo.length > 1 ? mergeGeometries(geo) : geo[0];
    if (!g) {
      console.warn('Слияние не удалось', mat.name);
      continue;
    }
    let s: THREE.Mesh;
    if (skel) {
      const n = g.attributes.position.count,
        si = new Uint16Array(n * 4),
        sw = new Float32Array(n * 4);
      let k = 0;
      for (const part of bone)
        for (const b of part) {
          si[k * 4] = b;
          sw[k++ * 4] = 1;
        }
      g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
      g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
      const q = new THREE.SkinnedMesh(g, mat);
      g.computeBoundingSphere();
      q.boundingSphere = g.boundingSphere!.clone();
      q.boundingSphere.radius *= reach;
      root.add(q);
      q.bind(skel, new THREE.Matrix4());
      s = q;
    } else root.add((s = new THREE.Mesh(g, mat)));
    s.castShadow = cast;
    s.receiveShadow = true;
    if (mat.transparent) s.renderOrder = 5;
    if (geo.length > 1) geo.forEach(q => q.dispose());
  }
  for (const m of dead) {
    if (m.children.length || m.userData.dynamic) {
      m.geometry = new THREE.BufferGeometry();
      m.castShadow = false;
      m.layers.disableAll();
    } else m.removeFromParent();
  }
  return root;
}
