// Люди цеха: оператор (игрок), технолог, кладовщик на погрузчике, упаковщица и водитель. У каждого своя смена по часам.
import * as THREE from 'three';
import { STAND, type StationId } from '../core/layout';
import { clamp, damp, rng } from '../core/anim';
import { tapBox } from '../core/taps';
import type { Ctx, Entities } from '../core/types';
import type { Finish } from './finish';
import { dyn, node, take } from './kit';
import { Person, VIA, type Act, type P2 } from './person';
import { fuse } from './fuse';
import { label } from './label';
import { rough } from './rough';
import { forkWear, tone } from './wear';
/** Куда отойти оператору, когда камера смотрит на его рабочее место в упор. */
const ASIDE: Partial<Record<StationId | 'rest', { p: P2; face: number; pose: string[] }>> = {
  console: { p: [2.6, 1.6], face: 2.2, pose: ['console'] },
  machine: { p: [2.66, 1.0], face: -2.7, pose: ['bed', 'machine'] },
  service: { p: [6.9, -1.75], face: -1.9, pose: ['service'] },
};
/** Рабочие места. */
const SEAT = { x: 5.15, z: -5.88, y: 0.02 },
  PACK: P2 = [8.5, 3.45],
  STORE: P2 = [-9.75, 0.3],
  FORK = { x: -9.35, z: 2.75, yaw: Math.PI / 2, run: 3.0 },
  DRIVER: P2 = [12.45, -4.6];
export class People implements Pick<Entities, 'operator'> {
  readonly hero: Person;
  readonly engineer: Person;
  readonly store: Person;
  readonly packer: Person;
  readonly driver: Person;
  readonly all: Person[];
  private r = rng(2024);
  private clock = { eng: 6, store: 14, pack: 5, drive: 8 };
  private heroAt: StationId | 'rest' = 'console';
  /** Кассета выдвинута: место у стеллажа занято. */
  private rackOut = false;
  // погрузчик
  private fork: THREE.Group;
  private forks: THREE.Object3D;
  private wheels: THREE.Object3D[];
  private mast: THREE.Object3D;
  private f = { x: FORK.x, v: 0, lift: 0, to: 0, goal: FORK.x, on: false, wait: 0 };
  private forkY: number;
  // упаковщица
  private busy = false;
  private pushing = false;
  constructor(
    private ctx: Ctx,
    private finish: Finish,
  ) {
    const G = ctx.group('finish');
    this.hero = new Person(ctx, 'operator', G, 1, 'con');
    this.hero.stepSound = true;
    this.engineer = new Person(ctx, 'engineer', ctx.group('office'), 2, 'inoff');
    this.store = new Person(ctx, 'storeman', ctx.group('storage'), 3, 'west2');
    this.packer = new Person(ctx, 'packer', G, 4, 'e2');
    this.driver = new Person(ctx, 'driver', ctx.group('ship'), 5, 'ship');
    this.all = [this.hero, this.engineer, this.store, this.packer, this.driver];
    this.hero.station('console');
    this.engineer.place(SEAT.x, SEAT.z, Math.PI);
    this.engineer.sit = 1;
    this.engineer.floor = SEAT.y;
    this.engineer.do('type');
    this.store.place(STORE[0], STORE[1], Math.PI);
    this.store.do('clip');
    this.packer.place(PACK[0], PACK[1], 0, 'e2');
    this.packer.do('work');
    this.driver.place(DRIVER[0], DRIVER[1], -1.2);
    this.driver.do('lean');
    // погрузчик: водит кладовщик
    this.fork = dyn(new THREE.Group());
    const m = take(ctx, 'forklift', rough(ctx, 'forklift'));
    this.fork.add(m);
    ctx.group('storage').add(this.fork);
    this.mast = node(m, 'mast');
    this.forks = node(m, 'fork');
    this.wheels = [node(m, 'wheelF'), node(m, 'wheelR')];
    this.forkY = this.forks.position.y;
    fuse(m, [], 1.5);
    tone(m, forkWear);
    this.fork.position.set(FORK.x, 0, FORK.z);
    this.fork.rotation.y = FORK.yaw;
    finish.pusher = {
      come: () => {
        this.busy = true;
        if (Math.hypot(this.packer.x - 3.66, this.packer.z - 4.0) > 0.4 && !this.packer.walking)
          void this.packer.walk([3.66, 3.5], 0, 'con');
      },
      push: () => {
        this.busy = this.pushing = true;
        this.packer.act = 'push';
      },
      leave: () => {
        if (!this.busy) return;
        this.busy = this.pushing = false;
        this.packer.act = 'idle';
        void this.packer.walk(PACK, 0, 'e2').then(() => !this.busy && this.packer.do('work'));
      },
    };
    this.taps(m);
  }
  private taps(fork: THREE.Object3D) {
    const T = this.ctx.taps,
      body = (id: string, p: Person, label: string, lines: string[], act: Act = 'wave') => {
        let n = 0;
        T.add({
          id: 'ent-' + id,
          obj: tapBox(p.root, [0.55, 1.5, 0.5], [0, 0.75, 0]),
          label,
          say: () => (p === this.hero && (this.ctx.scene.userData.hint as (() => string) | undefined)?.()) || lines[n++ % lines.length],
          onTap: () => {
            p.greet(3.2);
            if (!p.walking && p.act !== 'push' && !p.sit && p !== this.hero) {
              const was = p.act;
              p.do(act, 1.7);
              this.after.push({ p, act: was, t: 1.75 });
            }
          },
        });
      };
    body('operator', this.hero, 'Оператор', [
      'Веди меня к следующему делу, а я уж не подведу.',
      'Смотрим на рез только через кожух. Даже одним глазком.',
      'Хороший рез слышно: шипит ровно, без плевков.',
    ]);
    body('engineer', this.engineer, 'Технолог', [
      'Технолог: «Раскрой — это тетрис, где за дырки платят».',
      'Технолог: «Третья чашка. Программа почти готова».',
      'Технолог: «Мостики оставила. Детали не встанут на дыбы».',
    ]);
    body('storeman', this.store, 'Кладовщик', [
      'Кладовщик: «Нержавейка справа, чёрная слева. Не перепутай».',
      'Кладовщик: «Лист без бирки — это загадка, а не металл».',
      'Кладовщик: «Под кассетой не стоим. И под краном тоже».',
    ]);
    body('packer', this.packer, 'Упаковщица', [
      'Упаковщица: «Между деталями картон. Царапины в счёт не входят».',
      'Упаковщица: «Пупырку щёлкать только после смены».',
      'Упаковщица: «Двенадцать штук. Пересчитала дважды».',
    ]);
    body('driver', this.driver, 'Водитель', [
      'Водитель: «Довезу хоть котельную, хоть снежинки. Снежинки бережнее».',
      'Водитель: «Груз крепим ремнями. Честное слово не держит».',
    ]);
    // шильдик с обоих бортов
    for (const s of [-1, 1]) {
      const l = label(0.4, 0.1, '#23282a', '#f2b52c');
      l.set('ВОЛ-15 · 1,5 т');
      l.mesh.position.set(s * 0.409, 0.68, -0.58);
      l.mesh.rotation.y = (s * Math.PI) / 2;
      fork.add(l.mesh);
    }
    T.add({
      id: 'ent-forklift',
      obj: tapBox(fork, [1, 1.7, 2.1], [0, 0.85, 0]),
      label: 'Погрузчик',
      card: 'rack',
      say: 'Поднимает полторы тонны. Гудит на поворотах, даже когда никого нет.',
      onTap: () => {
        this.f.to = this.f.lift > 0.3 ? 0 : 0.75;
        this.ctx.audio.play('forklift', { pos: this.fork.position });
      },
    });
  }
  private after: { p: Person; act: Act; t: number }[] = [];
  private head = new THREE.Vector3();
  operator: Entities['operator'] = {
    go: s => {
      const q = this.spot(s);
      this.heroAt = s;
      this.recall(s);
      return this.hero.walk(q.p, q.face, STAND[s].node, VIA[s]);
    },
    place: s => {
      this.heroAt = s;
      this.hero.station(s);
      this.hero.act = 'idle';
      const q = this.spot(s);
      this.hero.x = q.p[0];
      this.hero.z = q.p[1];
      this.ctx.shadowsDirty();
    },
    act: (a, sec) => this.hero.do(a, sec),
    at: () => this.hero.over(this.head),
  };
  /** Место у стеллажа зависит от кассеты: под выдвинутой не стоят. */
  private spot(s: StationId | 'rest'): { p: P2; face: number } {
    if (s === 'storage' && this.rackOut) return { p: [-6.75, 0.2], face: Math.PI };
    // крупный план: отойти в сторону, чтобы каска не закрывала дело
    const a = ASIDE[s];
    if (a?.pose.includes(this.ctx.rig.pose)) return a;
    return { p: STAND[s].p, face: STAND[s].face };
  }
  /** Стеллаж двигает кассету: отойти с дороги. */
  rackMoves(open: boolean) {
    this.rackOut = open;
  }
  /** Подвинуться, если место сместилось: кассета выехала, камера подошла вплотную. */
  private shift() {
    if (this.hero.walking) return;
    const q = this.spot(this.heroAt);
    if (Math.hypot(q.p[0] - this.hero.x, q.p[1] - this.hero.z) > 0.12) void this.hero.follow([q.p], q.face, 1.9);
  }
  /** Погрузчик уступает дорогу к углу отдыха. */
  private recall(s: string) {
    if (s === 'rest' && this.f.on) this.f.goal = FORK.x;
  }
  /** hidden — виден музей: до конца идут только поход и жест оператора и работа упаковщицы с тележкой. */
  update(dt: number, t: number, hidden = false) {
    if (hidden) {
      if (this.pushing) this.push();
      if (this.hero.busy) this.hero.update(dt);
      if (this.busy) this.packer.update(dt);
      return;
    }
    for (let i = this.after.length - 1; i >= 0; i--) {
      const a = this.after[i];
      if ((a.t -= dt) <= 0) {
        if (!a.p.walking && a.p.act === 'idle') a.p.do(a.act);
        this.after.splice(i, 1);
      }
    }
    this.lives(dt);
    this.shift();
    this.lift(dt, t);
    if (this.pushing) this.push();
    for (const p of this.all) p.update(dt);
  }
  /** Упаковщица держится за ручку тележки. */
  private push() {
    const c = this.finish.cart,
      p = this.packer,
      x = c.x - Math.cos(c.yaw) * 0.82,
      z = c.z + Math.sin(c.yaw) * 0.82;
    p.drag(x, z, Math.PI / 2 + c.yaw);
  }
  private lives(dt: number) {
    const k = this.clock,
      e = this.engineer,
      r = this.r;
    if ((k.eng -= dt) < 0) {
      // печатает, пьёт кофе, думает
      const a = e.act === 'type' ? (r() < 0.6 ? 'sip' : 'lean') : 'type';
      e.do(a);
      k.eng = a === 'type' ? 9 + r() * 12 : a === 'sip' ? 7 : 4 + r() * 3;
    }
    if ((k.pack -= dt) < 0) {
      if (!this.busy && !this.packer.walking) this.packer.do(this.packer.act === 'work' ? 'look' : 'work');
      k.pack = this.packer.act === 'work' ? 8 + r() * 10 : 3 + r() * 2;
    }
    if ((k.drive -= dt) < 0) {
      this.driver.do(this.driver.act === 'lean' ? 'clip' : 'lean');
      k.drive = 9 + r() * 12;
    }
    if ((k.store -= dt) < 0) {
      k.store = 16 + r() * 14;
      if (this.f.on || this.store.walking) return;
      if (r() < 0.65 && this.heroAt !== 'rest') this.board();
      else this.store.do(this.store.act === 'clip' ? 'look' : 'clip');
    }
  }
  private board() {
    const s = this.store;
    void s
      .follow(
        [
          [-9.75, 1.75],
          [FORK.x - 0.35, 2.02],
        ],
        0,
        1.5,
      )
      .then(() => {
        if (Math.hypot(s.x - (FORK.x - 0.35), s.z - 2.02) > 0.1) return;
        this.f.on = true;
        this.f.goal = FORK.x + FORK.run;
        this.f.wait = 0;
        s.do('drive');
        s.sit = 1;
        this.ctx.audio.play('forklift', { pos: this.fork.position });
      });
  }
  private lift(dt: number, t: number) {
    const f = this.f,
      s = this.store,
      x0 = f.x;
    if (f.on) {
      if (f.wait > 0) f.wait -= dt;
      else {
        const d = f.goal - f.x;
        let v = clamp(d * 1.4, -0.9, 0.9);
        // человек рядом с полосой: стоп
        for (const p of this.all)
          if (p !== s && Math.abs(p.z - FORK.z) < 0.85 && (p.x - f.x) * Math.sign(v) > 0 && Math.abs(p.x - f.x) < 2.3) v = 0;
        f.v = damp(f.v, v, 3, dt);
        f.x += f.v * dt;
        if (Math.abs(d) < 0.03) {
          if (f.goal !== FORK.x) {
            // у стеллажа поработал вилами и назад
            f.to = f.to ? 0 : 0.8;
            f.wait = 3.2;
            f.goal = FORK.x;
          } else {
            f.on = false;
            f.v = 0;
            f.to = 0;
            s.sit = 0;
            s.floor = 0;
            s.place(FORK.x - 0.35, 2.02, 0);
            void s.follow([[-9.75, 1.75], STORE], Math.PI, 1.5).then(() => s.do('clip'));
          }
        }
      }
      if (f.on) {
        s.floor = 0.2;
        s.drag(f.x - 0.3, FORK.z, FORK.yaw);
        s.act = 'drive';
        this.ctx.shadowsDirty();
      }
    }
    const was = f.lift;
    f.lift = damp(f.lift, f.to, 1.8, dt);
    if (Math.abs(f.lift - was) > 1e-4) this.ctx.shadowsDirty();
    this.forks.position.y = this.forkY + f.lift;
    this.fork.position.x = f.x;
    this.fork.position.y = Math.abs(f.v) > 0.05 ? Math.sin(t * 38) * 0.003 : 0;
    this.mast.rotation.x = damp(this.mast.rotation.x, -clamp(f.lift, 0, 1) * 0.04, 4, dt);
    const roll = (f.x - x0) / 0.17;
    if (roll) for (const w of this.wheels) w.rotation.x += roll;
  }
  /** Все, кого объезжает робот. */
  crowd = () => this.all;
}
