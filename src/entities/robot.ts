// Робот-уборщик Пылинка и кот Шайба: спит на коврике, просыпается, катается на роботе и гоняет его.
import * as THREE from 'three';
import { clamp, damp, ease, lerp, rng } from '../core/anim';
import { tapBox } from '../core/taps';
import type { Ctx } from '../core/types';
import { Rough, TAU, dyn, node, take, wrap } from './kit';
import { fuse } from './fuse';
import { rough } from './rough';
type P2 = [number, number];
const DOCK = { x: 3.25, z: 6.62, ry: Math.PI },
  /** Петля уборки: южный край, проход между столами, дорожка, обратно. */
  LOOP: P2[] = [
    [3.25, 6.35],
    [-0.3, 6.3],
    [-0.3, 2.75],
    [6.35, 2.75],
    [6.35, 6.3],
    [3.25, 6.35],
  ],
  MAT: P2 = [1.9, 6.75],
  TOP = 0.2;
export class Robot {
  private g = dyn(new THREE.Group());
  private b = new THREE.Group();
  private brush: THREE.Object3D;
  private i = 0;
  private rest = 6;
  private spin = 0;
  private hurry = 0;
  private r = rng(77);
  // кот
  private cat = dyn(new THREE.Group());
  private up: THREE.Group;
  private nap: THREE.Group;
  private head: THREE.Object3D;
  private tail: THREE.Object3D;
  private mood: 'sleep' | 'sit' | 'jump' | 'ride' = 'sleep';
  private timer = 22;
  private hop = { k: 0, x: 0, y: 0, z: 0, to: 'ride' as 'ride' | 'mat', d: 0.5 };
  private c = { x: MAT[0], y: 0.03, z: MAT[1], ry: 0.6 };
  private docked = true;
  constructor(
    private ctx: Ctx,
    private crowd: () => readonly { x: number; z: number }[],
  ) {
    const R = ctx.group('finish'),
      m = take(ctx, 'sweeper', rough(ctx, 'sweeper'));
    this.b.add(m);
    this.g.add(this.b);
    this.brush = node(m, 'brush');
    fuse(m);
    R.add(this.g);
    this.g.position.set(DOCK.x, 0, DOCK.z);
    this.g.rotation.y = DOCK.ry;
    this.up = take(ctx, 'cat', rough(ctx, 'cat'));
    this.nap = take(ctx, 'cat_sleep', rough(ctx, 'cat_sleep'));
    this.head = node(this.up, 'head');
    this.tail = node(this.up, 'tail');
    fuse(this.up);
    fuse(this.nap);
    // клубок лежит на коврике: своя тень не видна, а треугольников в ней десять тысяч
    this.nap.traverse(o => (o.castShadow = false));
    this.cat.add(this.up, this.nap);
    R.add(this.cat);
    // коврик из старой картонки
    const k = new Rough(ctx).box('clothRed', [0.52, 0.03, 0.42], [0, 0, 0], 0.012).build();
    k.position.set(MAT[0], 0, MAT[1]);
    k.rotation.y = 0.12;
    R.add(k);
    ctx.taps.add({
      id: 'ent-sweeper',
      obj: tapBox(this.g, [0.66, 0.36, 0.66], [0, 0.16, 0]),
      label: 'Пылинка, робот-уборщик',
      say: () =>
        this.mood === 'ride'
          ? 'Пылинка работает, Шайба руководит. Всё как у людей.'
          : 'Собирает окалину и грат. Однажды увезла мой бутерброд.',
      onTap: () => {
        this.spin = 1.4;
        ctx.audio.play('robot', { pos: this.g.position });
      },
    });
    ctx.taps.add({
      id: 'ent-cat',
      obj: tapBox(this.cat, [0.45, 0.45, 0.45], [0, 0.2, 0]),
      label: 'Кот Шайба',
      say: () =>
        ({
          sleep: 'Шайба спит. Ночная смена, ловила лазерную точку.',
          sit: 'Начальник отдела контроля мышей. Мышей в цеху ноль.',
          jump: 'Опля!',
          ride: 'Проверяет, ровно ли подметено. Лично.',
        })[this.mood],
      onTap: () => this.poke(),
    });
    this.mode('sleep');
  }
  private mode(m: Robot['mood']) {
    this.mood = m;
    this.up.visible = m !== 'sleep';
    this.nap.visible = m === 'sleep';
    this.ctx.shadowsDirty();
  }
  private leap(to: 'ride' | 'mat') {
    Object.assign(this.hop, { k: 0, x: this.c.x, y: this.c.y, z: this.c.z, to });
    const p = this.g.position,
      tx = to === 'ride' ? p.x : MAT[0],
      tz = to === 'ride' ? p.z : MAT[1];
    this.hop.d = clamp(Math.hypot(tx - this.c.x, tz - this.c.z) / 3.2, 0.42, 1.6);
    this.mode('jump');
  }
  private poke() {
    const p = this.g.position,
      near = Math.hypot(p.x - this.c.x, p.z - this.c.z);
    if (this.mood === 'sleep') {
      this.mode('sit');
      this.timer = 5;
    } else if (this.mood === 'sit' && near < 3.2) {
      this.leap('ride');
      this.hurry = 9;
      this.rest = 0;
    } else if (this.mood === 'ride') this.leap('mat');
    else this.timer = 4;
  }
  update(dt: number, t: number) {
    this.drive(dt);
    this.purr(dt, t);
  }
  private drive(dt: number) {
    const g = this.g,
      p = g.position;
    this.hurry = Math.max(0, this.hurry - dt);
    if (this.spin > 0) {
      this.spin -= dt;
      g.rotation.y += dt * 10;
      this.b.position.y = Math.abs(Math.sin(this.spin * 9)) * 0.05;
      this.brush.rotation.y += dt * 24;
      return;
    }
    this.b.position.y = 0;
    if (this.rest > 0) {
      this.rest -= dt;
      return;
    }
    const [x, z] = this.i < LOOP.length ? LOOP[this.i] : [DOCK.x, DOCK.z],
      dx = x - p.x,
      dz = z - p.z,
      d = Math.hypot(dx, dz),
      back = this.i >= LOOP.length,
      // на базу заезжает задом
      a = wrap((back ? Math.atan2(-dx, -dz) : Math.atan2(dx, dz)) - g.rotation.y);
    this.docked = false;
    this.brush.rotation.y += dt * 12;
    if (d > 0.04) g.rotation.y += Math.sign(a) * Math.min(Math.abs(a), dt * (this.hurry ? 6 : 2.4));
    if (Math.abs(a) < 0.3 || d < 0.06) {
      // человека на пути пропускает
      const fx = Math.sin(g.rotation.y),
        fz = Math.cos(g.rotation.y);
      if (!back)
        for (const q of this.crowd()) {
          const ox = q.x - p.x,
            oz = q.z - p.z,
            ahead = ox * fx + oz * fz;
          if (ahead > 0 && ahead < 0.95 && Math.abs(ox * fz - oz * fx) < 0.42) return;
        }
      const s = Math.min(d, (this.hurry ? 1.7 : 0.55) * dt);
      if (d > 1e-4) {
        p.x += (dx / d) * s;
        p.z += (dz / d) * s;
      }
      if (d < 0.05) {
        this.i++;
        if (this.i > LOOP.length) {
          this.i = 0;
          this.docked = true;
          this.rest = 14 + this.r() * 16;
        } else if (!this.hurry) this.rest = this.r() * 1.4;
      }
      if (this.mood === 'ride') this.ctx.shadowsDirty();
    }
  }
  private purr(dt: number, t: number) {
    const c = this.c,
      p = this.g.position;
    this.timer -= dt;
    if (this.mood === 'sleep') {
      // дышит во сне
      this.nap.scale.y = 1 + Math.sin(t * 1.5) * 0.035;
      if (this.timer < 0) {
        this.mode('sit');
        this.timer = 9 + this.r() * 8;
      }
    } else if (this.mood === 'sit') {
      if (this.timer < 0) {
        if (this.docked && this.r() < 0.6) {
          this.leap('ride');
          this.rest = Math.min(this.rest, 1.5);
        } else {
          this.mode('sleep');
          this.timer = 28 + this.r() * 30;
        }
      }
    } else if (this.mood === 'jump') {
      const h = this.hop,
        ride = h.to === 'ride',
        tx = ride ? p.x : MAT[0],
        ty = ride ? TOP : 0.03,
        tz = ride ? p.z : MAT[1];
      h.k = Math.min(1, h.k + dt / h.d);
      const e = ease.io(h.k);
      c.x = lerp(h.x, tx, e);
      c.z = lerp(h.z, tz, e);
      c.y = lerp(h.y, ty, e) + Math.sin(h.k * Math.PI) * 0.34;
      const a = wrap(Math.atan2(tx - h.x, tz - h.z) - c.ry);
      c.ry += a * Math.min(1, dt * 12);
      this.up.rotation.x = Math.cos(h.k * Math.PI) * -0.35;
      if (h.k >= 1) {
        this.up.rotation.x = 0;
        this.mode(ride ? 'ride' : 'sit');
        this.timer = ride ? 40 : 6;
      }
      this.ctx.shadowsDirty();
    } else {
      c.x = p.x;
      c.z = p.z;
      c.y = TOP + this.b.position.y;
      c.ry = this.g.rotation.y + Math.sin(t * 0.4) * 0.25;
      // доехали до базы — слезает
      if (this.docked && this.timer < 30) this.leap('mat');
    }
    this.cat.position.set(c.x, c.y, c.z);
    this.cat.rotation.y = c.ry;
    if (this.mood !== 'sleep') {
      const look = Math.floor(t * 0.6);
      this.head.rotation.y = damp(this.head.rotation.y, Math.sin(look * 12.99) * 0.7, 5, dt);
      this.head.rotation.x = damp(this.head.rotation.x, Math.sin(look * 4.1) * 0.12, 4, dt);
      this.tail.rotation.y = Math.sin(t * (this.mood === 'ride' ? 5 : 1.7)) * 0.4;
      this.tail.rotation.z = Math.sin(t * TAU * 0.13) * 0.12;
    }
  }
}
