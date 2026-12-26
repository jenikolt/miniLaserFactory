// Архитектор: здание цеха, подставка макета, контора, ворота, эстакада, площадка за воротами, музейный зал.
import * as THREE from 'three';
import type { Ctx, Part } from '../core/types';
import { buildBase } from './base';
import { buildGate } from './gate';
import { glowSigns } from './kit';
import { buildLamps } from './lamps';
import { buildLines } from './lines';
import { buildMuseum } from './museum';
import { buildOffice } from './office';
import { buildWalls } from './walls';
import { buildYard } from './yard';
const DAY = new THREE.Color(1, 1, 1),
  NIGHT = new THREE.Color(0.07, 0.11, 0.19);
export function createWorld(ctx: Ctx): Part {
  buildBase(ctx);
  const view = buildWalls(ctx),
    lamps = buildLamps(ctx),
    gate = buildGate(ctx),
    office = buildOffice(ctx),
    lines = buildLines(ctx);
  buildYard(ctx);
  settle(ctx.group('hall'));
  const museum = buildMuseum(ctx);
  return {
    update(dt, t) {
      if (ctx.env.studio) return museum();
      glowSigns(ctx.env.power);
      view.color.lerpColors(DAY, NIGHT, ctx.env.night);
      lamps(dt);
      gate(dt, t);
      office(dt);
      lines(dt, t);
    },
  };
}
/** Кто отбрасывает тень, решает материал: иначе ядро не склеит одинаковые сетки с тенью и без, и вызовов станет вдвое больше. */
const CAST = new Set(['deep', 'white', 'wall', 'wallGreen', 'zinc', 'dark', 'cable', 'cableYellow', 'blue', 'woodDark', 'ivory', 'vermil']);
function settle(root: THREE.Object3D) {
  for (const o of root.children) {
    if (o.userData.dynamic) continue;
    const m = o as THREE.Mesh;
    if (m.isMesh && !(m as THREE.InstancedMesh).isInstancedMesh && m.renderOrder === 0) {
      m.castShadow = CAST.has((m.material as THREE.Material).name);
      m.receiveShadow = true;
    }
    settle(o);
  }
}
