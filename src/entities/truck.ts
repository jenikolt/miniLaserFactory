// Ворота, грузовик у рампы и погрузчик.
import * as THREE from 'three';
import { GATE } from '../core/layout';
import { damp, ease, lerp } from '../core/anim';
import { tapBox } from '../core/taps';
import type { Ctx } from '../core/types';
import { Track, dyn, node, take, v3 } from './kit';
import { rough } from './rough';
/** Стоянка: корма у ворот. */
const PARK = new THREE.Vector3(GATE.x, 0, -11.05);
export class Truck {
  readonly root: THREE.Group;
  /** Где встаёт ящик в кузове и высота пола. */
  dockZ = PARK.z + 1.7;
  floorY = 0.62;
  private dl: THREE.Object3D;
  private dr: THREE.Object3D;
  private door = 0;
  private open = 0;
  private go = { x: 0, z: 0, yaw: 0 };
  private shakeK = 0;
  private body: THREE.Object3D;
  constructor(private ctx: Ctx) {
    this.root = dyn(new THREE.Group());
    const m = take(ctx, 'truck', rough(ctx, 'truck'));
    this.body = m;
    this.root.add(m);
    ctx.group('outside').add(this.root);
    this.dl = node(m, 'doorL');
    this.dr = node(m, 'doorR');
    m.updateMatrixWorld(true);
    const r = new THREE.Raycaster(new THREE.Vector3(0, 1.4, 1.7), new THREE.Vector3(0, -1, 0)),
      h = r.intersectObject(m, true)[0];
    if (h && h.point.y > 0.3 && h.point.y < 1.1) this.floorY = h.point.y;
    ctx.taps.add({
      id: 'ent-truck',
      obj: tapBox(this.root, [2.1, 2.4, 5.4], [0, 1.2, 0]),
      label: 'Грузовик',
      card: 'cost',
      say: 'Доставка тоже входит в цену. Особенно если заказчик живёт на горке.',
      onTap: () => {
        this.shakeK = 1;
        ctx.audio.play('truck', { pos: this.root.position, gain: 0.5 });
      },
    });
    this.home();
  }
  home() {
    this.go.x = this.go.z = this.go.yaw = 0;
    this.root.visible = true;
    this.door = 0;
    this.setGate(0);
    this.show();
  }
  private setGate(k: number) {
    this.open = k;
    const g = this.ctx.scene.userData.gate as { shutter?: THREE.Object3D; strips?: THREE.Object3D; open?: (k: number) => void } | undefined;
    if (!g) return;
    if (g.open) g.open(k);
    else if (g.shutter) {
      const s = g.shutter;
      s.userData.y0 ??= s.position.y;
      s.position.y = s.userData.y0 + k * (GATE.h - 0.12);
    }
    this.ctx.shadowsDirty();
  }
  private tr = new Track();
  async gate(live: () => boolean, to: number) {
    const a = this.open;
    if (Math.abs(a - to) < 0.01) return;
    if (live()) this.ctx.audio.play('gate', { pos: v3([GATE.x, 1.5, GATE.z]) });
    await this.tr.run(live, 1.5, k => this.setGate(lerp(a, to, k)));
  }
  async doors(live: () => boolean, to: number) {
    const a = this.door;
    await this.tr.run(live, 0.9, k => {
      this.door = lerp(a, to, k);
      this.show();
    });
    if (live() && !to) this.ctx.audio.play('boxClose', { pos: this.root.position, rate: 0.7 });
  }
  /** Уезжает от рампы и сворачивает за угол цеха. */
  async leave(live: () => boolean, carry: (d: { x: number; z: number }) => void) {
    if (live()) this.ctx.audio.play('truck', { pos: this.root.position });
    this.shakeK = 1;
    await this.tr.run(
      live,
      2.6,
      k => {
        this.go.z = -k * 6.5;
        this.root.scale.setScalar(k > 0.8 ? Math.max(0.001, 1 - (k - 0.8) * 5) : 1);
        this.show();
        carry(this.go);
      },
      ease.in,
    );
    if (live()) this.root.visible = false;
  }
  async arrive(live: () => boolean) {
    await this.tr.run(live, 1.2, () => {}, ease.lin);
    if (live()) this.root.visible = true;
    await this.tr.run(live, 3, k => {
      this.go.z = -(1 - k) * 6.5;
      this.root.scale.setScalar(Math.min(1, 0.001 + k * 4));
      this.show();
    });
    this.root.scale.setScalar(1);
  }
  private show() {
    this.root.position.set(PARK.x + this.go.x, 0, PARK.z + this.go.z);
    this.root.rotation.y = this.go.yaw;
    // створки распахиваются наружу к бортам
    this.dl.rotation.y = this.door * 1.9;
    this.dr.rotation.y = -this.door * 1.9;
  }
  update(dt: number, t: number) {
    if (this.shakeK > 0.01) {
      this.shakeK = damp(this.shakeK, 0, 0.8, dt);
      this.body.position.y = Math.sin(t * 46) * 0.006 * this.shakeK;
      this.body.rotation.z = Math.sin(t * 31) * 0.003 * this.shakeK;
    }
  }
}
