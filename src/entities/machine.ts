// Станок «ЛУЧ-7»: корпус, кожух, портал с головой, сменный стол, световая завеса, светофор и пульт.
import * as THREE from 'three';
import { AT, MACHINE } from '../core/layout';
import { clamp, damp, ease, lerp } from '../core/anim';
import { tapBox } from '../core/taps';
import type { Ctx, Entities, Screen, Tower } from '../core/types';
import { fuse } from './fuse';
import { Rough, Track, dyn, eachMesh, lamp, node, paint, take, v3 } from './kit';
import { rough } from './rough';
import { ConsoleScreen } from './screen';
import { slatWear, tone } from './wear';
const BED = MACHINE.bed,
  OUT = MACHINE.out,
  CAB = MACHINE.cabin,
  /** Верх гребёнки над осью модели стола. */
  TEETH = 0.12,
  /** Верх направляющих, на них едут каретки портала. */
  RAIL = 0.95,
  LINKS = 46,
  PITCH = 0.045;
export class Machine implements Pick<Entities, 'machine'> {
  readonly root: THREE.Group;
  /** Сменный стол: 0 — снаружи, 1 — в кабине. */
  k = 1;
  hoodK = 0;
  private slide = new Track();
  private lid = new Track();
  private run = new Track();
  private btn = new Track();
  private table: THREE.Group;
  private hood: THREE.Group;
  private gantry: THREE.Group;
  private car: THREE.Object3D;
  private tool: THREE.Object3D;
  private off = new THREE.Vector3();
  private toolY = 0;
  private carZ = 0;
  private pinions: THREE.Object3D[];
  private lamps: Record<'red' | 'yellow' | 'green', THREE.MeshStandardMaterial>;
  private state: Tower = 'off';
  private chain: THREE.InstancedMesh;
  private chainX = 1e9;
  private wave = 0;
  private servo = 0;
  private curtain: THREE.Mesh;
  private rays: THREE.MeshBasicMaterial;
  private stop: THREE.Object3D;
  private stopY = 0;
  private scr = new ConsoleScreen();
  // голова в координатах листа
  private hx: number = MACHINE.park[0];
  private hy: number = MACHINE.park[1];
  private hh = 0.12;
  private lift = 0;
  private lx = this.hx;
  private ly = this.hy;
  private tipAt = new THREE.Vector3();
  constructor(private ctx: Ctx) {
    const R = (this.root = ctx.group('machine')),
      put = (n: string, x: number, y: number, z: number) => {
        const g = take(ctx, n, rough(ctx, n));
        g.position.set(x, y, z);
        R.add(g);
        return g;
      };
    const cabin = put('cabin', CAB.x, 0, CAB.z);
    put('table_frame', OUT[0], 0, OUT[2]);
    this.hood = dyn(put('hood', CAB.x, CAB.h, CAB.z - CAB.d / 2 + 0.03));
    fuse(this.hood);
    this.table = dyn(put('table', BED[0], BED[1] - TEETH, BED[2]));
    fuse(this.table);
    tone(this.table, slatWear);
    this.gantry = dyn(put('gantry', 0, RAIL, CAB.z));
    const car = take(ctx, 'head_car', rough(ctx, 'head_car'));
    this.gantry.add(car);
    this.car = dyn(car);
    this.tool = node(car, 'tool');
    // смещение кончика сопла от осей портала и каретки
    this.gantry.position.set(0, 0, 0);
    this.gantry.updateMatrixWorld(true);
    this.tool.getWorldPosition(this.off);
    this.toolY = this.tool.position.y - this.off.y;
    this.gantry.position.set(0, RAIL, CAB.z);
    this.pinions = [node(this.gantry, 'servoL'), node(this.gantry, 'servoR')].map(dyn);
    fuse(this.gantry, [], 1.6);
    this.lamps = { red: lamp(0xff3b22), yellow: lamp(0xffb81f), green: lamp(0x37d978) };
    // светофор на своей стойке за правым углом кабины: виден и при открытом кожухе
    const tx = CAB.x + CAB.w / 2 + 0.14,
      tz = CAB.z - CAB.d / 2 + 0.2,
      tower = put('tower', tx, 1.25, tz),
      pole = new Rough(ctx).cyl('zinc', [0.022, 0.022, 1.26, 12], [0, 0, 0]).box('dark', [0.2, 0.05, 0.07], [-0.08, 0.72, 0]).build();
    pole.position.set(tx, 0, tz);
    R.add(pole);
    for (const c of ['red', 'yellow', 'green'] as const) paint(node(tower, c), this.lamps[c], n => !n || n.startsWith('glow'));
    this.chain = this.makeChain();
    [this.curtain, this.rays] = this.makeCurtain();
    // пульт
    const desk = put('console', AT.console[0], AT.console[1], AT.console[2]),
      scr = node(desk, 'screen');
    let found = false;
    eachMesh(scr, m => {
      if ((m.material as THREE.Material).name === 'screen') {
        m.material = this.scr.mat;
        m.castShadow = false;
        found = true;
      }
    });
    if (!found) {
      const m = dyn(new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.52), this.scr.mat));
      m.position.set(0, 1.4, -0.12);
      m.rotation.x = -0.2;
      desk.add(m);
    }
    this.stop = node(desk, 'estop');
    this.stopY = this.stop.position.y;
    fuse(this.stop);
    this.taps(cabin, desk, tower);
    this.apply();
  }
  private makeChain() {
    const g = new THREE.BoxGeometry(PITCH * 0.86, 0.034, 0.075),
      m = dyn(new THREE.InstancedMesh(g, this.ctx.mats.get('plasticBlack'), LINKS));
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    this.root.add(m);
    return m;
  }
  /** Световая завеса у выдвинутого стола: лучи между жёлтыми столбиками. */
  private makeCurtain(): [THREE.Mesh, THREE.MeshBasicMaterial] {
    const mat = new THREE.MeshBasicMaterial({
        color: 0xff3a20,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
      pts: number[] = [],
      idx: number[] = [];
    for (let i = 0; i < 6; i++) {
      const y = 0.45 + i * 0.11,
        r = 0.0035,
        b = pts.length / 3;
      for (const z of [-0.95, 0.95]) pts.push(0, y - r, z, 0, y + r, z);
      idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    g.setIndex(idx);
    mat.side = THREE.DoubleSide;
    const m = dyn(new THREE.Mesh(g, mat));
    m.position.set(OUT[0] - 1.65, 0, OUT[2]);
    m.renderOrder = 4;
    this.root.add(m);
    return [m, mat];
  }
  private taps(cabin: THREE.Object3D, desk: THREE.Object3D, tower: THREE.Object3D) {
    const T = this.ctx.taps,
      { w, h, d } = CAB;
    T.add({
      id: 'ent-cabin',
      obj: tapBox(cabin, [w, h - 0.1, d], [0, h / 2, 0]),
      label: 'Станок «ЛУЧ-7»',
      card: 'cnc',
      say: 'Шесть киловатт в луче тоньше волоса. Всё остальное железо нужно, чтобы вести его точно.',
    });
    T.add({
      id: 'ent-hood',
      obj: tapBox(this.hood, [w, 0.7, d], [0, 0.36, d / 2]),
      label: 'Защитный кожух',
      card: 'laser-class',
      say: 'Стекло не пропускает невидимый луч. Кожух закрыт — станок безопасен, как DVD-плеер.',
    });
    T.add({
      id: 'ent-head',
      obj: tapBox(this.tool, [0.24, 0.6, 0.24], [0, 0.3, 0]),
      label: 'Режущая голова',
      card: 'head',
      say: 'Внутри две линзы и защитное стекло. Сопло идёт в миллиметре от листа, не касаясь.',
    });
    T.add({
      id: 'ent-table',
      obj: tapBox(this.table, [2.8, 0.2, 1.6], [0, 0.05, 0]),
      label: 'Сменный стол',
      card: 'table',
      say: 'Гребёнка держит лист на остриях: лучу почти не во что упереться снизу.',
    });
    T.add({
      id: 'ent-gantry',
      obj: tapBox(this.gantry, [0.4, 0.4, 2.4], [0.1, 0.25, 0]),
      label: 'Портал',
      card: 'gantry',
      say: 'Два мотора толкают балку с обеих сторон. Иначе она встала бы наискосок.',
    });
    T.add({
      id: 'ent-tower',
      obj: tapBox(tower, [0.26, 0.8, 0.26], [0, 0.35, 0]),
      label: 'Светофор станка',
      card: 'laser-class',
      say: () =>
        ({
          off: 'Лампы не горят: станок обесточен.',
          wait: 'Жёлтый: станок ждёт человека.',
          ready: 'Зелёный: всё готово, можно пускать.',
          run: 'Зелёный мигает: идёт рез, внутрь не лезем.',
          alarm: 'Красный: авария. Сначала разобраться, потом сбрасывать.',
        })[this.state],
    });
    T.add({
      id: 'ent-console',
      obj: tapBox(desk, [0.95, 1.7, 0.5], [0, 0.85, 0]),
      label: 'Пульт ЧПУ',
      card: 'cnc',
      say: 'Программу пишет технолог, а пульт раздаёт её моторам по тысяче команд в секунду.',
    });
    T.add({
      id: 'ent-estop',
      obj: tapBox(this.stop, [0.2, 0.18, 0.2], [0, 0.04, 0]),
      label: 'Стоп-кнопка',
      say: 'Грибок большой и красный, чтобы попасть ладонью не глядя. Отпускается поворотом.',
      onTap: () => {
        this.machine.estop();
        this.ctx.audio.play('click', { pos: v3(AT.console) });
      },
    });
  }
  get tableX() {
    return lerp(OUT[0], BED[0], this.k);
  }
  private apply() {
    this.table.position.x = this.tableX;
    this.hood.rotation.x = -1.22 * this.hoodK;
    this.place();
  }
  private place() {
    const X = BED[0] + this.hx,
      Z = BED[2] - this.hy,
      Y = BED[1] + this.hh + this.lift;
    this.gantry.position.x = X - this.off.x;
    this.carZ = Z - CAB.z - this.off.z;
    this.car.position.z = this.carZ;
    this.tool.position.y = this.toolY + (Y - RAIL);
  }
  machine: Entities['machine'] = {
    tower: s => void (this.state = s),
    hood: async open => {
      const a = this.hoodK,
        b = open ? 1 : 0,
        live = this.lid.begin();
      if (Math.abs(a - b) < 0.01) return;
      this.ctx.audio.play('hood', { pos: v3([CAB.x, 1.5, CAB.z]) });
      await this.lid.run(
        live,
        open ? 1.4 : 1.25,
        k => {
          this.hoodK = lerp(a, b, k);
          this.hood.rotation.x = -1.22 * this.hoodK;
        },
        // открываясь, чуть пружинит на газлифтах; закрываясь, мягко садится
        open ? k => ease.io(k) + Math.sin(k * Math.PI * 3) * 0.02 * k * (1 - k) * 4 : ease.io,
      );
    },
    table: async where => {
      const a = this.k,
        b = where === 'in' ? 1 : 0,
        live = this.slide.begin();
      if (Math.abs(a - b) < 0.002) return;
      const pos = v3([(OUT[0] + BED[0]) / 2, 0.8, BED[2]]);
      this.ctx.audio.play('tableMove', { pos });
      const ok = await this.slide.run(live, 0.7 + 2.4 * Math.abs(a - b), k => {
        this.k = lerp(a, b, k);
        this.table.position.x = this.tableX;
      });
      if (ok) this.ctx.audio.play('tableStop', { pos });
    },
    head: (x, y, h) => {
      this.run.stop();
      this.hx = x;
      this.hy = y;
      this.hh = Math.max(0, h);
      this.place();
    },
    headTo: async (x, y, h, sec) => {
      const x0 = this.hx,
        y0 = this.hy,
        h0 = this.hh,
        d = Math.hypot(x - x0, y - y0),
        up = d > 0.15 ? Math.max(0, 0.07 - Math.max(h0, h)) : 0,
        live = this.run.begin();
      await this.run.run(live, sec ?? 0.25 + d / 1.9, k => {
        this.hx = lerp(x0, x, k);
        this.hy = lerp(y0, y, k);
        this.hh = Math.max(0, lerp(h0, h, k) + Math.sin(k * Math.PI) * up);
        this.place();
      });
    },
    tip: () => this.tipAt.set(BED[0] + this.hx, BED[1] + this.hh + this.lift, BED[2] - this.hy),
    screen: (s: Screen) => this.scr.set(s),
    estop: () => {
      const live = this.btn.begin();
      void this.btn
        .run(live, 0.1, k => (this.stop.position.y = this.stopY - 0.022 * k), ease.out)
        .then(ok => ok && this.btn.run(live, 1.1, () => {}, ease.lin))
        .then(
          ok =>
            ok &&
            this.btn.run(live, 0.45, k => {
              this.stop.rotation.y = Math.sin(k * Math.PI) * 0.9;
              this.stop.position.y = this.stopY - 0.022 * (1 - k * k);
            }),
        );
    },
  };
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private p = new THREE.Vector3();
  private one = new THREE.Vector3(1, 1, 1);
  private zAxis = new THREE.Vector3(0, 0, 1);
  /** Кабель-канал лежит петлёй: низ закреплён на станине, верх едет с порталом. */
  private layChain(gx: number) {
    const r = 0.055,
      L = LINKS * PITCH,
      fix = CAB.x + 0.1,
      bend = (L - Math.PI * r + fix + gx) / 2,
      y0 = 0.86,
      z = CAB.z - 0.96;
    for (let i = 0; i < LINKS; i++) {
      let s = (i + 0.5) * PITCH,
        x: number,
        y: number,
        a = 0;
      const low = bend - fix;
      if (s < low) {
        x = fix + s;
        y = y0;
      } else if ((s -= low) < Math.PI * r) {
        a = s / r;
        x = bend + Math.sin(a) * r;
        y = y0 + r - Math.cos(a) * r;
      } else {
        s -= Math.PI * r;
        a = Math.PI;
        x = bend - s;
        // провис и дрожь верхней ветви
        const span = Math.max(0.01, bend - gx);
        y = y0 + 2 * r - Math.sin(clamp(s / span, 0, 1) * Math.PI) * (0.012 + this.wave * 0.012 * Math.sin(s * 22 + gx * 30));
      }
      this.q.setFromAxisAngle(this.zAxis, a);
      this.chain.setMatrixAt(i, this.m.compose(this.p.set(x, y, z), this.q, this.one));
    }
    this.chain.instanceMatrix.needsUpdate = true;
  }
  /** hidden — виден музей: голова и портал живут, лампы, завеса и экран пульта ждут возвращения. */
  update(dt: number, t: number, hidden = false) {
    // холостой ход видно по скорости: голова приподнимается и плавно возвращается
    const dx = this.hx - this.lx,
      dy = this.hy - this.ly,
      v = dt > 0 ? Math.hypot(dx, dy) / dt : 0;
    this.lx = this.hx;
    this.ly = this.hy;
    const want = v > 1.3 && this.hh < 0.06 ? 0.045 : 0,
      was = this.lift;
    this.lift = damp(this.lift, want, want ? 22 : 16, dt);
    if (this.lift < 0.0004) this.lift = 0;
    if (was !== this.lift) this.place();
    if (v > 0.001) this.ctx.shadowsDirty();
    const hum = this.servo;
    this.servo = damp(hum, Math.min(1, v / 2), 10, dt);
    if (hum > 0.02 || this.servo > 0.02) this.ctx.audio.loop('servo', this.servo > 0.02 ? this.servo : 0);
    this.wave = damp(this.wave, Math.min(1, Math.abs(dx) / Math.max(dt, 1e-3)), 4, dt);
    const gx = this.gantry.position.x + 0.1;
    if (Math.abs(gx - this.chainX) > 1e-4 || this.wave > 0.02) {
      // рейки снаружи шестерён, поэтому валы крутятся навстречу
      this.pinions.forEach((p, i) => (p.rotation.y = ((i ? -1 : 1) * this.gantry.position.x) / 0.03));
      this.chainX = gx;
      this.layChain(gx);
    }
    if (hidden) return this.scr.rest();
    // светофор
    const P = this.ctx.env.power,
      s = this.state,
      pulse = 0.55 + 0.45 * Math.sin(t * 5),
      blink = Math.sin(t * 9) > 0 ? 1 : 0.08,
      set = (m: THREE.MeshStandardMaterial, k: number) => (m.emissiveIntensity = damp(m.emissiveIntensity, k * P * 2.4, 16, dt));
    set(this.lamps.green, s === 'ready' ? 1 : s === 'run' ? pulse : 0);
    set(this.lamps.yellow, s === 'wait' ? 1 : 0);
    set(this.lamps.red, s === 'alarm' ? blink : 0);
    // завеса горит, когда стол снаружи или едет; вздрагивает от движения
    const moving = this.k > 0.002 && this.k < 0.998;
    this.rays.opacity = damp(this.rays.opacity, P * (moving ? 0.55 + 0.35 * Math.sin(t * 14) : this.k < 0.5 ? 0.42 : 0.12), 8, dt);
    this.curtain.visible = this.rays.opacity > 0.01;
    this.scr.update(dt, P);
  }
}
