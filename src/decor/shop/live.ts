// Все живые мелочи цеха — одна сетка: касание двигает кость, а не отдельный предмет, и на всех хватает двух вызовов отрисовки.
import * as THREE from 'three';
import type { Ctx } from '../../core/types';
import { fuse } from '../../entities/fuse';

/** Волокно картона, бумаги и кожи высветляет цвет, а в общей сетке карты волокна нет: оттенок поправляем заранее. */
const FIBROUS = /^(cardboard|leather|paper|cloth)$/;
function airy(m: THREE.Mesh) {
  const src = m.material as THREE.MeshStandardMaterial;
  if (!src || !FIBROUS.test(src.name)) return;
  const { r, g, b } = src.color,
    up = (v: number) => Math.min(0.92, v * 1.7 + 0.05),
    c = new THREE.MeshStandardMaterial({ name: src.name, roughness: src.roughness });
  c.color.setRGB(up(r) * 0.85, up(g) * 1.02, up(b) * 1.12);
  m.material = c;
}

/** nodes — подвижные узлы под корнями областей. Надписи остаются своими сетками в общем атласе. */
export function unite(ctx: Ctx, nodes: THREE.Object3D[]) {
  const { scene } = ctx,
    path = new Set<THREE.Object3D>(),
    hidden: THREE.Object3D[] = [],
    hide = (o: THREE.Object3D) => {
      if (o.userData.solo) return;
      o.userData.solo = true;
      hidden.push(o);
    };
  for (const n of nodes) {
    n.userData.dynamic = true;
    n.traverse(o => ((o as THREE.Mesh).material as THREE.Material | undefined)?.name?.startsWith('sign:') && hide(o));
    if (ctx.quality.level) n.traverse(o => airy(o as THREE.Mesh));
    for (let p: THREE.Object3D | null = n; p; p = p.parent) path.add(p);
  }
  const live = new Set(nodes);
  // остальная обстановка слияния не касается
  for (const p of path) if (!live.has(p)) for (const c of p.children) if (!path.has(c)) hide(c);
  const was = scene.children.length;
  fuse(scene);
  for (const m of scene.children.slice(was)) {
    m.name = 'живое';
    ctx.group('machine').add(m);
  }
  for (const o of hidden) delete o.userData.solo;
}
