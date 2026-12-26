// Путь листа: кассета → кран → сменный стол → рез → детали на стол разборки → каркас в лом.
import * as THREE from 'three';
import { AT, COUPON, MACHINE, SHEET } from '../core/layout';
import { clamp, damp, ease, lerp, rng, tween } from '../core/anim';
import type { Ctx, Entities, SheetSpec } from '../core/types';
import { Batch } from './batch';
import type { Cassettes } from './cassettes';
import { Crane, TRAVEL } from './crane';
import type { Finish } from './finish';
import { Rough, Track, take, v3 } from './kit';
import type { Machine } from './machine';
import { Plate } from './plate';
import { rough } from './rough';
const BED = MACHINE.bed,
  /** Сколько каркасов помещается в контейнер, потом его увозят и ставят пустой. */
  FULL = 5;
export class Handling implements Pick<Entities, 'sheet'> {
  plate: Plate | null = null;
  batch: Batch | null = null;
  private on: 'table' | 'crane' | 'bin' = 'table';
  private bend = 0;
  private bendV = 0;
  private cut = new Set<number>();
  private tipK: number[] = [];
  private tips = new Track();
  private lastX = 1e9;
  private bin: THREE.Group;
  private heap: Plate[] = [];
  private fill = 1;
  private home: THREE.Group;
  constructor(
    private ctx: Ctx,
    private machine: Machine,
    private crane: Crane,
    private rack: Cassettes,
    private finish: Finish,
  ) {
    this.home = ctx.group('machine');
    this.bin = take(ctx, 'scrap_bin', rough(ctx, 'scrap_bin'));
    this.bin.position.set(...AT.scrap);
    ctx.group('storage').add(this.bin);
    this.bed();
  }
  /** Старый лом на дне контейнера. */
  private bed() {
    const k = new Rough(this.ctx),
      r = rng(41),
      mats = ['steel', 'inox', 'alu', 'zinc'] as const;
    for (let i = 0; i < 26; i++)
      k.box(
        mats[i % 4],
        [0.25 + r() * 0.6, 0.008, 0.05 + r() * 0.2],
        [(r() - 0.5) * 2.1, 0.1 + r() * 0.08, (r() - 0.5) * 0.9],
        0,
        [(r() - 0.5) * 0.5, r() * 3, (r() - 0.5) * 0.4],
      );
    k.g.position.set(...AT.scrap);
    this.ctx.group('storage').add(k.g);
  }
  private drop() {
    this.plate?.dispose();
    this.plate = null;
    this.bend = this.bendV = 0;
    this.tips.stop();
    this.cut.clear();
    this.tipK = [];
  }
  /** Положение листа по опоре: стол или присоски. */
  private follow() {
    const p = this.plate;
    if (!p) return;
    if (this.on === 'crane') {
      const c = this.crane;
      p.root.position.set(c.at.x, c.at.y - p.d, c.at.z);
      p.root.rotation.set(c.tiltX - Math.PI / 2, c.yaw, c.tiltZ, 'YXZ');
    } else if (this.on === 'table') {
      p.root.position.set(this.machine.tableX + p.ox, BED[1], BED[2] - p.oy);
      p.root.rotation.set(-Math.PI / 2, 0, 0, 'YXZ');
    }
    this.carry();
  }
  /** Детали, которые ещё в листе, едут вместе с ним. */
  private carry() {
    const b = this.batch,
      p = this.plate;
    if (!b || !p?.cut) return;
    const { x, y, z } = p.root.position;
    b.list.forEach((q, i) => {
      if (q.at !== 'sheet') return;
      const it = b.items[i],
        k = this.tipK[i] ?? 0,
        free = this.cut.has(i);
      q.x = x + it.x;
      q.z = z - it.y;
      q.y = y - (free ? 0.004 : 0) + k * (b.h * 0.5 * Math.sin(0.34) + 0.004);
      q.pitch = (free ? q.loose : 0) + k * 0.34;
      q.roll = 0;
      q.yaw = 0;
    });
    b.touch();
  }
  sheet: Entities['sheet'] = {
    cassette: i => this.rack.open(i),
    stock: l => this.rack.stock(l),
    pickCassette: ray => this.rack.pick(ray),
    fetch: s => this.fetch(s),
    put: (s, o = {}) => {
      if (this.on === 'crane') this.crane.home();
      this.dropBatch();
      this.drop();
      const p = (this.plate = new Plate(this.ctx, s, o.coupon));
      if (o.coupon) {
        // середина купона; по умолчанию ближний левый угол стола
        p.ox = o.x ?? -SHEET.w / 2 + COUPON.w / 2 + 0.1;
        p.oy = o.y ?? -SHEET.h / 2 + COUPON.h / 2 + 0.05;
      }
      this.on = 'table';
      this.home.add(p.root);
      this.follow();
      this.ctx.shadowsDirty();
    },
    prepare: o => {
      if (!this.plate) this.sheet.put({ mat: 'steel', t: 2 });
      const p = this.plate!;
      this.dropBatch();
      this.cut.clear();
      this.tipK = o.items.map(() => 0);
      p.prepare(o.shape, o.items, o.plan, o.burn, o.through);
      this.batch = new Batch(this.ctx, this.home, o.shape, o.items, p.d, p.mat, o.burn);
      this.finish.batch = p.coupon ? null : this.batch;
      this.follow();
    },
    advance: t =>
      this.plate?.advance(t, i => {
        this.cut.add(i);
        this.lastX = 1e9;
      }) ?? [],
    tip: (i, on) => {
      const a = this.tipK[i] ?? 0,
        live = this.tips.begin();
      if (!this.batch) return;
      if (on) this.ctx.audio.play('clank', { pos: this.crane.at, gain: 0.7 });
      void this.tips.run(live, on ? 0.35 : 0.5, k => (this.tipK[i] = lerp(a, on ? 1 : 0, k)), on ? ease.back : ease.bounce);
    },
    pick: ray => this.pick(ray),
    take: i => this.take(i),
    left: () => (this.batch && this.plate?.cut ? this.batch.count('sheet') : 0),
    scrap: () => this.scrap(),
    clear: () => {
      if (this.on === 'crane') this.crane.home();
      this.on = 'table';
      if (this.batch && (this.plate?.coupon || this.batch.count('sheet') === this.batch.list.length)) this.dropBatch();
      else if (this.batch) {
        for (const q of this.batch.list) if (q.at === 'sheet') q.at = 'gone';
        this.batch.touch();
      }
      this.drop();
      this.ctx.shadowsDirty();
    },
  };
  private dropBatch() {
    this.batch?.dispose();
    this.batch = this.finish.batch = null;
  }
  private async fetch(s: SheetSpec) {
    const C = this.crane,
      R = this.rack,
      live = C.track.begin();
    this.dropBatch();
    this.drop();
    this.on = 'table';
    const i = R.out !== null && R.list[R.out].mat === s.mat ? R.out : R.find(s),
      side: Promise<unknown>[] = [];
    if (this.machine.k > 0.002) side.push(this.machine.machine.table('out'));
    const pulled = R.open(i);
    // кран разворачивается, пока кассета едет
    C.grip = 0;
    await C.to(live, AT.rack[0] + 2.86, AT.rack[2], TRAVEL);
    await pulled;
    if (!live()) return;
    const top = R.spot(i);
    C.calm();
    await C.hoist(live, top.y + 0.004, 1.3);
    await C.squeeze(live, true);
    if (!live()) return;
    const p = (this.plate = new Plate(this.ctx, s));
    this.on = 'crane';
    this.home.add(p.root);
    this.follow();
    // лист отлипает от пачки: сначала медленно, прогибаясь, потом свободно
    const y0 = C.y;
    this.bendV = 2.4;
    await C.track.run(live, 0.7, k => (C.y = y0 + 0.07 * k));
    if (live()) this.bendV += 1.2;
    const [a, r] = Crane.polar(top.x + 0.1, top.z),
      a0 = C.a,
      r0 = C.r,
      y1 = C.y;
    await C.track.run(live, 0.5 + (TRAVEL - y1) / 1.15, k => {
      C.y = lerp(y1, TRAVEL + p.d, k);
      const q = clamp(k * 4, 0, 1);
      C.a = lerp(a0, a, q);
      C.r = lerp(r0, r, q);
    });
    if (live()) void R.open(null);
    await Promise.all(side);
    await C.to(live, MACHINE.out[0], MACHINE.out[2], TRAVEL + p.d);
    await this.settle(live);
    await C.hoist(live, BED[1] + p.d + 0.12, 1.2);
    if (live()) C.calm(0.8);
    await C.hoist(live, BED[1] + p.d, 0.45);
    if (!live()) return;
    this.on = 'table';
    this.bendV = 0.6;
    this.ctx.audio.play('sheetDown', { pos: C.at });
    this.follow();
    await C.squeeze(live, false);
    await C.hoist(live, TRAVEL, 1.6);
    if (live()) void C.rest(live);
  }
  /** Переждать качание перед спуском. */
  private settle(live: () => boolean) {
    return this.crane.track.run(live, 0.35, k => this.crane.calm(0.12 * k));
  }
  /** Луч → деталь: по плоскости листа, с запасом для пальца. */
  private hit = new THREE.Vector3();
  private plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private pick(ray: THREE.Raycaster): number | null {
    const b = this.batch,
      p = this.plate;
    if (!b || !p) return null;
    this.plane.constant = -(p.root.position.y + p.d);
    if (!ray.ray.intersectPlane(this.plane, this.hit)) return null;
    const x = this.hit.x - p.root.position.x,
      y = p.root.position.z - this.hit.z;
    let best: number | null = null,
      d = Infinity;
    b.list.forEach((q, i) => {
      if (q.at !== 'sheet') return;
      const dx = Math.abs(x - b.items[i].x - b.cx),
        dy = Math.abs(y - b.items[i].y - b.cy);
      if (dx > b.w / 2 + 0.03 || dy > b.h / 2 + 0.03) return;
      const e = Math.hypot(dx, dy);
      if (e < d) {
        d = e;
        best = i;
      }
    });
    return best;
  }
  private async take(i: number) {
    const b = this.batch,
      q = b?.list[i];
    if (!b || !q || q.at !== 'sheet') return;
    this.follow();
    q.at = 'fly';
    const slot = this.finish.slot(q);
    this.plate?.release(i);
    const x0 = q.x,
      y0 = q.y,
      z0 = q.z,
      pos = v3([x0, y0, z0]),
      end = this.finish.sortSpot(b, slot),
      side = i % 2 ? 1 : -1;
    this.ctx.audio.play('knock', { pos });
    // удар киянкой: деталь подпрыгивает, перемычка лопается
    await tween(
      0.16,
      k => {
        q.y = y0 + 0.05 * k;
        q.pitch = 0.16 * k * side;
        b.touch();
      },
      ease.out,
    );
    if (q.at !== 'fly') return;
    const y1 = q.y,
      p1 = q.pitch,
      way = Math.hypot(end.x - x0, end.z - z0);
    await tween(
      0.55 + way * 0.07,
      k => {
        if (q.at !== 'fly') return;
        const e = ease.io(k) * 0.35 + k * 0.65;
        q.x = lerp(x0, end.x, e);
        q.z = lerp(z0, end.z, e);
        q.y = lerp(y1, end.y, k) + Math.sin(k * Math.PI) * 1.15;
        // переворачивается гратом вверх
        q.pitch = lerp(p1, Math.PI, ease.io(clamp(k * 1.1, 0, 1)));
        q.yaw = lerp(0, end.yaw, k);
        q.roll = Math.sin(k * Math.PI) * 0.3 * side;
        b.touch();
      },
      ease.lin,
    );
    if (q.at !== 'fly') return;
    q.at = 'sort';
    this.finish.settle(b);
    this.ctx.audio.play('partDrop', { pos: v3([end.x, end.y, end.z]) });
  }
  private async scrap() {
    const C = this.crane,
      p = this.plate;
    if (!p || this.on === 'bin') return;
    const live = C.track.begin();
    if (this.on === 'crane') this.on = 'table';
    if (this.machine.k > 0.002) await this.machine.machine.table('out');
    C.grip = 0;
    await C.to(live, MACHINE.out[0] + p.ox, MACHINE.out[2] - p.oy, TRAVEL);
    if (!live()) return;
    C.calm();
    await C.hoist(live, BED[1] + p.d + 0.002, 1.5);
    await C.squeeze(live, true);
    if (!live()) return;
    this.on = 'crane';
    p.dropSlugs();
    this.bendV = 3;
    this.ctx.audio.play('clank', { pos: C.at });
    await C.hoist(live, TRAVEL - 0.3, 1.3);
    await C.to(live, AT.scrap[0], AT.scrap[2], 1.7);
    await this.settle(live);
    await C.hoist(live, 1.05 + this.fill * 0.05, 1.1);
    if (!live()) return;
    // сброс: каркас падает в контейнер и сминается
    void C.squeeze(live, false);
    this.on = 'bin';
    const b = this.batch,
      seed = this.heap.length * 7 + Math.round(p.d * 1e4) + this.fill,
      y0 = p.root.position.y,
      y1 = 0.14 + this.fill * 0.055,
      x0 = p.root.position.x,
      z0 = p.root.position.z;
    p.bend(0);
    await C.track.run(live, 0.34, k => p.root.position.set(lerp(x0, AT.scrap[0], k), lerp(y0, y1, k), lerp(z0, AT.scrap[2], k)), ease.in);
    if (!live()) return this.finishScrap(p, seed, y1);
    this.ctx.audio.play('scrap', { pos: v3(AT.scrap) });
    if (b) {
      for (const q of b.list) if (q.at === 'sheet') q.at = 'gone';
      b.touch();
    }
    await C.track.run(
      live,
      0.5,
      k => {
        p.crumple(k, seed);
        p.root.position.y = y1 + Math.sin(k * Math.PI) * 0.03;
      },
      ease.back,
    );
    this.finishScrap(p, seed, y1);
    await C.hoist(live, TRAVEL, 1.6);
    if (live()) void C.rest(live);
  }
  /** Каркас остаётся в контейнере; переполненный контейнер увозят на переплавку. */
  private finishScrap(p: Plate, seed: number, y: number) {
    if (this.plate !== p) return;
    p.crumple(1, seed);
    p.root.position.set(AT.scrap[0], y, AT.scrap[2]);
    p.root.rotation.set(-Math.PI / 2, 0, 0);
    this.plate = null;
    this.on = 'table';
    this.bend = this.bendV = 0;
    this.heap.push(p);
    this.fill++;
    if (this.heap.length > FULL) {
      for (const h of this.heap.splice(0, FULL)) h.dispose();
      this.fill = 2;
      p.root.position.y = 0.14 + 0.055;
    }
  }
  update(dt: number) {
    const p = this.plate;
    if (p) {
      p.update(dt);
      if (this.on === 'crane') {
        // пружина прогиба: тонкий лист гнётся заметнее
        const want = lerp(0.62, 0.16, clamp((p.spec.t - 1) / 9, 0, 1)) * (p.cut ? 1.25 : 1);
        this.bendV += ((want - this.bend) * 70 - this.bendV * 5) * dt;
        this.bend = clamp(this.bend + this.bendV * dt, -0.2, 1.4);
        p.bend(this.bend);
        this.follow();
      } else if (this.on === 'table') {
        if (this.bend) {
          this.bend = damp(this.bend, 0, 14, dt);
          if (this.bend < 0.003) this.bend = 0;
          p.bend(this.bend);
        }
        const x = this.machine.tableX + this.tipK.reduce((s, k) => s + k, 0);
        if (x !== this.lastX) {
          this.lastX = x;
          this.follow();
        }
      }
    }
    this.batch?.flush();
  }
}
