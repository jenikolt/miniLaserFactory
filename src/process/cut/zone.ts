// Экспонат «Зона реза ×50»: блок металла в продольном разрезе, сопло, луч, газ, расплав.
import * as THREE from 'three';
import type { Ctx } from '../../core/types';
import { Kit } from '../../world/kit';
import { clean } from './defaults';
import { CutState, TIP, TOP, XB, ZB, type CutIn } from './state';
import { makeBlock, makeDross, makeGhost } from './block';
import { makeBeam, makeDrops, makeGas, makeSmoke } from './jets';
import { nozzleSet } from '../nozzle';
import { glow } from '../fx';

export class CutZone {
  root = new THREE.Group();
  st = new CutState();
  private flows;
  private nozzles;
  private spot = glow(0xff9a4a, 0.5);
  private waist = glow(0xff6a4a, 0.16, false);
  private slats: THREE.Object3D[] = [];
  /** Мировая точка фронта: здесь музей подсвечивается от реза. */
  hot = new THREE.Vector3();
  /** Толщина и сдвиг сопла, при которых снята тень. */
  private shade = new THREE.Vector3(9, 9, 9);
  constructor(private ctx: Ctx) {
    const st = this.st,
      k = new Kit(ctx, this.root);
    this.root.userData.dynamic = true;
    this.base(k);
    // ребра стола держат лист снизу и подстраиваются под толщину
    for (const x of [-1.02, 1.02]) {
      const g = k.group([x, 0.28, 0], [0, 0, 0], true),
        q = new Kit(ctx, g);
      const pts: [number, number][] = [
        [-0.13, 0],
        [-0.57, 0],
        [-0.57, 0.86],
        [-0.5, 1],
        [-0.42, 0.86],
        [-0.28, 0.86],
        [-0.2, 1],
        [-0.13, 0.86],
      ];
      q.shape('iron', pts, 0.045, [0.0225, 0, 0], { rot: [0, -Math.PI / 2, 0] });
      this.slats.push(g);
    }
    const g = (this.flows = [makeGas(st), makeDrops(st), makeSmoke(st)]);
    this.nozzles = nozzleSet(ctx);
    this.nozzles.root.position.set(XB, TIP, 0);
    this.root.add(
      makeBlock(st),
      makeDross(st),
      makeGhost(st),
      makeBeam(st),
      this.nozzles.root,
      ...g.map(f => f.mesh),
      this.spot,
      this.waist,
    );
    st.set(clean(), true);
    st.update(0.001);
    g[0].warm();
    g[1].warm();
    g[2].warm();
  }
  private base(k: Kit) {
    const { ctx } = this;
    this.root.scale.setScalar(0.92);
    if (ctx.assets.has('x_block')) k.model('x_block', [0, 0, 0]);
    else {
      k.box('deep', [2.6, 0.24, 1.4], [0, 0, 0], { r: 0.03 });
      k.box('brass', [2.62, 0.03, 1.42], [0, 0.235, 0], { r: 0.01 });
      k.box('dark', [2.5, 0.035, 1.3], [0, 0.262, 0], { r: 0.01 });
    }
  }
  set(o: CutIn) {
    this.st.set(o);
  }
  update(dt: number) {
    const { st, flows } = this;
    st.update(dt);
    const u = st.u,
      run = st.run,
      T = u.uTh.value,
      off = u.uOff.value as THREE.Vector2;
    flows[0].set(run);
    flows[1].set(run);
    flows[2].set(run);
    for (const f of flows) f.u.uT.value += dt;
    const fresh = this.nozzles.show(st.head),
      s0 = this.shade;
    if (fresh || Math.abs(T - s0.x) + Math.abs(off.x - s0.y) + Math.abs(off.y - s0.z) > 0.002) {
      s0.set(T, off.x, off.y);
      this.ctx.shadowsDirty('exhibit');
    }
    this.nozzles.root.position.set(XB + off.x, TIP, off.y);
    for (const s of this.slats) s.scale.y = TOP - T - 0.28;
    const fl = 0.9 + 0.1 * Math.sin(u.uTime.value * 47) * Math.sin(u.uTime.value * 31),
      r = u.uRun.value;
    this.spot.position.set(XB + u.uW.value * 0.4 + u.uLag.value * 0.2, TOP - T * 0.22, 0.03);
    this.spot.scale.setScalar(0.62 * fl);
    this.spot.material.opacity = 0.34 * r;
    this.waist.position.set(XB, u.uFoc.value, 0.02);
    this.waist.material.opacity = 0.75 * r * fl;
    this.waist.visible = u.uFoc.value > TOP - T * Math.min(1, u.uQ.value) - 0.3;
    this.hot.set(XB, TOP - T * 0.3, 0.25);
    this.root.localToWorld(this.hot);
  }
  /** Сила света от реза для музея. */
  light() {
    return this.st.u.uRun.value;
  }
}
export { ZB };
