// Кассетный стеллаж: пять выдвижных ярусов с листами и бирками.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { AT, SHEET } from '../core/layout';
import { damp, ease, lerp } from '../core/anim';
import { tapBox } from '../core/taps';
import { MATERIALS } from '../game/data';
import type { Ctx, SheetSpec } from '../core/types';
import { Rough, Track, dyn, eachMesh, node, take, v3 } from './kit';
import { fuse } from './fuse';
import { rough } from './rough';
import { battered } from './wear';
/** Полный вылет кассеты: лист целиком выходит из-под верхних ярусов. */
export const PULL = 2.82;
const N = 5,
  /** Вершин бирок на ярус: сбоку и две на торце. */
  QUAD = 12,
  FONT = '"Sofia Sans Condensed", "Arial Narrow", sans-serif',
  DEFAULT: SheetSpec[] = [
    { mat: 'steel', t: 6 },
    { mat: 'inox', t: 2 },
    { mat: 'alu', t: 3 },
    { mat: 'brass', t: 2 },
    { mat: 'copper', t: 2 },
  ];
/** Факты, которые в облачко целиком не помещаются. */
const SHORT: Partial<Record<SheetSpec['mat'], string>> = {
  inox: 'Нержавейку режут азотом: плёнка хрома цела, и кромка остаётся светлой.',
  brass: 'Медь с цинком. Холодная отражает почти весь луч, а цинк закипает первым.',
};
export class Cassettes {
  list: SheetSpec[] = DEFAULT;
  /** Выдвинутая кассета. */
  out: number | null = null;
  readonly pull = [0, 0, 0, 0, 0];
  private track = new Track();
  private nodes: THREE.Object3D[] = [];
  private home: number[] = [];
  private stacks: THREE.Object3D[] = [];
  private top: number[] = [];
  private boxes: THREE.Mesh[] = [];
  private canvas = document.createElement('canvas');
  private tex: THREE.CanvasTexture;
  private cards: THREE.BufferGeometry;
  private cardX: Float32Array;
  private glow = [0.82, 0.82, 0.82, 0.82, 0.82];
  /** Игрок выбирает кассету: бирка под курсором ярче. */
  hot = -1;
  onMove: ((level: number, open: boolean) => void) | null = null;
  constructor(private ctx: Ctx) {
    const rack = take(ctx, 'rack', rough(ctx, 'rack'));
    rack.position.set(...AT.rack);
    ctx.group('storage').add(rack);
    this.canvas.width = 512;
    this.canvas.height = 128 * N + 5 * 138;
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    const box = new THREE.Box3(),
      cards: THREE.BufferGeometry[] = [];
    for (let i = 0; i < N; i++) {
      const n = node(rack, 'c' + i);
      this.nodes.push(n);
      this.home.push(n.position.x);
      let s = n.getObjectByName('stack');
      if (!s) {
        s = new Rough(ctx).box('steel', [SHEET.w, 0.05, SHEET.h], [0, 0.06, 0], 0.002).build();
        s.name = 'stack';
        n.add(s);
      }
      s.userData.solo = true;
      dyn(s);
      this.stacks.push(s);
      rack.updateMatrixWorld(true);
      this.top.push(box.setFromObject(s, true).max.y);
      this.boxes.push(tapBox(n, [3.1, 0.4, 1.66], [0.05, 0.12, 0]));
      // бирка на торце, лицом к зрителю: металл и толщина
      const g = new THREE.PlaneGeometry(0.62, 0.155).translate(0.95, n.position.y - 0.005, 0.838),
        uv = g.attributes.uv;
      for (let k = 0; k < 4; k++) uv.setY(k, 1 - ((i + 1 - uv.getY(k)) * 128) / this.canvas.height);
      g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(0.82), 3));
      cards.push(g);
      // таблички на торце кассеты: номер яруса и предел нагрузки
      for (const z of [-0.52, 0.52]) {
        const e = new THREE.PlaneGeometry(0.256, 0.069).rotateY(Math.PI / 2).translate(1.5475, n.position.y - 0.008, z),
          t = e.attributes.uv;
        for (let k = 0; k < 4; k++) t.setY(k, 1 - (128 * N + (i + 1 - t.getY(k)) * 138) / this.canvas.height);
        e.setAttribute('color', new THREE.BufferAttribute(new Float32Array(12).fill(0.82), 3));
        cards.push(e);
      }
      ctx.taps.add({
        id: 'ent-cassette' + i,
        obj: this.boxes[i],
        label: () => `${MATERIALS[this.list[i].mat].name}, ${this.list[i].t} мм`,
        card: 'rack',
        say: () =>
          SHORT[this.list[i].mat] ?? MATERIALS[this.list[i].mat].fact ?? 'Каждому листу своя полка: лист с чужим режимом — это брак.',
      });
    }
    // бирки одной сеткой: ездят вместе с кассетой
    const tags = dyn(
      new THREE.Mesh(mergeGeometries(cards), new THREE.MeshBasicMaterial({ map: this.tex, vertexColors: true, name: 'rack-label' })),
    );
    tags.userData.solo = true;
    tags.frustumCulled = false;
    rack.add(tags);
    this.cards = tags.geometry;
    this.cardX = (this.cards.attributes.position.array as Float32Array).slice();
    // контейнер лома неподвижен и склеен со стеллажом: царапины на нём не стоят отдельного вызова отрисовки
    const bin = take(ctx, 'scrap_bin', rough(ctx, 'scrap_bin'));
    battered(ctx, bin);
    bin.position.set(AT.scrap[0] - AT.rack[0], AT.scrap[1] - AT.rack[1], AT.scrap[2] - AT.rack[2]);
    rack.add(bin);
    fuse(rack, [], 2.2);
    this.stock(DEFAULT);
  }
  stock(list: SheetSpec[]) {
    this.list = Array.from({ length: N }, (_, i) => list[i] ?? list[i % Math.max(1, list.length)] ?? DEFAULT[i]);
    this.list.forEach((s, i) => eachMesh(this.stacks[i], m => (m.material = this.ctx.mats.sheet(s.mat))));
    this.draw();
  }
  private draw() {
    const x = this.canvas.getContext('2d')!;
    this.list.forEach((s, i) => {
      const y = i * 128;
      x.fillStyle = '#f3ecd9';
      x.fillRect(0, y, 512, 128);
      x.fillStyle = '#' + MATERIALS[s.mat].color.toString(16).padStart(6, '0');
      x.fillRect(0, y, 74, 128);
      x.fillStyle = '#2b2f30';
      x.fillRect(74, y, 5, 128);
      x.font = `800 74px ${FONT}`;
      x.textAlign = 'left';
      x.fillText(MATERIALS[s.mat].name, 98, y + 88, 250);
      x.fillStyle = '#c23c25';
      x.textAlign = 'right';
      x.fillText(s.t + ' мм', 494, y + 88, 150);
      const e = 128 * N + i * 138;
      x.fillStyle = '#f3ecd9';
      x.fillRect(0, e, 512, 138);
      x.fillStyle = '#2b2f30';
      x.font = `800 112px ${FONT}`;
      x.textAlign = 'left';
      x.fillText('№ ' + (i + 1), 34, e + 108, 200);
      x.font = `600 74px ${FONT}`;
      x.textAlign = 'right';
      x.fillText('до 3 т', 484, e + 96, 220);
    });
    this.tex.needsUpdate = true;
  }
  /** Уровень, где лежит такой лист. */
  find(s: SheetSpec) {
    const exact = this.list.findIndex(q => q.mat === s.mat && q.t === s.t),
      near = this.list.findIndex(q => q.mat === s.mat);
    return exact >= 0 ? exact : near >= 0 ? near : 0;
  }
  /** Мировая точка верхнего листа. */
  spot(i: number, o = new THREE.Vector3()) {
    return o.set(AT.rack[0] + this.pull[i] * PULL, this.top[i], AT.rack[2]);
  }
  private set(i: number, k: number) {
    this.pull[i] = k;
    this.nodes[i].position.x = this.home[i] + k * PULL;
    const p = this.cards.attributes.position;
    for (let v = i * QUAD; v < (i + 1) * QUAD; v++) p.setX(v, this.cardX[v * 3] + k * PULL);
    p.needsUpdate = true;
  }
  async open(i: number | null): Promise<void> {
    const from = [...this.pull],
      live = this.track.begin(),
      busy = from.some((k, j) => (j === i ? k < 0.999 : k > 0.001));
    this.out = i;
    if (!busy) return;
    const shut = from.some((k, j) => j !== i && k > 0.001),
      pos = v3(AT.rack);
    this.ctx.audio.play('tableMove', { pos, rate: 1.25, gain: 0.7 });
    if (shut) {
      from.forEach((k, j) => j !== i && k > 0.001 && this.onMove?.(j, false));
      await this.track.run(live, 1.2, k => from.forEach((f, j) => j !== i && f > 0 && this.set(j, lerp(f, 0, k))));
      if (live()) this.ctx.audio.play('tableStop', { pos, gain: 0.5 });
    }
    if (i !== null && live()) {
      const a = this.pull[i];
      this.onMove?.(i, true);
      // тяжёлая кассета: трогается с усилием, у упора чуть отыгрывает назад
      await this.track.run(live, 1.7, k => this.set(i, lerp(a, 1, k) - Math.sin(Math.max(0, k - 0.9) * 31.4) * 0.006), ease.io);
      if (live()) this.ctx.audio.play('tableStop', { pos, gain: 0.6 });
    }
  }
  pick(ray: THREE.Raycaster): number | null {
    let best: number | null = null,
      d = Infinity;
    this.boxes.forEach((b, i) => {
      const h = ray.intersectObject(b, false)[0];
      if (h && h.distance < d) {
        d = h.distance;
        best = i;
      }
    });
    this.hot = best ?? -1;
    return best;
  }
  update(dt: number) {
    const c = this.cards.attributes.color;
    for (let i = 0; i < N; i++) {
      const to = this.hot === i ? 1.15 : 0.82;
      if (Math.abs(this.glow[i] - to) < 0.004) continue;
      const k = (this.glow[i] = damp(this.glow[i], to, 10, dt));
      for (let v = i * QUAD; v < (i + 1) * QUAD; v++) c.setXYZ(v, k, k, k);
      c.needsUpdate = true;
    }
  }
}
