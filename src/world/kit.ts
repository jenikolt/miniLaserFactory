// Набор примитивов для здания и декора. Сетки кладутся сразу в группу, ядро потом склеит их по материалу (src/core/bake.ts).
//   const k = new Kit(ctx, ctx.group('hall'));
//   k.box('ivory', [ш, в, г], [x, y, z], { r: 0.03 })     y — НИЗ коробки, x и z — середина; r — скругление кромок
//   k.cyl('steel', [rВерх, rНиз, h, сегм], [x, y, z])      y — низ; { axis: 'x' | 'z' } — лежит, точка p — начало, тянется в плюс
//   k.pipe('copper', [[…],[…],[…]], 0.03, { bend: 0.15 })  труба по ломаной с отводами; k.hose(…) — шланг, плавная кривая через точки
//   k.ring, k.ball, k.disc, k.plane, k.shape (выдавленный контур), k.many (инстансы), k.geo (своя геометрия), k.hit (зона касания)
//   k.sign(ш, в, рисунок | текст, p, rot, { glow, cut })   табличка: все рисунки лежат в общих атласах 1024×1024 → один вызов на область
//   const door = k.group([x, y, z], [rx, ry, rz], true)    узел; true — подвижный (dynamic), не склеивается. new Kit(ctx, door) — класть внутрь
// Развёртка в метрах (1 единица UV = 1 м) и привязана к координатам: стена из кусков не даёт шва. У дерева волокно (ось U) — вдоль длинной стороны.
// Поворот rot — вокруг середины детали. Тени: коробки и трубы отбрасывают, таблички нет; { cast: false } — для мелочи, стены и пола.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { tapBox } from '../core/taps';
import type { Ctx, MatName, V3 } from '../core/types';

export const FONT = '"Sofia Sans Condensed", "Arial Narrow", sans-serif';
/** Палитра цеха для рисунков на холсте (у материалов те же цвета под теми же именами). */
export const INK = {
  ivory: '#ece5d3',
  paper: '#f5f1e6',
  vermil: '#d2452c',
  deep: '#2c4a40',
  green: '#5f8270',
  yellow: '#e9b92f',
  blue: '#3d6a8f',
  dark: '#2b2f30',
  brass: '#d9b25a',
  wood: '#4a2f1b',
} as const;

export interface PieceOpts {
  /** Скругление кромок, м. */
  r?: number;
  rot?: V3;
  cast?: boolean;
  recv?: boolean;
  /** Подвижная сетка: не склеивать. */
  dyn?: boolean;
  name?: string;
  /** Номер доски (дерево): своё место рисунка, чтобы сучки соседних досок не совпадали. */
  board?: number;
  /** Во сколько раз рисунок доски мельче обычного. */
  fine?: number;
}
export interface SignOpts {
  /** Светится (яркость идёт за питанием цеха). */
  glow?: boolean;
  /** Рисунок с прозрачным фоном (наклейка, разметка): края по порогу, склеивается как обычная сетка. */
  cut?: boolean;
  /** Точек на метр; по умолчанию подобрано так, чтобы сторона была 64…512. */
  ppm?: number;
}
export interface TextStyle {
  bg?: string;
  fg?: string;
  border?: string;
  weight?: 600 | 700 | 800;
  /** Доля высоты строки. */
  size?: number;
  align?: 'center' | 'left';
}
export type Draw = (x: CanvasRenderingContext2D, w: number, h: number) => void;
export type Mat = MatName | THREE.Material;

const WOOD = new Set(['wood', 'woodDark', 'plywood']);
const v = (p: V3) => new THREE.Vector3(p[0], p[1], p[2]);

/** Коробка с развёрткой в метрах. at — сдвиг развёртки, grain — длинная сторона вдоль U. */
export function boxGeo(w: number, h: number, d: number, r = 0, at: V3 = [0, 0, 0], grain = false) {
  const q = Math.min(r, w / 2.02, h / 2.02, d / 2.02),
    g = q > 0.0015 ? new RoundedBoxGeometry(w, h, d, q < 0.025 ? 1 : q < 0.08 ? 2 : 4, q) : new THREE.BoxGeometry(w, h, d).toNonIndexed(),
    pos = g.attributes.position,
    uv = new Float32Array(pos.count * 2),
    side = pos.count / 6,
    s = [w, h, d];
  for (let i = 0; i < pos.count; i++) {
    const p = [pos.getX(i) + at[0], pos.getY(i) + at[1], pos.getZ(i) + at[2]],
      f = Math.floor(i / side) >> 1;
    let a = f === 0 ? 2 : 0,
      b = f === 1 ? 2 : 1;
    if (grain && s[b] > s[a]) [a, b] = [b, a];
    uv[i * 2] = p[a];
    uv[i * 2 + 1] = p[b];
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}
/** Сдвинуть рисунок доски: у каждого номера своё место на карте, масштаб одинаков вдоль и поперёк волокна. */
export function boardUV(g: THREE.BufferGeometry, n: number, fine = 1) {
  const u = g.attributes.uv,
    a = (n * 0.6180339 + 0.17) % 1,
    b = (n * 0.7548777 + 0.41) % 1;
  for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * fine + a * 9, u.getY(i) * fine + b * 9);
}
/** Цилиндр или конус, низ в нуле; r — фаска торцов. */
export function cylGeo(rt: number, rb: number, h: number, seg = 24, r = 0): THREE.BufferGeometry {
  if (r > 0) {
    const q = Math.min(r, h / 2.1, Math.max(rt, rb) / 2),
      e = q * 0.15,
      pts: [number, number][] = [
        [0, 0],
        [rb - q - e, 0],
        [rb - q, 0],
        [rb, q],
        [rb, q + e],
        [rt, h - q - e],
        [rt, h - q],
        [rt - q, h],
        [rt - q - e, h],
        [0, h],
      ];
    const g = new THREE.LatheGeometry(
      pts.map(p => new THREE.Vector2(Math.max(0, p[0]), p[1])),
      seg,
    );
    return metreUV(g);
  }
  return metreUV(new THREE.CylinderGeometry(rt, rb, h, seg).translate(0, h / 2, 0));
}
/** Развёртка тела вращения в метрах: бок — дуга × высота, торец — вид сверху. */
function metreUV(g: THREE.BufferGeometry) {
  const p = g.attributes.position,
    n = g.attributes.normal,
    u = g.attributes.uv;
  g.computeBoundingBox();
  const R = g.boundingBox!.max.x;
  for (let i = 0; i < p.count; i++)
    Math.abs(n.getY(i)) > 0.8 ? u.setXY(i, p.getX(i), -p.getZ(i)) : u.setXY(i, u.getX(i) * Math.PI * 2 * R, p.getY(i));
  return g;
}
/** Ломаная с круглыми отводами радиуса bend. */
export function bendPath(pts: V3[], bend: number, step = 7) {
  const out: THREE.Vector3[] = [v(pts[0])];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = v(pts[i]),
      a = v(pts[i - 1]).sub(p),
      b = v(pts[i + 1]).sub(p),
      la = a.length(),
      lb = b.length();
    a.normalize();
    b.normalize();
    const half = a.angleTo(b) / 2,
      t = Math.min(bend / Math.tan(half), la * 0.49, lb * 0.49);
    if (!(half < 1.55) || t < 1e-4) {
      out.push(p);
      continue;
    }
    const rad = t * Math.tan(half),
      c = p.clone().addScaledVector(a.clone().add(b).normalize(), rad / Math.sin(half)),
      s = p.clone().addScaledVector(a, t).sub(c),
      e = p.clone().addScaledVector(b, t).sub(c),
      ax = new THREE.Vector3().crossVectors(s, e).normalize(),
      ang = s.angleTo(e),
      n = Math.max(2, Math.ceil((step * ang) / 1.57));
    for (let j = 0; j <= n; j++) out.push(c.clone().add(s.clone().applyAxisAngle(ax, (ang * j) / n)));
  }
  out.push(v(pts[pts.length - 1]));
  return out;
}
/** Труба круглого сечения вдоль точек, с торцами. */
export function sweepGeo(path: THREE.Vector3[], r: number, seg = 12, caps = true) {
  const n = path.length,
    P: number[] = [],
    N: number[] = [],
    U: number[] = [],
    I: number[] = [],
    t = new THREE.Vector3(),
    prev = new THREE.Vector3(),
    q = new THREE.Quaternion(),
    a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    d = new THREE.Vector3();
  let len = 0;
  for (let i = 0; i < n; i++) {
    t.subVectors(path[Math.min(n - 1, i + 1)], path[Math.max(0, i - 1)]).normalize();
    if (!i) {
      a.set(0, 1, 0);
      if (Math.abs(t.y) > 0.9) a.set(1, 0, 0);
      a.addScaledVector(t, -a.dot(t)).normalize();
    } else {
      len += path[i].distanceTo(path[i - 1]);
      a.applyQuaternion(q.setFromUnitVectors(prev, t)).addScaledVector(t, -a.dot(t)).normalize();
    }
    prev.copy(t);
    b.crossVectors(t, a);
    for (let j = 0; j <= seg; j++) {
      const w = (j / seg) * Math.PI * 2;
      d.copy(a).multiplyScalar(Math.cos(w)).addScaledVector(b, Math.sin(w));
      P.push(path[i].x + d.x * r, path[i].y + d.y * r, path[i].z + d.z * r);
      N.push(d.x, d.y, d.z);
      U.push(len, w * r);
      if (i && j) {
        const k = i * (seg + 1) + j;
        I.push(k - seg - 2, k - seg - 1, k, k - seg - 2, k, k - 1);
      }
    }
    if (caps && (!i || i === n - 1)) {
      const s = i ? 1 : -1,
        c = P.length / 3; // торец — отдельные вершины, их индексы сдвинут кольцо, поэтому кладём после сборки
      capsAt.push([i, s, t.clone(), a.clone(), b.clone(), c]);
    }
  }
  for (const [i, s, ct, ca, cb] of capsAt.splice(0)) {
    const c = P.length / 3,
      o = path[i];
    P.push(o.x, o.y, o.z);
    N.push(ct.x * s, ct.y * s, ct.z * s);
    U.push(0, 0);
    for (let j = 0; j <= seg; j++) {
      const w = (j / seg) * Math.PI * 2;
      d.copy(ca).multiplyScalar(Math.cos(w)).addScaledVector(cb, Math.sin(w));
      P.push(o.x + d.x * r, o.y + d.y * r, o.z + d.z * r);
      N.push(ct.x * s, ct.y * s, ct.z * s);
      U.push(Math.cos(w) * r, Math.sin(w) * r);
      if (j) s > 0 ? I.push(c, c + j, c + j + 1) : I.push(c, c + j + 1, c + j);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  return g;
}
const capsAt: [number, number, THREE.Vector3, THREE.Vector3, THREE.Vector3, number][] = [];

export function canvasTex(w: number, h: number, draw: Draw, o: { srgb?: boolean; repeat?: [number, number] } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...o.repeat);
  }
  return t;
}
/** Рисунок-надпись: строки через \n, кегль подбирается под размер. */
export function textDraw(text: string, s: TextStyle = {}): Draw {
  return (x, w, h) => {
    const rows = text.split('\n');
    if (s.bg) {
      x.fillStyle = s.bg;
      x.fillRect(0, 0, w, h);
    }
    const u = Math.min(w, h);
    if (s.border) {
      x.strokeStyle = s.border;
      x.lineWidth = u * 0.045;
      x.strokeRect(u * 0.06, u * 0.06, w - u * 0.12, h - u * 0.12);
    }
    let px = (h / rows.length) * (s.size ?? 0.72);
    const font = () => (x.font = `${s.weight ?? 800} ${px}px ${FONT}`);
    font();
    const wide = Math.max(...rows.map(r => x.measureText(r).width)),
      room = w - u * 0.3;
    if (wide > room) {
      px *= room / wide;
      font();
    }
    x.fillStyle = s.fg ?? INK.dark;
    x.textAlign = s.align ?? 'center';
    x.textBaseline = 'alphabetic';
    const line = Math.min(h / rows.length, px * 1.12);
    rows.forEach((r, i) => x.fillText(r, s.align === 'left' ? u * 0.15 : w / 2, h / 2 + (i - (rows.length - 1) / 2) * line + px * 0.35));
  };
}

/** Общие атласы табличек: полки 1024×1024, три вида материала. */
type Kind = 'plain' | 'glow' | 'cut';
interface Page {
  mat: THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;
  tex: THREE.CanvasTexture;
  x: CanvasRenderingContext2D;
  cx: number;
  cy: number;
  row: number;
}
const SIZE = 1024,
  PAD = 4;
const pages: Record<Kind, Page[]> = { plain: [], glow: [], cut: [] };
function newPage(kind: Kind): Page {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  const x = c.getContext('2d')!,
    tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mat =
    kind === 'glow'
      ? new THREE.MeshBasicMaterial({ map: tex })
      : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, metalness: 0, alphaTest: kind === 'cut' ? 0.42 : 0 });
  mat.name = 'sign:' + kind + pages[kind].length;
  mat.polygonOffset = true;
  mat.polygonOffsetFactor = mat.polygonOffsetUnits = -2;
  const p = { mat, tex, x, cx: 0, cy: 0, row: 0 };
  pages[kind].push(p);
  return p;
}
/** Место в атласе: материал и прямоугольник UV [u0, v0, u1, v1]. */
export function atlas(kind: Kind, w: number, h: number, draw: Draw): { mat: THREE.Material; uv: [number, number, number, number] } {
  w = Math.min(SIZE - PAD * 2, Math.round(w));
  h = Math.min(SIZE - PAD * 2, Math.round(h));
  let pg: Page | undefined;
  for (const p of pages[kind]) {
    if (p.cx + w + PAD * 2 > SIZE && p.cy + p.row + h + PAD * 2 <= SIZE) {
      p.cy += p.row;
      p.cx = p.row = 0;
    }
    if (p.cx + w + PAD * 2 <= SIZE && p.cy + h + PAD * 2 <= SIZE) {
      pg = p;
      break;
    }
  }
  pg ??= newPage(kind);
  const x0 = pg.cx + PAD,
    y0 = pg.cy + PAD,
    c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!, w, h);
  // поля вокруг рисунка повторяют его край: уменьшенные копии текстуры не тянут чужой цвет
  if (kind !== 'cut') pg.x.drawImage(c, x0 - PAD, y0 - PAD, w + PAD * 2, h + PAD * 2);
  pg.x.drawImage(c, x0, y0);
  pg.cx += w + PAD * 2;
  pg.row = Math.max(pg.row, h + PAD * 2);
  pg.tex.needsUpdate = true;
  return { mat: pg.mat, uv: [x0 / SIZE, 1 - (y0 + h) / SIZE, (x0 + w) / SIZE, 1 - y0 / SIZE] };
}
/** Светящиеся таблички гаснут без питания. Зовёт src/world каждый кадр. */
export function glowSigns(power: number) {
  for (const p of pages.glow) p.mat.color.setScalar(0.22 + 0.83 * power);
}

export class Kit {
  constructor(
    public ctx: Ctx,
    public root: THREE.Object3D,
  ) {}
  mat(m: Mat) {
    return typeof m === 'string' ? this.ctx.mats.get(m) : m;
  }
  /** Готовая геометрия в точке p. */
  geo(m: Mat, g: THREE.BufferGeometry, p: V3 = [0, 0, 0], o: PieceOpts = {}) {
    const q = new THREE.Mesh(g, this.mat(m));
    q.position.set(...p);
    if (o.rot) q.rotation.set(...o.rot);
    q.castShadow = o.cast ?? true;
    q.receiveShadow = o.recv ?? true;
    if (o.dyn) q.userData.dynamic = true;
    if (o.name) q.name = o.name;
    this.root.add(q);
    return q;
  }
  box(m: Mat, [w, h, d]: V3, [x, y, z]: V3, o: PieceOpts = {}) {
    const grain = typeof m === 'string' && WOOD.has(m),
      c: V3 = [x, y + h / 2, z],
      g = boxGeo(w, h, d, o.r ?? 0, c, grain);
    if (o.board !== undefined) boardUV(g, o.board, o.fine);
    return this.geo(m, g, c, o);
  }
  cyl(m: Mat, [rt, rb, h, seg]: [number, number, number, number?], p: V3, o: PieceOpts & { axis?: 'x' | 'y' | 'z' } = {}) {
    const g = cylGeo(rt, rb, h, seg ?? Math.max(10, Math.min(40, Math.round(14 + Math.max(rt, rb) * 40))), o.r);
    if (o.axis === 'x') g.rotateZ(-Math.PI / 2);
    else if (o.axis === 'z') g.rotateX(Math.PI / 2);
    if (!o.rot) return this.geo(m, g, p, o);
    const half: V3 = o.axis === 'x' ? [h / 2, 0, 0] : o.axis === 'z' ? [0, 0, h / 2] : [0, h / 2, 0];
    return this.geo(m, g.translate(-half[0], -half[1], -half[2]), [p[0] + half[0], p[1] + half[1], p[2] + half[2]], o);
  }
  ball(m: Mat, r: number, p: V3, seg = 18, o: PieceOpts & { squash?: V3 } = {}) {
    const g = new THREE.SphereGeometry(r, seg, Math.max(6, (seg * 0.6) | 0));
    if (o.squash) g.scale(...o.squash);
    return this.geo(m, g, p, o);
  }
  /** Кольцо (тор) в плоскости XY; R — радиус оси, r — толщина прутка. */
  ring(m: Mat, R: number, r: number, p: V3, o: PieceOpts & { arc?: number; seg?: number } = {}) {
    return this.geo(m, new THREE.TorusGeometry(R, r, 8, o.seg ?? 28, o.arc ?? Math.PI * 2), p, o);
  }
  /** Круг лицом к +Z. */
  disc(m: Mat, r: number, p: V3, o: PieceOpts & { seg?: number } = {}) {
    return this.geo(m, new THREE.CircleGeometry(r, o.seg ?? 28), p, { cast: false, ...o });
  }
  /** Плоскость лицом к +Z, развёртка в метрах. */
  plane(m: Mat, w: number, h: number, p: V3, o: PieceOpts = {}) {
    const g = new THREE.PlaneGeometry(w, h),
      u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w + p[0], u.getY(i) * h + p[1]);
    return this.geo(m, g, p, { cast: false, ...o });
  }
  /** Контур [x, y][] в плоскости XY, выдавлен на depth в +Z; r — фаска. */
  shape(m: Mat, pts: [number, number][], depth: number, p: V3, o: PieceOpts & { holes?: [number, number][][] } = {}) {
    const s = new THREE.Shape(pts.map(q => new THREE.Vector2(...q)));
    for (const h of o.holes ?? []) s.holes.push(new THREE.Path(h.map(q => new THREE.Vector2(...q))));
    const r = o.r ?? 0;
    return this.geo(
      m,
      new THREE.ExtrudeGeometry(s, {
        depth: depth - r * 2,
        bevelEnabled: r > 0,
        bevelSize: r,
        bevelThickness: r,
        bevelOffset: -r,
        bevelSegments: 2,
        curveSegments: 12,
      }).translate(0, 0, r),
      p,
      o,
    );
  }
  /** Труба по ломаной с отводами; bend — радиус отвода по оси. */
  pipe(m: Mat, pts: V3[], r: number, o: PieceOpts & { bend?: number; seg?: number } = {}) {
    return this.geo(m, sweepGeo(bendPath(pts, o.bend ?? r * 3), r, o.seg ?? (r < 0.03 ? 8 : r < 0.1 ? 12 : 22)), [0, 0, 0], o);
  }
  /** Шланг или кабель: плавная кривая через точки. */
  hose(m: Mat, pts: V3[], r: number, o: PieceOpts & { n?: number; seg?: number; tension?: number } = {}) {
    const c = new THREE.CatmullRomCurve3(pts.map(v), false, 'catmullrom', o.tension ?? 0.35);
    return this.geo(m, sweepGeo(c.getSpacedPoints(o.n ?? pts.length * 7), r, o.seg ?? 8), [0, 0, 0], o);
  }
  /** Одинаковые детали: [точка, поворот?, масштаб?][] → InstancedMesh. Геометрия — boxGeo, cylGeo или своя. */
  many(m: Mat, g: THREE.BufferGeometry, list: { p: V3; rot?: V3; s?: V3 | number }[], o: PieceOpts = {}) {
    const q = new THREE.InstancedMesh(g, this.mat(m), list.length),
      d = new THREE.Object3D();
    list.forEach((e, i) => {
      d.position.set(...e.p);
      d.rotation.set(...(e.rot ?? ([0, 0, 0] as V3)));
      typeof e.s === 'object' ? d.scale.set(...e.s) : d.scale.setScalar(e.s ?? 1);
      d.updateMatrix();
      q.setMatrixAt(i, d.matrix);
    });
    q.computeBoundingSphere();
    q.castShadow = o.cast ?? true;
    q.receiveShadow = o.recv ?? true;
    this.root.add(q);
    return q;
  }
  /** Табличка w×h лицом к +Z; рисунок — функция холста или текст с оформлением. */
  sign(w: number, h: number, what: Draw | string | [string, TextStyle], p: V3, rot?: V3, o: SignOpts = {}) {
    const draw = typeof what === 'function' ? what : typeof what === 'string' ? textDraw(what, { bg: INK.paper }) : textDraw(...what),
      ppm = o.ppm ?? Math.min(512 / Math.max(w, h), Math.max(220, 64 / Math.min(w, h))),
      { mat, uv } = atlas(o.glow ? 'glow' : o.cut ? 'cut' : 'plain', w * ppm, h * ppm, draw),
      g = new THREE.PlaneGeometry(w, h),
      u = g.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) ? uv[2] : uv[0], u.getY(i) ? uv[3] : uv[1]);
    return this.geo(mat, g, p, { rot, cast: false, recv: !o.glow });
  }
  group(p: V3 = [0, 0, 0], rot: V3 = [0, 0, 0], dynamic = false) {
    const g = new THREE.Group();
    g.position.set(...p);
    g.rotation.set(...rot);
    if (dynamic) g.userData.dynamic = true;
    this.root.add(g);
    return g;
  }
  /** Модель Blender на место; ry — поворот вокруг вертикали. */
  model(name: string, p: V3, ry = 0, s = 1) {
    const g = this.ctx.assets.model(name);
    g.position.set(...p);
    g.rotation.y = ry;
    g.scale.setScalar(s);
    this.root.add(g);
    return g;
  }
  /** Невидимая зона касания, середина в p. */
  hit(size: V3, p: V3) {
    return tapBox(this.root, size, p);
  }
}
