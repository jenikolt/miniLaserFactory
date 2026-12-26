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
