// Инженер процесса: искры и дым реза в цехе, живые экспонаты музея разрезов. Заполняет ctx.process.
import * as THREE from 'three';
import type { Ctx, Part } from '../core/types';
import type { GasId } from '../game/schema';
import { EXHIBIT_AT, type ExhibitId } from '../core/layout';
import { CutZone } from './cut/zone';
import { SourceExhibit } from './source';
import { HeadExhibit } from './head';
import { MotionExhibit } from './motion';
import { ShopCut } from './shopcut';
import { addTaps } from './taps';

export function createProcess(ctx: Ctx): Part {
  const hall = ctx.group('exhibit'),
    x = { source: new SourceExhibit(ctx), head: new HeadExhibit(ctx), cut: new CutZone(ctx), motion: new MotionExhibit(ctx) },
    shop = new ShopCut(ctx),
    list = (Object.keys(x) as ExhibitId[]).map(id => {
      const e = x[id],
        p = EXHIBIT_AT[id],
        top = new THREE.Group();
      top.userData.dynamic = true;
      top.position.set(...p);
      top.add(e.root);
      hall.add(top);
      addTaps(ctx, id, top);
      return { e, top, ball: new THREE.Sphere(new THREE.Vector3(p[0], p[1] + 1.3, p[2]), 2.5) };
    });
  ctx.group('machine').add(shop.root);
  // какой газ идёт, цех уже знает: вентиль открывает игра
  const util = ctx.entities.utility,
    valve = util.gas;
  let gas: GasId = 'n2';
  util.gas = (g, bar) => {
    if (g) gas = g;
    valve.call(util, g, bar);
  };
  ctx.process = {
    cutting: o => shop.set(o, gas),
    exhibits: { source: o => x.source.set(o), head: o => x.head.set(o), cut: o => x.cut.set(o), motion: o => x.motion.set(o) },
  };
  const fr = new THREE.Frustum(),
    mx = new THREE.Matrix4(),
    arc = ctx.env.arc;
  let lit = false;
  return {
    update(dt) {
      shop.update(dt);
      let seen = false;
      if (hall.visible) {
        fr.setFromProjectionMatrix(mx.multiplyMatrices(ctx.camera.projectionMatrix, ctx.camera.matrixWorldInverse));
        for (const { e, top, ball } of list) if ((top.visible = fr.intersectsSphere(ball))) e.update(dt);
        seen = list[2].top.visible;
      }
      // зона реза подсвечивает музей тем же светом, что и рез в цехе
      if (shop.busy) return;
      const k = seen ? x.cut.light() : 0;
      if (k > 0.01) {
        arc.pos.copy(x.cut.hot);
        arc.k = 0.55 * k * (0.92 + 0.08 * Math.sin(x.cut.st.u.uTime.value * 53));
        lit = true;
      } else if (lit) {
        arc.k = 0;
        lit = false;
      }
    },
  };
}
