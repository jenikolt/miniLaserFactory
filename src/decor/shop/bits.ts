// Набор обстановщика поверх Kit архитектора: модели по имени (с заместителем верного размера), местные системы, подписи-бирки, живые узлы.
import * as THREE from 'three';
import type { AreaId, Ctx, Tap, V3 } from '../../core/types';
import { rng, tween, ease } from '../../core/anim';
import { unite } from './live';
import { FONT, INK, Kit, atlas, type Draw, type Mat, type PieceOpts } from '../../world/kit';
export { FONT, INK };
export type { Draw };

/** Габариты моделей, которых ещё нет в наборе: коробка нужного размера вместо модели. */
const SIZE: Record<string, V3> = {
  source: [1.3, 1.5, 0.9],
  chiller: [1.2, 1.7, 0.9],
  cabinet: [1.2, 2.05, 0.6],
  filter: [1.5, 2.2, 1.3],
  compressor: [2, 1.5, 1],
  cylinder_rack: [1.5, 1.75, 0.6],
  dewar: [0.9, 2, 0.9],
  sheet_pallet: [2.7, 0.4, 1.5],
  offcut_rack: [1.6, 1.5, 0.7],
  sort_table: [2.6, 0.86, 1.3],
  parts_cart: [0.9, 0.9, 0.6],
  pack_table: [1.6, 0.95, 0.8],
  box_flat: [0.6, 0.12, 0.5],
  box_a: [0.45, 0.35, 0.4],
  box_b: [0.35, 0.25, 0.3],
  pallet: [1.2, 0.14, 0.8],
  pallet_boxes: [1.2, 1, 0.8],
  conveyor_seg: [1.2, 0.62, 1.5],
  pallet_jack: [0.55, 1.1, 1.4],
  barrel: [0.58, 0.88, 0.58],
  bin_waste: [0.45, 0.7, 0.45],
  broom: [0.3, 1.3, 0.1],
  ladder: [0.5, 1.8, 0.8],
  cone: [0.3, 0.45, 0.3],
  bollard: [0.16, 0.9, 0.16],
  extinguisher: [0.2, 0.55, 0.2],
  fire_shield: [1.2, 1.2, 0.2],
  toolbox: [0.45, 0.25, 0.22],
  tool_cart: [0.7, 0.9, 0.45],
  hose_reel: [0.5, 0.5, 0.25],
  fan_floor: [0.6, 0.7, 0.35],
  sweeper_dock: [0.5, 0.3, 0.3],
};

export class Bits extends Kit {
  /** Подвижные узлы: в конце сборки все сливаются в одну сетку с костями (fuse). */
  static live = new Set<THREE.Object3D>();
  /** Повторяющиеся рисунки занимают в атласе одно место. */
  static stamps = new Map<string, ReturnType<typeof atlas>>();
  rnd: () => number;
  constructor(ctx: Ctx, root: THREE.Object3D, seed = 1) {
    super(ctx, root);
    this.rnd = rng(seed);
  }
  /** Мелочь до 10 см тени не отбрасывает: так договорились для склейки. */
  geo(m: Mat, g: THREE.BufferGeometry, p: V3 = [0, 0, 0], o: PieceOpts = {}) {
    if (o.cast === undefined) {
      g.computeBoundingBox();
      const s = g.boundingBox!.getSize(new THREE.Vector3());
      o = { ...o, cast: Math.max(s.x, s.y, s.z) > 0.1 };
    }
    return super.geo(m, g, p, o);
  }
  static area(ctx: Ctx, a: AreaId, seed: number) {
    return new Bits(ctx, ctx.group(a), seed);
  }
  /** Местная система: сдвиг и поворот; dynamic — узел движется, ядро его не склеивает. */
  at(p: V3, rot: V3 | number = 0, dynamic = false) {
    const g = this.group(p, typeof rot === 'number' ? [0, rot, 0] : rot, dynamic);
    if (dynamic) Bits.live.add(g);
    return new Bits(this.ctx, g, 1 + Math.floor(this.rnd() * 1e6));
  }
  /** Надпись на обечайке: полоса шириной w вокруг оси Y радиуса r, середина смотрит на +Z с поворотом ry; p — середина на оси. */
  curved(w: number, h: number, r: number, draw: Draw, p: V3, ry = 0, o: { ppm?: number; cut?: boolean; key?: string } = {}) {
    const { mat, uv } = this.stamp(w, h, draw, { ppm: 400, ...o }),
      g = new THREE.PlaneGeometry(w, h, 12, 1),
      a = g.attributes.position,
      n = g.attributes.normal,
      u = g.attributes.uv;
    for (let i = 0; i < a.count; i++) {
      const t = a.getX(i) / r;
      a.setXYZ(i, Math.sin(t) * r, a.getY(i), Math.cos(t) * r);
      n.setXYZ(i, Math.sin(t), 0, Math.cos(t));
      u.setXY(i, uv[0] + (uv[2] - uv[0]) * u.getX(i), uv[1] + (uv[3] - uv[1]) * u.getY(i));
    }
    return this.geo(mat, g, p, { rot: [0, ry, 0], cast: false });
  }
  private stamp(w: number, h: number, draw: Draw, o: { ppm?: number; cut?: boolean; key?: string }) {
    let s = o.key ? Bits.stamps.get(o.key) : undefined;
    if (!s) {
      const ppm = o.ppm ?? 500;
      s = atlas(o.cut ? 'cut' : 'plain', w * ppm, h * ppm, draw);
      if (o.key) Bits.stamps.set(o.key, s);
    }
    return s;
  }
  /** Наклейка без места: его находит stick (wear.ts). key — общий рисунок у одинаковых. */
  decal(w: number, h: number, draw: Draw, o: { ppm?: number; cut?: boolean; key?: string } = {}) {
    const { mat, uv } = this.stamp(w, h, draw, o),
      g = new THREE.PlaneGeometry(w, h),
      u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) ? uv[2] : uv[0], u.getY(i) ? uv[3] : uv[1]);
    return this.geo(mat, g, [0, 0, 0], { cast: false });
  }
  /** Модель основанием на точке p; пока её нет — коробка верного размера. */
  put(name: string, p: V3, ry = 0, s = 1) {
    if (this.ctx.assets.has(name)) return this.model(name, p, ry, s);
    const b = this.at(p, ry);
    b.root.name = name;
    b.root.scale.setScalar(s);
    b.box('grey', SIZE[name] ?? [0.4, 0.4, 0.4], [0, 0, 0], { r: 0.04 });
    return b.root as THREE.Group;
  }
}

type Play = Ctx['audio']['play'];
/** Живой предмет: play звучит из середины его тап-зоны, а не по центру сцены. */
export function tap(ctx: Ctx, { onTap, ...t }: Omit<Tap, 'onTap'> & { onTap?: (play: Play) => void }) {
  const play: Play = (n, o) => ctx.audio.play(n, { pos: t.obj.getWorldPosition(new THREE.Vector3()), ...o });
  ctx.taps.add({ ...t, onTap: onTap && (() => onTap(play)) });
}

/** Надпись на пустой табличке модели: центр (x, y), размер и z поверхности — из docs/MODELS.md. */
export function plate(
  g: THREE.Object3D,
  k: Bits,
  [w, h]: [number, number],
  [x, y, z]: V3,
  text: string,
  o: { bg?: string; fg?: string; rx?: number; size?: number } = {},
) {
  return new Bits(k.ctx, g).sign(
    w * 0.94,
    h * 0.9,
    rows([[text, o.size ?? 0.66, o.fg]], { bg: o.bg ?? INK.paper }),
    [x, y, z + 0.0025],
    [o.rx ?? 0, 0, 0],
  );
}

const ray = new THREE.Raycaster();
/** Где у модели поверхность: луч в её местных координатах. front — z передней грани в точке (x, y), top — y верха в точке (x, z). */
export function front(g: THREE.Object3D, x: number, y: number, miss = 0) {
  return probe(g, new THREE.Vector3(x, y, 5), new THREE.Vector3(0, 0, -1))?.z ?? miss;
}
export function top(g: THREE.Object3D, x: number, z: number, miss = 0, from = 5) {
  return probe(g, new THREE.Vector3(x, from, z), new THREE.Vector3(0, -1, 0))?.y ?? miss;
}
function probe(g: THREE.Object3D, o: THREE.Vector3, d: THREE.Vector3) {
  g.updateWorldMatrix(true, true);
  ray.set(o.applyMatrix4(g.matrixWorld), d.transformDirection(g.matrixWorld));
  const h = ray.intersectObject(g, true)[0];
  return h ? g.worldToLocal(h.point.clone()) : null;
}

/** Подвижные узлы модели: остальное ядро склеит. */
export function moving(g: THREE.Object3D, ...names: string[]) {
  for (const n of names) {
    const o = g.getObjectByName(n);
    if (o) Bits.live.add(o);
  }
  return g;
}

/** Собрать подвижные узлы всего цеха в одну сетку. */
export function fuse(ctx: Ctx) {
  unite(ctx, [...Bits.live]);
  Bits.live.clear();
}

/** Рисунок бирки: строки [текст, доля высоты, цвет] по центру, кегль ужимается под ширину. */
export function rows(list: [text: string, size: number, color?: string][], o: { bg?: string; edge?: string; hole?: boolean } = {}): Draw {
  return (x, w, h) => {
    if (o.bg) {
      x.fillStyle = o.bg;
      x.fillRect(0, 0, w, h);
    }
    if (o.edge) {
      x.strokeStyle = o.edge;
      x.lineWidth = Math.max(2, h * 0.04);
      x.strokeRect(x.lineWidth, x.lineWidth, w - x.lineWidth * 2, h - x.lineWidth * 2);
    }
    if (o.hole) {
      x.fillStyle = '#4a4438';
      x.beginPath();
      x.arc(h * 0.14, h / 2, h * 0.07, 0, 7);
      x.fill();
    }
    x.textAlign = 'center';
    x.textBaseline = 'alphabetic';
    const gap = (1 - list.reduce((s, r) => s + r[1], 0)) / (list.length + 1),
      room = w * (o.hole ? 0.78 : 0.88),
      cx = o.hole ? w * 0.56 : w / 2;
    let y = gap;
    for (const [t, k, c] of list) {
      let px = h * k * 1.25;
      x.font = `800 ${px}px ${FONT}`;
      const tw = x.measureText(t).width;
      if (tw > room) x.font = `800 ${(px *= room / tw)}px ${FONT}`;
      x.fillStyle = c ?? INK.dark;
      x.fillText(t, cx, h * (y + k / 2) + px * 0.33);
      y += k + gap;
    }
  };
}

const busy = new WeakSet<THREE.Object3D>();
/** Одно движение предмета: повторное касание во время движения ничего не портит, в конце всё на месте. */
export function once(o: THREE.Object3D, sec: number, f: (k: number, o: THREE.Object3D) => void, e = ease.lin) {
  if (busy.has(o)) return Promise.resolve();
  busy.add(o);
  return tween(sec, k => f(k, o), e).then(() => {
    f(0, o);
    busy.delete(o);
  });
}
/** Затухающее качание: размах, число качаний. */
export const sway = (k: number, a: number, n: number) => Math.sin(k * Math.PI * 2 * n) * a * (1 - k) * (1 - k);
/** Прыжок-отскок. */
export const hop = (k: number, h: number) =>
  k < 0.6 ? Math.sin((k / 0.6) * Math.PI) * h : Math.sin(((k - 0.6) / 0.4) * Math.PI) * h * 0.22;
