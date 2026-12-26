// Инженер процесса: искры и дым реза в цехе, живые экспонаты музея разрезов. Заполняет ctx.process.
import * as THREE from 'three';
import type { Ctx, Part } from '../core/types';
import { EXHIBIT_AT, type ExhibitId } from '../core/layout';
import { CutZone } from './cut/zone';

interface Exhibit {
  root: THREE.Object3D;
  update(dt: number): void;
}
export function createProcess(ctx: Ctx): Part {
  const hall = ctx.group('exhibit'),
    cut = new CutZone(ctx),
    all: Partial<Record<ExhibitId, Exhibit>> = { cut };
  const balls: [Exhibit, THREE.Sphere][] = [];
  for (const id in all) {
    const e = all[id as ExhibitId]!,
      p = EXHIBIT_AT[id as ExhibitId];
    e.root.position.set(...p);
    hall.add(e.root);
    balls.push([e, new THREE.Sphere(new THREE.Vector3(p[0], p[1] + 1.3, p[2]), 2.6)]);
  }
  ctx.process = {
    cutting() {},
    exhibits: { source() {}, head() {}, cut: o => cut.set(o), motion() {} },
  };
  const fr = new THREE.Frustum(),
    mx = new THREE.Matrix4();
  return {
    update(dt) {
      if (!hall.visible) return;
      fr.setFromProjectionMatrix(mx.multiplyMatrices(ctx.camera.projectionMatrix, ctx.camera.matrixWorldInverse));
      for (const [e, s] of balls) if ((e.root.visible = fr.intersectsSphere(s))) e.update(dt);
    },
  };
}
