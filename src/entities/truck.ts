// Ворота, грузовик у рампы и погрузчик.
import * as THREE from 'three';
import { GATE } from '../core/layout';
import { damp, ease, lerp } from '../core/anim';
import { tapBox } from '../core/taps';
import type { Ctx } from '../core/types';
import { fuse, mix } from './fuse';
import { Track, dyn, eachMesh, node, take, v3 } from './kit';
import { rough } from './rough';
/** Стоянка: корма у ворот. */
const PARK = new THREE.Vector3(GATE.x, 0, -11.05),
  OPEN = 4.5,
  /** Край макета и путь, за который грузовик уходит за него целиком. */
  EDGE = -14.75,
  AWAY = 6.6;
export class Truck {
  readonly root: THREE.Group;
  /** Где встаёт ящик в кузове и высота пола. */
  dockZ = PARK.z + 1.7;
  floorY = 0.62;
  private dl: THREE.Object3D;
  private dr: THREE.Object3D;
  private door = 0;
  private open = 1;
  private wheels: THREE.Object3D[];
  private go = 0;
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
    this.wheels = [node(m, 'wheelF'), node(m, 'wheelR')];
    m.updateMatrixWorld(true);
    const r = new THREE.Raycaster(new THREE.Vector3(0, 1.4, 1.7), new THREE.Vector3(0, -1, 0)),
      h = r.intersectObject(m, true)[0];
    if (h && h.point.y > 0.3 && h.point.y < 1.1) this.floorY = h.point.y;
    fuse(m, [], 1.3);
    // свои копии материалов: их режет плоскость у края макета
    ctx.renderer.localClippingEnabled = true;
    const cut = [new THREE.Plane(new THREE.Vector3(0, 0, 1), -EDGE)];
    eachMesh(m, q => {
      if (!q.geometry.attributes.position) return;
      const o = q.material as THREE.Material,
        c = o.clone();
      if (o === mix()) {
        c.onBeforeCompile = o.onBeforeCompile;
        c.customProgramCacheKey = o.customProgramCacheKey;
      }
      c.clippingPlanes = cut;
      c.clipShadows = true;
      q.material = c;
    });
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
    this.tr.stop();
    this.go = 0;
    this.root.visible = true;
    this.door = 1;
    this.setGate(1);
    this.show();
  }
  private get api() {
    return this.ctx.scene.userData.gate as { k: number; set(k: number): void; push(k: number): void } | undefined;
  }
  private setGate(k: number) {
    this.open = k;
    this.api?.set(k);
  }
  /** Ящик раздвигает полосы завесы, пока проходит проём. */
  brush(z: number) {
    if (Math.abs(z - GATE.z) < 0.85) this.api?.push(-0.75);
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
  private drive(z0: number, z1: number, live: () => boolean, sec: number, e: (k: number) => number, carry?: (z: number) => void) {
    return this.tr.run(
      live,
      sec,
      k => {
        this.go = lerp(z0, z1, k);
        for (const w of this.wheels) w.rotation.x = this.go / 0.3;
        this.show();
        carry?.(this.go);
      },
      e,
    );
  }
  /** Отъехать от рампы, чтобы закрылись двери. */
  async pull(live: () => boolean, carry: (z: number) => void) {
    if (live()) this.ctx.audio.play('truck', { pos: this.root.position });
    this.shakeK = 1;
    await this.drive(this.go, -1.25, live, 1.5, ease.io, carry);
  }
  /** Уезжает за край макета: там его срезает плоскость, как занавес. */
  async leave(live: () => boolean) {
    this.shakeK = 1;
    void this.gate(live, 0);
    await this.drive(this.go, -AWAY, live, 2.4, ease.in);
    if (live()) this.root.visible = false;
  }
  async arrive(live: () => boolean) {
    await this.tr.run(live, 1.2, () => {}, ease.lin);
    if (!live()) return;
    this.root.visible = true;
    this.door = 0;
    await this.drive(-AWAY, -1.25, live, 2.6, ease.out);
    await this.doors(live, 1);
    void this.gate(live, 1);
    await this.drive(-1.25, 0, live, 1.4, ease.io);
  }
  private show() {
    this.root.position.set(PARK.x, 0, PARK.z + this.go);
    // створки распахиваются на 260° и ложатся вдоль бортов
    this.dl.rotation.y = this.door * OPEN;
    this.dr.rotation.y = -this.door * OPEN;
  }
  update(dt: number, t: number) {
    if (this.shakeK > 0.01) {
      this.shakeK = damp(this.shakeK, 0, 0.8, dt);
      this.body.position.y = Math.sin(t * 46) * 0.006 * this.shakeK;
      this.body.rotation.z = Math.sin(t * 31) * 0.003 * this.shakeK;
    }
  }
}
