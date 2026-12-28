// Инженер процесса: искры и дым реза в цехе, живые экспонаты музея разрезов. Заполняет ctx.process.
import * as THREE from 'three';
import type { Ctx, Part } from '../core/types';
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
  ctx.process = {
    cutting: o => shop.set(o),
    exhibits: { source: o => x.source.set(o), head: o => x.head.set(o), cut: o => x.cut.set(o), motion: o => x.motion.set(o) },
  };
  const fr = new THREE.Frustum(),
    mx = new THREE.Matrix4(),
    arc = ctx.env.arc;
  let lit = false;
  return {
    update(dt) {
      const museum = ctx.env.studio > 0;
      if (museum) shop.skip(dt);
      else shop.update(dt);
      let seen = false;
      if (hall.visible) {
        fr.setFromProjectionMatrix(mx.multiplyMatrices(ctx.camera.projectionMatrix, ctx.camera.matrixWorldInverse));
        for (const { e, top, ball } of list) {
          const on = fr.intersectsSphere(ball);
          // экспонат вошёл в кадр: в прежней карте теней его нет
          if (on && !top.visible) ctx.shadowsDirty('exhibit');
          if ((top.visible = on)) e.update(dt);
        }
        seen = list[2].top.visible;
      }
      // зона реза подсвечивает музей тем же светом, что и рез в цехе
      if (shop.busy && !museum) return;
      const k = seen ? x.cut.light() : 0;
      if (k > 0.01) {
        arc.pos.copy(x.cut.hot);
        arc.k = 0.55 * k * (0.92 + 0.08 * Math.sin(x.cut.st.u.uTime.value * 53));
        lit = true;
      } else if (lit || (museum && arc.k > 0)) {
        arc.k = 0;
        lit = false;
      }
    },
  };
}
