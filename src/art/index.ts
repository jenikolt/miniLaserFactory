import * as THREE from 'three';
import type { Ctx, MatName, Part } from '../core/types';
import { MATERIALS } from '../game/data';
/** Художник: материалы, свет, фон. Кадр собирает post.ts. Заготовка ведущего: плоские цвета. */
const COL: Partial<Record<MatName, number>> = {
  ivory: 0xece5d3,
  vermil: 0xd2452c,
  deep: 0x2c4a40,
  green: 0x5f8270,
  yellow: 0xe9b92f,
  blue: 0x3d6a8f,
  dark: 0x2b2f30,
  white: 0xf5f1e6,
  grey: 0x8b9488,
  steel: 0xa9b0b3,
  zinc: 0x7f888b,
  copper: 0xc27a4a,
  brass: 0xd9a441,
  wood: 0xb98552,
  woodDark: 0x8a5d38,
  wall: 0xe8e2d0,
  wallGreen: 0x5f8270,
  floor: 0xa9b3a6,
  concrete: 0x9aa197,
};
export function createArt(ctx: Ctx): Part {
  const lib = new Map<string, THREE.Material>();
  ctx.mats = {
    get(n) {
      let m = lib.get(n);
      if (!m) lib.set(n, (m = new THREE.MeshStandardMaterial({ name: n, color: COL[n] ?? 0xb0aca0, roughness: 0.6 })));
      return m;
    },
    sheet(k) {
      let m = lib.get('sheet:' + k);
      if (!m)
        lib.set(
          'sheet:' + k,
          (m = new THREE.MeshStandardMaterial({
            name: 'sheet:' + k,
            color: MATERIALS[k].color,
            roughness: MATERIALS[k].rough,
            metalness: 0.5,
          })),
        );
      return m;
    },
  };
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
  sun.position.set(6, 11, 8);
  ctx.scene.add(sun, new THREE.HemisphereLight(0xf4f8f2, 0x7c7a68, 1.4));
  return {};
}
