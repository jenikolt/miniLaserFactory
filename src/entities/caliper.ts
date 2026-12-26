// Штангенциркуль на плите ОТК: губки сходятся на детали, на табло размер.
import * as THREE from 'three';
import { AT } from '../core/layout';
import { damp } from '../core/anim';
import type { Ctx } from '../core/types';
import { dyn, node, take } from './kit';
import { fuse } from './fuse';
import { rough } from './rough';
/** Модель меньше детали, поэтому увеличена. */
const S = 1.9,
  /** Внутренний край неподвижной губки в модели. */
  JAW = -0.108;
export class Caliper {
  private g: THREE.Group;
  private jaw: THREE.Object3D;
  private zero: number;
  private w = 0.3;
  private k = 0;
  private want = 0;
  private mm = 0;
  private on = false;
  private lcd: THREE.CanvasTexture;
  private cv = document.createElement('canvas');
  private y = AT.qc[1];
  private depth = 0;
  constructor(ctx: Ctx, parent: THREE.Object3D) {
    this.g = dyn(new THREE.Group());
    const m = take(ctx, 'caliper', rough(ctx, 'caliper'));
    m.scale.setScalar(S);
    this.g.add(m);
    this.jaw = node(m, 'jaw');
    this.zero = this.jaw.position.x;
    const dial = node(this.jaw, 'dial');
    fuse(m, [], 2);
    this.cv.width = 256;
    this.cv.height = 96;
    this.lcd = new THREE.CanvasTexture(this.cv);
    this.lcd.colorSpace = THREE.SRGBColorSpace;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.034, 0.0128), new THREE.MeshBasicMaterial({ map: this.lcd, name: 'caliper-lcd' }));
    p.rotation.x = -Math.PI / 2;
    p.position.set(-0.005, 0.0042, -0.0015);
    dial.add(p);
    parent.add(this.g);
    this.draw();
    this.fit(null, 0);
  }
  level(y: number) {
    this.y = y;
  }
  fit(b: { w: number; x0: number; h: number } | null, d: number) {
    this.on = !!b;
    this.w = b?.w ?? 0.3;
    this.depth = d;
    this.k = this.want = 0;
    this.g.position.set(AT.qc[0] + (b?.x0 ?? -0.15), this.y + 0.004, AT.qc[2]);
    this.apply();
  }
  set(k: number, mm?: number) {
    this.want = k;
    if (mm !== undefined && Math.abs(mm - this.mm) > 0.004) {
      this.mm = mm;
      this.draw();
    }
  }
  private draw() {
    const x = this.cv.getContext('2d')!;
    x.fillStyle = '#b9c7ae';
    x.fillRect(0, 0, 256, 96);
    x.fillStyle = '#1c2620';
    x.font = '700 78px "Sofia Sans Condensed", "Arial Narrow", sans-serif';
    x.textAlign = 'right';
    x.fillText(this.mm.toFixed(2).replace('.', ','), 244, 76);
    this.lcd.needsUpdate = true;
  }
  private apply() {
    this.g.visible = this.on;
    // разведены на 6 см шире детали
    this.jaw.position.x = this.zero + (this.w + (1 - this.k) * 0.06) / S;
    this.g.position.x = AT.qc[0] - this.w / 2 - (1 - this.k) * 0.03 - JAW * S;
    // штанга лежит поверх детали, губки охватывают её с боков
    this.g.position.y = this.y + this.depth + 0.002;
    this.g.position.z = AT.qc[2] + 0.01;
  }
  update(dt: number) {
    if (Math.abs(this.k - this.want) < 1e-4) return;
    this.k = damp(this.k, this.want, 14, dt);
    this.apply();
  }
}
