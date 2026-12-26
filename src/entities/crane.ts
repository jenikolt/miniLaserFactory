// Кран-консоль: стрела вращается вокруг колонны, каретка едет вдоль стрелы, траверса на тросе всегда держит лист вдоль X.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CRANE } from '../core/layout';
import { clamp, damp, ease, lerp } from '../core/anim';
import { tapBox } from '../core/taps';
import type { Ctx } from '../core/types';
import { Track, dyn, node, take, wrap } from './kit';
import { fuse } from './fuse';
import { rough } from './rough';
/** Высота, на которой груз едет над стеллажом, людьми и столбиками. */
export const TRAVEL = 2.42;
const REST = { a: 0.06, r: CRANE.rest as number, y: TRAVEL },
  /** Крюк над низом присосок. */
  HOOK = 0.45;
export class Crane {
  /** Угол стрелы, вылет каретки, высота низа присосок. */
  a = REST.a;
  r = REST.r;
  y = REST.y;
  /** Сжатие присосок 0..1. */
  grip = 0;
  /** Место груза под присосками с учётом качания. */
  readonly at = new THREE.Vector3();
  yaw = 0;
  tiltX = 0;
  tiltZ = 0;
  track = new Track();
  private arm: THREE.Group;
  private trolley: THREE.Object3D;
  private vac: THREE.Group;
  private cups: THREE.Object3D[] = [];
  private rope: THREE.Mesh;
  private hose: THREE.Mesh;
  // качание груза: смещение и скорость по X и Z
  private sx = 0;
  private sz = 0;
  private vx = 0;
  private vz = 0;
  private px = 0;
  private pz = 0;
  private ux = 0;
  private uz = 0;
  private hum = 0;
  constructor(private ctx: Ctx) {
    const R = ctx.group('machine'),
      put = (n: string) => take(ctx, n, rough(ctx, n));
    const post = put('crane_post');
    post.position.set(CRANE.x, 0, CRANE.z);
    R.add(post);
    this.arm = dyn(put('crane_arm'));
    this.arm.position.set(CRANE.x, CRANE.y, CRANE.z);
    R.add(this.arm);
    this.trolley = node(this.arm, 'trolley');
    this.vac = dyn(put('vacuum'));
    R.add(this.vac);
    fuse(this.arm);
    this.vac.traverse(o => /^cup/.test(o.name) && this.cups.push(dyn(o)));
    fuse(this.vac);
    const line = (x: number) => new THREE.CylinderGeometry(0.009, 0.009, 1, 6).translate(x, -0.5, 0);
    this.rope = dyn(new THREE.Mesh(mergeGeometries([line(-0.045), line(0.045)]), ctx.mats.get('steel')));
    R.add(this.rope);
    // витой шланг вакуума вдоль троса: растягивается вместе с подъёмом
    const turns = 11,
      pts: THREE.Vector3[] = [];
    for (let i = 0; i <= turns * 10; i++) {
      const f = (i / 10) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(f) * 0.055, -i / (turns * 10), Math.sin(f) * 0.055));
    }
    this.hose = dyn(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 10, 0.012, 5), ctx.mats.get('hoseBlue')),
    );
    this.hose.castShadow = true;
    R.add(this.hose);
    ctx.taps.add({
      id: 'ent-crane',
      obj: tapBox(this.arm, [4.5, 0.5, 0.5], [2.25, 0, 0]),
      label: 'Кран-консоль',
      card: 'crane',
      say: 'Лист стали шесть миллиметров весит больше меня. Поэтому носит его кран.',
      onTap: () => this.nudge(1.1),
    });
    ctx.taps.add({
      id: 'ent-vacuum',
      obj: tapBox(this.vac, [2.2, 0.45, 1.2], [0, 0.22, 0]),
      label: 'Вакуумный захват',
      card: 'crane',
      say: 'Восемь присосок держат лист воздухом. Точнее, его отсутствием.',
      onTap: () => this.nudge(0.9),
    });
    ctx.taps.add({
      id: 'ent-post',
      obj: tapBox(post, [0.4, 3.4, 0.4], [0, 1.7, 0]),
      label: 'Колонна крана',
      card: 'crane',
      say: 'Под грузом не стоим. Даже если очень интересно.',
    });
    this.home();
  }
  /** Мгновенно на парковку. */
  home() {
    this.track.stop();
    Object.assign(this, REST, { grip: 0, sx: 0, sz: 0, vx: 0, vz: 0, ux: 0, uz: 0 });
    this.solve();
    this.px = this.at.x;
    this.pz = this.at.z;
    this.show();
  }
  nudge(k: number) {
    this.vx += 0.5 * k;
    this.vz += 0.35 * k;
  }
  /** Полярные координаты точки пола относительно колонны. */
  static polar(x: number, z: number): [number, number] {
    const dx = x - CRANE.x,
      dz = z - CRANE.z;
    return [Math.atan2(-dz, dx), Math.hypot(dx, dz)];
  }
  /** Груз к точке (x, z) на высоте y. */
  to(alive: () => boolean, x: number, z: number, y: number, sec?: number) {
    const [a1, r1] = Crane.polar(x, z);
    return this.swing(alive, a1, r1, y, sec);
  }
  rest(alive: () => boolean) {
    return this.swing(alive, REST.a, REST.r, REST.y);
  }
  private swing(alive: () => boolean, a1: number, r1: number, y: number, sec?: number) {
    const a0 = this.a,
      r0 = this.r,
      y0 = this.y,
      da = wrap(a1 - a0),
      way = Math.abs(da) * Math.max(r0, r1) + Math.abs(r1 - r0) * 0.6;
    return this.track.run(
      alive,
      sec ?? 0.7 + way / 2.5,
      k => {
        this.a = a0 + da * k;
        this.r = lerp(r0, r1, ease.io(clamp(k * 1.15 - 0.08, 0, 1)));
        this.y = lerp(y0, y, k);
      },
      k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2),
    );
  }
  /** Подъёмник по вертикали. */
  hoist(alive: () => boolean, y: number, speed = 1.1) {
    const y0 = this.y;
    return this.track.run(alive, 0.35 + Math.abs(y - y0) / speed, k => (this.y = lerp(y0, y, k)));
  }
  squeeze(alive: () => boolean, on: boolean) {
    const g0 = this.grip;
    this.ctx.audio.play(on ? 'vacuum' : 'release', { pos: this.at });
    return this.track.run(alive, on ? 0.45 : 0.3, k => (this.grip = lerp(g0, on ? 1 : 0, k)), ease.out);
  }
  private solve() {
    this.at.set(CRANE.x + Math.cos(this.a) * this.r + this.sx, this.y, CRANE.z - Math.sin(this.a) * this.r + this.sz);
  }
  private show() {
    this.arm.rotation.y = this.a;
    this.trolley.position.x = this.r;
    const V = this.vac;
    V.position.copy(this.at);
    V.rotation.set(this.tiltX, this.yaw, this.tiltZ, 'YXZ');
    for (const c of this.cups) c.scale.set(1 + this.grip * 0.12, 1 - this.grip * 0.35, 1 + this.grip * 0.12);
    const tx = CRANE.x + Math.cos(this.a) * this.r,
      tz = CRANE.z - Math.sin(this.a) * this.r,
      top = CRANE.y - 0.1,
      low = this.y + HOOK,
      len = Math.hypot(top - low, this.sx, this.sz),
      line = (m: THREE.Mesh, ox: number, oz: number) => {
        m.position.set(tx + ox, top, tz + oz);
        m.scale.set(1, len, 1);
        m.rotation.set(Math.atan2(-this.sz, top - low), 0, Math.atan2(this.sx, top - low));
      };
    line(this.rope, 0, 0);
    line(this.hose, 0, -0.1);
  }
  update(dt: number) {
    if (dt <= 0) return;
    // маятник: точка подвеса ускоряется, груз отстаёт; затухает за пару качаний
    const tx = CRANE.x + Math.cos(this.a) * this.r,
      tz = CRANE.z - Math.sin(this.a) * this.r,
      jump = Math.abs(tx - this.px) + Math.abs(tz - this.pz) > 1.2,
      ux = jump ? 0 : (tx - this.px) / dt,
      uz = jump ? 0 : (tz - this.pz) / dt,
      ax = clamp((ux - this.ux) / dt, -9, 9),
      az = clamp((uz - this.uz) / dt, -9, 9);
    this.px = tx;
    this.pz = tz;
    this.ux = ux;
    this.uz = uz;
    const w2 = 15,
      c = 2.6;
    this.vx += (-ax * 0.3 - w2 * this.sx - c * this.vx) * dt;
    this.vz += (-az * 0.3 - w2 * this.sz - c * this.vz) * dt;
    this.sx = clamp(this.sx + this.vx * dt, -0.16, 0.16);
    this.sz = clamp(this.sz + this.vz * dt, -0.16, 0.16);
    this.tiltZ = -this.sx * 0.22;
    this.tiltX = this.sz * 0.22;
    const speed = Math.hypot(ux, uz);
    this.yaw = damp(this.yaw, clamp(-ux * 0.012, -0.03, 0.03), 5, dt);
    this.solve();
    this.show();
    const was = this.hum;
    this.hum = damp(this.hum, Math.min(1, speed / 1.5), 8, dt);
    if (this.hum > 0.02 || was > 0.02) this.ctx.audio.loop('crane', this.hum > 0.02 ? this.hum : 0);
    if (Math.abs(this.vx) + Math.abs(this.vz) > 0.01) this.ctx.shadowsDirty();
  }
  /** Точно над целью качание гасим, чтобы присоски и лист сели ровно. */
  calm(k = 1) {
    this.sx *= 1 - k;
    this.sz *= 1 - k;
    this.vx *= 1 - k;
    this.vz *= 1 - k;
  }
}
