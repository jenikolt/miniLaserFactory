// После реза: стопки на столе разборки, шлифовка грата, тележка, плита ОТК со штангенциркулем, ящик и отгрузка, полка образцов.
import * as THREE from 'three';
import { AT } from '../core/layout';
import { clamp, ease, lerp, rng } from '../core/anim';
import { tapBox } from '../core/taps';
import type { Ctx, Entities, MatId } from '../core/types';
import type { Shape } from '../game/schema';
import { bbox } from '../game/geo';
import type { Batch, Piece } from './batch';
import { Caliper } from './caliper';
import { Rough, Track, dyn, eachMesh, node, take, v3 } from './kit';
import { partGeometry, thick } from './plate';
import { fuse } from './fuse';
import { label } from './label';
import { rough } from './rough';
import { Sample } from './sample';
import type { Truck } from './truck';
import { boards } from './wear';
type Spot = { x: number; y: number; z: number; yaw: number };
/** Тележка с чистыми деталями: стоянка у шлифовки и место у ящика. */
export const CART = { x: 3.4, z: 4.7, yaw: 0 },
  CART_WAY: [number, number][] = [
    [3.66, 4.25],
    [3.66, 2.42],
    [9.35, 2.42],
    [10.05, 2.5],
  ];
const BELT_V = 1.25,
  CRATE_TOP = 0.075;
export class Finish implements Pick<Entities, 'finish'> {
  batch: Batch | null = null;
  readonly cart = { x: CART.x, z: CART.z, yaw: CART.yaw };
  /** Деталь ушла с листа не через take: погасить её шов. */
  onLeave: ((i: number) => void) | null = null;
  /** Упаковщица толкает тележку: подключает index. */
  pusher: { come(): void; push(way: [number, number][], speed: number): void; leave(): void } | null = null;
  private cartObj: THREE.Group;
  private cartTop = 0.8;
  private crate: THREE.Group;
  private crateAt = v3(AT.crate);
  private tag = label(0.336, 0.156, '#f3ecd9', '#2b2f30');
  private belt: THREE.Object3D;
  private beltY = 0.9;
  private tr = new Track();
  private sample: Sample;
  private cal: Caliper;
  private shelf: THREE.Group;
  private cups: THREE.Mesh[] = [];
  private spin = 0;
  constructor(
    private ctx: Ctx,
    private truck: Truck,
  ) {
    const F = ctx.group('finish'),
      box = new THREE.Box3(),
      // стол ленты
      grind = take(ctx, 'deburr', rough(ctx, 'deburr'));
    grind.position.set(...AT.deburr);
    F.add(grind);
    this.belt = node(grind, 'belt');
    grind.updateMatrixWorld(true);
    box.setFromObject(this.belt, true);
    if (box.max.y > 0.5 && box.max.y < 1.2) this.beltY = box.max.y;
    this.cartObj = dyn(take(ctx, 'parts_cart', () => new Rough(ctx).box('green', [0.95, 0.05, 0.6], [0, 0.75, 0]).build()));
    F.add(this.cartObj);
    // чужие заготовки с модели убираем: тележка ждёт детали заказа
    const junk: THREE.Object3D[] = [];
    eachMesh(this.cartObj, m => /^(steel|inox)$/.test((m.material as THREE.Material).name) && junk.push(m));
    for (const m of junk) m.removeFromParent();
    this.cartObj.updateMatrixWorld(true);
    this.cartTop = topOf(this.cartObj, 0, 0, 0.8);
    fuse(this.cartObj);
    this.crate = this.makeCrate();
    this.sample = new Sample(ctx, F);
    this.cal = new Caliper(ctx, F);
    this.shelf = this.makeShelf();
    ctx.taps.add({
      id: 'ent-deburr',
      obj: tapBox(grind, [2.2, 1.35, 1.3], [0, 0.67, 0]),
      label: 'Шлифовальный станок',
      card: 'deburr',
      say: 'Лента снимает грат и острые края. После неё деталь можно брать без перчаток.',
    });
    ctx.taps.add({
      id: 'ent-cart',
      obj: tapBox(this.cartObj, [1, 1, 0.7], [0, 0.5, 0]),
      label: 'Тележка чистых деталей',
      card: 'deburr',
      say: 'Сюда только после шлифовки. Грязные едут отдельно, иначе царапают соседей.',
    });
  }
  private makeCrate() {
    const g = dyn(take(this.ctx, 'crate', rough(this.ctx, 'crate')));
    this.ctx.group('ship').add(g);
    boards(g, 'wood', 19);
    fuse(g, ['wood']);
    this.tag.mesh.position.set(0, 0.285, 0.5555);
    g.add(this.tag.mesh);
    this.tag.set('СВОБОДЕН');
    g.position.copy(this.crateAt);
    this.ctx.taps.add({
      id: 'ent-crate',
      obj: tapBox(g, [1.1, 0.5, 1.1], [0, 0.25, 0]),
      label: 'Ящик заказа',
      card: 'cost',
      say: () =>
        this.batch?.count('crate') ? 'Уложили, пересчитали. Лишних нет, что приятно.' : 'Пока пусто. Пахнет сосной и хорошими намерениями.',
    });
    return g;
  }
  /** Имя заказчика на ящике: заказ берём из сохранения игры. */
  private address() {
    const who = this.ctx.save.get<{ run?: { order?: { who?: string } } } | null>('game', null)?.run?.order?.who;
    this.tag.set(who || 'ЗАКАЗ', 'лазер · 1 место');
  }
  /* ---------- раскладка ---------- */
  private cols(b: Batch) {
    return clamp(Math.floor((2.0 + 0.06) / (b.w + 0.06)), 1, 5);
  }
  slot(q: Piece) {
    let n = 0;
    for (const p of this.batch?.list ?? []) if (p !== q && p.slot >= n && (p.at === 'sort' || p.at === 'fly')) n = p.slot + 1;
    q.slot = n;
    return n;
  }
  sortSpot(b: Batch, slot: number): Spot {
    const c = this.cols(b),
      i = slot % c,
      l = Math.floor(slot / c),
      j = rng(slot * 13 + 5);
    return {
      x: AT.sort[0] + (i - (c - 1) / 2) * (b.w + 0.06) + (j() - 0.5) * 0.012,
      y: AT.sort[1] + 0.004 + (l + 1) * (b.d + 0.003),
      z: AT.sort[2] - 0.12 + (j() - 0.5) * 0.012,
      yaw: (j() - 0.5) * 0.05,
    };
  }
  /** Деталь легла: точное место стопки. */
  settle(b: Batch) {
    b.touch();
  }
  private cartSpot(b: Batch, n: number): Spot {
    const c = b.w * 2 + 0.04 < 0.92 ? 2 : 1;
    return { x: (n % c) * (b.w + 0.03) - ((c - 1) * (b.w + 0.03)) / 2, y: (Math.floor(n / c) + 1) * (b.d + 0.001), z: 0, yaw: 0 };
  }
  private crateSpot(b: Batch, n: number): Spot {
    const c = b.w < 0.49 ? 2 : 1,
      r = b.h < 0.49 ? 2 : 1,
      i = n % (c * r),
      l = Math.floor(n / (c * r));
    return {
      x: ((i % c) - (c - 1) / 2) * Math.min(0.5, b.w + 0.05),
      y: CRATE_TOP + (l + 1) * (b.d + 0.001),
      z: (Math.floor(i / c) - (r - 1) / 2) * Math.min(0.5, b.h + 0.05),
      yaw: 0,
    };
  }
  private onCart(b: Batch, q: Piece, o: Spot): Spot {
    const s = this.cartSpot(b, q.slot),
      c = Math.cos(this.cart.yaw),
      n = Math.sin(this.cart.yaw);
    o.x = this.cart.x + s.x * c + s.z * n;
    o.z = this.cart.z - s.x * n + s.z * c;
    o.y = this.cartTop + s.y;
    o.yaw = this.cart.yaw;
    return o;
  }
  private onCrate(b: Batch, q: Piece, o: Spot): Spot {
    const s = this.crateSpot(b, q.slot);
    o.x = this.crateAt.x + s.x;
    o.y = this.crateAt.y + s.y;
    o.z = this.crateAt.z + s.z;
    o.yaw = 0;
    return o;
  }
  private o: Spot = { x: 0, y: 0, z: 0, yaw: 0 };
  private static set(q: Piece, s: Spot) {
    q.x = s.x;
    q.y = s.y;
    q.z = s.z;
    q.yaw = s.yaw;
    q.roll = 0;
    q.pitch = Math.PI;
  }
  /** Детали на тележке и в ящике едут вместе с опорой. */
  private haul() {
    const b = this.batch;
    if (!b) return;
    for (const q of b.list) {
      if (q.at === 'cart') Finish.set(q, this.onCart(b, q, this.o));
      else if (q.at === 'crate') Finish.set(q, this.onCrate(b, q, this.o));
    }
    b.touch();
  }
  /** Подогнать партию к нужной стадии, если игра перескочила шаги (перезагрузка страницы). */
  private catchUp(to: 'sort' | 'cart' | 'crate') {
    if (to !== 'sort') this.address();
    const b = this.batch;
    if (!b) return;
    let n = 0;
    b.list.forEach((q, i) => {
      if (q.at === 'gone') return;
      if (q.at === 'sheet') this.onLeave?.(i);
      const skip = to === 'sort' ? q.at === 'sheet' : to === 'cart' ? q.at !== 'cart' && q.at !== 'crate' : q.at !== 'crate';
      if (skip || q.at === to) {
        if (skip) q.at = to;
        q.slot = n++;
        if (to !== 'sort') q.burr = 0;
        else Finish.set(q, this.sortSpot(b, q.slot));
      }
    });
    this.haul();
  }
  finish: Entities['finish'] = {
    deburr: () => this.deburr(),
    show: o => {
      this.sample.show(o);
      this.cal.fit(o ? bbox(o.shape.outline) : null, o ? thick(o.spec.t) : 0);
      this.ctx.shadowsDirty();
    },
    caliper: (k, mm) => this.cal.set(k, mm),
    pack: () => this.pack(),
    ship: () => this.ship(),
    trophies: l => this.trophies(l),
    reset: () => {
      this.tr.stop();
      this.spin = 0;
      const b = this.batch;
      if (b) {
        for (const q of b.list) if (q.at !== 'sheet') q.at = 'gone';
        b.touch();
      }
      Object.assign(this.cart, CART);
      this.pusher?.leave();
      this.crateAt.set(...AT.crate);
      this.crate.visible = true;
      this.crate.scale.setScalar(1);
      this.truck.home();
      this.sample.show(null);
      this.cal.fit(null, 0);
      this.place();
      this.ctx.audio.loop('grinder', 0);
      this.ctx.audio.loop('conveyor', 0);
      this.ctx.shadowsDirty();
    },
  };
  private async deburr() {
    const live = this.tr.begin(),
      b = this.batch;
    Object.assign(this.cart, CART);
    this.catchUp('sort');
    this.pusher?.come();
    const G = this.ctx.audio;
    await this.tr.run(live, 0.5, k => (this.spin = k), ease.lin);
    if (live()) G.loop('grinder', 0.7);
    if (b) {
      // сверху вниз по стопкам
      const list = b.list.filter(q => q.at === 'sort').sort((p, q) => q.slot - p.slot),
        from = list.map(q => ({ x: q.x, y: q.y, z: q.z, yaw: q.yaw })),
        xIn = AT.deburr[0] - 1.02,
        xOut = AT.deburr[0] + 1.02,
        run = (xOut - xIn) / BELT_V,
        gap = Math.max(0.3, (b.w + 0.07) / BELT_V),
        HOP = 0.62,
        OFF = 0.5,
        total = gap * Math.max(0, list.length - 1) + HOP + run + OFF,
        done = new Set<number>(),
        end: Spot = { x: 0, y: 0, z: 0, yaw: 0 };
      if (list.length)
        await this.tr.run(
          live,
          total,
          k => {
            const T = k * total;
            list.forEach((q, i) => {
              if (b !== this.batch || q.at === 'gone') return;
              const t = T - i * gap,
                f = from[i],
                yb = this.beltY + b.d + 0.003,
                zb = AT.deburr[2];
              if (t < 0 || q.at === 'cart') return;
              q.at = 'fly';
              if (t < HOP) {
                const e = ease.io(t / HOP);
                q.x = lerp(f.x, xIn, e);
                q.z = lerp(f.z, zb, e);
                q.y = lerp(f.y, yb, e) + Math.sin(e * Math.PI) * 0.34;
                q.yaw = lerp(f.yaw, 0, e);
              } else if (t < HOP + run) {
                q.x = xIn + (t - HOP) * BELT_V;
                q.y = yb;
                q.z = zb;
                q.yaw = 0;
                // под лентой грат сходит
                q.burr = clamp(1 - (q.x - AT.deburr[0] + 0.15) / 0.3, 0, 1);
              } else {
                q.burr = 0;
                q.slot = i;
                this.onCart(b, q, end);
                const e = clamp((t - HOP - run) / OFF, 0, 1);
                q.x = lerp(xOut, end.x, e);
                q.z = lerp(zb, end.z, e);
                q.y = lerp(yb, end.y, e * e) + Math.sin(e * Math.PI) * 0.16;
                if (e >= 1) q.at = 'cart';
                if (e >= 0.98 && !done.has(i)) {
                  done.add(i);
                  G.play('partDrop', { pos: v3([end.x, end.y, end.z]), gain: 0.6, rate: 1.2 });
                }
              }
            });
            b.touch();
          },
          ease.lin,
        );
      if (live()) {
        list.forEach((q, i) => {
          if (q.at === 'gone') return;
          q.at = 'cart';
          q.slot = i;
          q.burr = 0;
        });
        this.haul();
      }
    } else await this.tr.run(live, 1.4, () => {}, ease.lin);
    if (live()) G.loop('grinder', 0);
    await this.tr.run(live, 0.6, k => (this.spin = 1 - k), ease.lin);
  }
  private async pack() {
    const live = this.tr.begin(),
      b = this.batch,
      A = this.ctx.audio;
    this.spin = 0;
    A.loop('grinder', 0);
    this.catchUp('cart');
    this.crateAt.set(...AT.crate);
    this.crate.visible = true;
    this.crate.scale.setScalar(1);
    await this.roll(live, CART_WAY, 2.7, true);
    if (!live()) return;
    if (b) {
      const list = b.list.filter(q => q.at === 'cart').sort((p, q) => q.slot - p.slot),
        from = list.map(q => ({ x: q.x, y: q.y, z: q.z, yaw: q.yaw })),
        HOP = 0.6,
        gap = Math.min(0.2, 2.2 / Math.max(1, list.length)),
        total = HOP + gap * Math.max(0, list.length - 1),
        end: Spot = { x: 0, y: 0, z: 0, yaw: 0 };
      if (list.length)
        await this.tr.run(
          live,
          total,
          k => {
            list.forEach((q, i) => {
              const t = (k * total - i * gap) / HOP;
              if (t < 0 || q.at === 'crate' || q.at === 'gone') return;
              q.at = 'fly';
              const f = from[i],
                e = ease.io(clamp(t, 0, 1));
              q.slot = i;
              this.onCrate(b, q, end);
              q.x = lerp(f.x, end.x, e);
              q.z = lerp(f.z, end.z, e);
              q.y = lerp(f.y, end.y, clamp(t, 0, 1)) + Math.sin(clamp(t, 0, 1) * Math.PI) * 0.5;
              q.yaw = lerp(f.yaw, 0, e);
              if (t >= 1) {
                q.at = 'crate';
                A.play('partDrop', { pos: this.crateAt, gain: 0.5, rate: 1.1 });
              }
            });
            b.touch();
          },
          ease.lin,
        );
      if (live()) {
        list.forEach((q, i) => {
          if (q.at === 'gone') return;
          q.at = 'crate';
          q.slot = i;
        });
        this.haul();
        A.play('boxClose', { pos: this.crateAt });
      }
    }
    // пустую тележку упаковщица отвозит назад уже без нас
    if (live()) void this.back(live);
  }
  private async back(live: () => boolean) {
    await this.tr.run(live, 0.6, () => {}, ease.lin);
    await this.roll(
      live,
      [...CART_WAY]
        .reverse()
        .slice(1)
        .concat([[CART.x, CART.z]]),
      1.9,
      false,
    );
    if (live()) {
      Object.assign(this.cart, CART);
      this.pusher?.leave();
    }
  }
  /** Тележка едет по точкам; ручка сзади, спереди колёса. */
  private roll(live: () => boolean, way: [number, number][], speed: number, fwd: boolean) {
    const P: [number, number][] = [[this.cart.x, this.cart.z], ...way],
      C = [0];
    for (let i = 1; i < P.length; i++) C.push(C[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const L = C[C.length - 1];
    if (L < 0.05) return Promise.resolve(true);
    if (live()) this.pusher?.push(way, speed);
    let seg = 1,
      last = 0,
      yaw = this.cart.yaw;
    return this.tr.run(
      live,
      L / speed + 0.5,
      k => {
        const s = k * L;
        while (seg < P.length - 1 && s > C[seg]) seg++;
        const q = clamp((s - C[seg - 1]) / (C[seg] - C[seg - 1] || 1), 0, 1),
          a = P[seg - 1],
          b = P[seg],
          dir = -Math.atan2(b[1] - a[1], b[0] - a[0]),
          // колёса поворачивают тележку на ходу
          t = 1 - Math.exp(-(s - last) * 5);
        yaw += Math.atan2(Math.sin(dir - yaw), Math.cos(dir - yaw)) * (s < 0.1 && fwd ? 0 : t);
        last = s;
        this.cart.x = lerp(a[0], b[0], q);
        this.cart.z = lerp(a[1], b[1], q);
        this.cart.yaw = yaw;
        this.haul();
      },
      k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2),
    );
  }
  private async ship() {
    const live = this.tr.begin(),
      A = this.ctx.audio,
      T = this.truck,
      at = this.crateAt,
      b = this.batch;
    this.catchUp('crate');
    Object.assign(this.cart, CART);
    this.pusher?.leave();
    this.crate.visible = true;
    this.crate.scale.setScalar(1);
    at.set(...AT.crate);
    T.home();
    const opened = T.gate(live, 1);
    A.loop('conveyor', 0.6);
    const z0 = at.z,
      z1 = T.dockZ,
      y0 = at.y,
      zEdge = -7.95;
    await this.tr.run(
      live,
      3.6,
      k => {
        at.z = lerp(z0, z1, k);
        at.y = lerp(y0, T.floorY, clamp((zEdge - at.z) / 0.8, 0, 1));
        T.brush(at.z);
        this.haul();
      },
      k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2),
    );
    await opened;
    if (live()) {
      A.loop('conveyor', 0);
      A.play('clank', { pos: at, gain: 0.6 });
    }
    // отъехали от рампы вместе с грузом, закрыли двери; дальше груз не виден
    const cz = at.z;
    await T.pull(live, z => {
      at.z = cz + z;
      this.haul();
    });
    await T.doors(live, 0);
    if (!live()) return;
    this.crate.visible = false;
    if (b) {
      for (const q of b.list) if (q.at === 'crate') q.at = 'gone';
      b.touch();
    }
    void T.leave(live).then(() => T.arrive(live));
    // новый пустой ящик и следующая машина
    this.tag.set('СВОБОДЕН');
    at.set(...AT.crate);
    this.crate.visible = true;
    A.play('knock', { pos: at, rate: 0.7 });
    await this.tr.run(
      live,
      0.7,
      k => {
        at.y = AT.crate[1] + (1 - k) * 0.7;
        this.crate.scale.setScalar(clamp(0.2 + k * 0.8, 0, 1.05));
      },
      ease.bounce,
    );
    if (live()) {
      this.crate.scale.setScalar(1);
      at.set(...AT.crate);
    }
  }
  /* ---------- полка образцов ---------- */
  private makeShelf() {
    const g = new THREE.Group(),
      k = new Rough(this.ctx);
    // стена слева между складом и шкафчиками
    g.position.set(-12.84, 1.28, 1.24);
    g.rotation.y = Math.PI / 2;
    for (const y of [0, 0.62]) k.box('wood', [1.64, 0.04, 0.24], [0, y, 0]).box('woodDark', [1.64, 0.035, 0.02], [0, y + 0.03, 0.115]);
    for (const x of [-0.76, 0.76]) k.box('dark', [0.03, 0.72, 0.03], [x, -0.05, -0.1]);
    g.add(k.build());
    this.ctx.group('storage').add(g);
    this.ctx.taps.add({
      id: 'ent-trophies',
      obj: tapBox(g, [1.7, 1.3, 0.35], [0, 0.55, 0]),
      label: 'Полка образцов',
      say: () =>
        this.cups.length
          ? 'По одной детали с каждого заказа. Музей, в котором можно трогать.'
          : 'Сюда встанет первая сданная деталь. Место уже протёрли.',
    });
    return g;
  }
  private trophies(list: { shape: Shape; mat: MatId }[]) {
    for (const m of this.cups) {
      m.removeFromParent();
      m.geometry.dispose();
    }
    this.cups = list.slice(-8).map(({ shape, mat }, i) => {
      const b = bbox(shape.outline),
        s = Math.min(0.36 / b.w, 0.46 / b.h, 1),
        m = dyn(new THREE.Mesh(partGeometry(shape, 0.018), this.ctx.mats.sheet(mat)));
      m.castShadow = m.receiveShadow = true;
      m.scale.setScalar(s);
      m.rotation.x = -0.16;
      m.position.set(-0.6 + (i % 4) * 0.4, (i < 4 ? 0.662 : 0.042) - b.y0 * s, 0.03);
      this.shelf.add(m);
      return m;
    });
    this.ctx.shadowsDirty();
  }
  private place() {
    this.cartObj.position.set(this.cart.x, 0, this.cart.z);
    this.cartObj.rotation.y = this.cart.yaw;
    this.crate.position.copy(this.crateAt);
  }
  update(dt: number, t: number, hidden = false) {
    this.place();
    if (this.spin > 0 && !hidden) this.sample.belt(this.belt, t, this.spin);
    this.cal.update(dt);
  }
}
/** Высота верхней поверхности предмета в точке. */
export function topOf(o: THREE.Object3D, x: number, z: number, or: number, from = 5) {
  const r = new THREE.Raycaster(new THREE.Vector3(x, from, z), new THREE.Vector3(0, -1, 0));
  return r.intersectObject(o, true)[0]?.point.y ?? or;
}
