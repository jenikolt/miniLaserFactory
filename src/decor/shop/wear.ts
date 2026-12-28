// Следы работы: разбор моделей на доски и коробки, наклейки по поверхности, сколы и потёртости там, где вещи трогают руками.
import * as THREE from 'three';
import type { MatName, V3 } from '../../core/types';
import { rng } from '../../core/anim';
import { INK, rows, type Bits, type Draw } from './bits';

/** Связный кусок модели (доска, коробка, полоска скотча) в координатах модели, без индексов. */
interface Part {
  mat: MatName;
  pos: number[];
  nor: number[];
  uv: number[];
  box: THREE.Box3;
}
const p3 = new THREE.Vector3(),
  n3 = new THREE.Vector3(),
  nm = new THREE.Matrix3();
/** Вынуть из модели сетки названных материалов и разделить их на связные куски. */
function open(g: THREE.Object3D, mats: MatName[]) {
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert(),
    parts: Part[] = [],
    dead: THREE.Mesh[] = [];
  g.traverse(o => {
    const m = o as THREE.Mesh,
      name = m.isMesh ? ((m.material as THREE.Material).name as MatName) : null;
    if (!name || !mats.includes(name)) return;
    dead.push(m);
    const a = m.geometry.attributes,
      ix = m.geometry.index,
      n = ix ? ix.count : a.position.count,
      mx = inv.clone().multiply(m.matrixWorld),
      seen = new Map<string, number>(),
      root: number[] = [],
      vert: number[] = [];
    const find = (i: number) => {
      while (root[i] !== i) i = root[i] = root[root[i]];
      return i;
    };
    // вершины одного места — один узел, треугольник связывает три узла
    for (let i = 0; i < n; i++) {
      const v = ix ? ix.getX(i) : i,
        key = [a.position.getX(v), a.position.getY(v), a.position.getZ(v)].map(q => Math.round(q * 5e3)).join();
      let id = seen.get(key);
      if (id === undefined) seen.set(key, (id = root.push(root.length) - 1));
      vert.push(id);
      if (i % 3) root[find(id)] = find(vert[i - 1]);
    }
    const by = new Map<number, Part>();
    nm.getNormalMatrix(mx);
    for (let i = 0; i < n; i++) {
      const v = ix ? ix.getX(i) : i,
        r = find(vert[i]);
      let p = by.get(r);
      if (!p) by.set(r, (p = { mat: name, pos: [], nor: [], uv: [], box: new THREE.Box3() }));
      p3.fromBufferAttribute(a.position, v).applyMatrix4(mx);
      n3.fromBufferAttribute(a.normal, v).applyMatrix3(nm).normalize();
      p.box.expandByPoint(p3);
      p.pos.push(p3.x, p3.y, p3.z);
      p.nor.push(n3.x, n3.y, n3.z);
      p.uv.push(a.uv?.getX(v) ?? 0, a.uv?.getY(v) ?? 0);
    }
    parts.push(...by.values());
  });
  for (const m of dead) m.removeFromParent();
  return parts;
}
/** Вернуть куски в модель: по сетке на материал. */
function close(k: Bits, g: THREE.Object3D, parts: Part[]) {
  for (const mat of new Set(parts.map(p => p.mat))) {
    const list = parts.filter(p => p.mat === mat),
      q = new THREE.BufferGeometry(),
      put = (n: string, size: number, of: 'pos' | 'nor' | 'uv') =>
        q.setAttribute(
          n,
          new THREE.Float32BufferAttribute(
            list.flatMap(p => p[of]),
            size,
          ),
        );
    put('position', 3, 'pos');
    put('normal', 3, 'nor');
    put('uv', 2, 'uv');
    const m = new THREE.Mesh(q, k.mat(mat));
    m.castShadow = m.receiveShadow = true;
    g.add(m);
  }
}
/** Поддон из сухих светлых досок: у каждой свой участок рисунка, изредка встречается свежая замена. */
export function timber<T extends THREE.Object3D>(k: Bits, g: T): T {
  const parts = open(g, ['wood', 'woodDark']);
  for (const p of parts) {
    const du = k.rnd(),
      dv = k.rnd();
    for (let i = 0; i < p.uv.length; i += 2) {
      p.uv[i] += du;
      p.uv[i + 1] += dv;
    }
    if (p.mat === 'wood' && k.rnd() > 0.12) p.mat = 'plywood';
  }
  close(k, g, parts);
  return g;
}
/** Картонные коробки: блестящий скотч вместо бумажного, просевшие углы, складки ленты. */
export function cartons<T extends THREE.Object3D>(k: Bits, g: T, sag = true): T {
  const parts = open(g, ['cardboard', 'paper']),
    size = (p: Part) => p.box.getSize(new THREE.Vector3()),
    boxes = parts
      .filter(p => p.mat === 'cardboard' && size(p).y > 0.15)
      .map(p => ({ p, grown: p.box.clone().expandByScalar(0.008), low: [0, 0, 0, 0].map(() => (sag ? 0.002 + k.rnd() ** 2 * 0.02 : 0)) }));
  const lower = (p: Part, b: (typeof boxes)[number], lift: number) => {
    const { min, max } = b.p.box,
      topY = max.y;
    for (let i = 0; i < p.pos.length; i += 3) {
      if (p.pos[i + 1] < topY - 0.012) continue;
      const x = Math.min(1, Math.max(0, (p.pos[i] - min.x) / (max.x - min.x))),
        z = Math.min(1, Math.max(0, (p.pos[i + 2] - min.z) / (max.z - min.z))),
        [a, c, d, e] = b.low;
      p.pos[i + 1] -= Math.max(0, (a * (1 - x) + c * x) * (1 - z) + (d * (1 - x) + e * x) * z - lift);
    }
  };
  const folds: Part[] = [];
  for (const p of parts) {
    const s = size(p);
    if (p.mat !== 'paper' || (s.x > 0.05 && s.y > 0.03) || (s.y > 0.004 && s.x > 0.03) || s.z > 0.12) continue;
    p.mat = 'ivory';
    const c = p.box.getCenter(new THREE.Vector3()),
      b = boxes.find(q => q.grown.containsPoint(c));
    if (b) lower(p, b, 0.004);
    // складка поперёк ленты: два ската ловят свет иначе, чем сама лента
    if (s.y < 0.004 && b && k.rnd() < 0.6) {
      const x = c.x + (k.rnd() - 0.5) * s.x * 0.6,
        y = Math.max(...p.pos.filter((_, i) => i % 3 === 1)) + 0.0005,
        w = 0.008,
        h = 0.005,
        t = s.z / 2,
        skew = (k.rnd() - 0.5) * 0.03,
        q = (sx: number, sz: number, up: number) => [x + sx * w + sz * skew, y + up, c.z + sz * t];
      const pos = [q(-1, 1, 0), q(0, 1, h), q(0, -1, h), q(-1, 1, 0), q(0, -1, h), q(-1, -1, 0)],
        far = [q(0, 1, h), q(1, 1, 0), q(1, -1, 0), q(0, 1, h), q(1, -1, 0), q(0, -1, h)];
      folds.push({
        mat: 'ivory',
        pos: [...pos, ...far].flat(),
        nor: [...pos.map(() => [-0.53, 0.85, 0]), ...far.map(() => [0.53, 0.85, 0])].flat(),
        uv: Array(24).fill(0),
        box: new THREE.Box3(),
      });
    }
  }
  for (const b of boxes) lower(b.p, b, 0);
  close(k, g, [...parts, ...folds]);
  return g;
}

const ray = new THREE.Raycaster(),
  basis = new THREE.Matrix4();
/** Наклейка на поверхность модели: луч с нужной стороны находит точку и наклон. a, b — x и y (сторона z), z и y (сторона x), x и z (сверху). */
export function stick(
  k: Bits,
  g: THREE.Object3D,
  side: 'x' | 'y' | 'z',
  [a, b]: [number, number],
  [w, h]: [number, number],
  draw: Draw,
  o: { key?: string; cut?: boolean; roll?: number; ppm?: number } = {},
) {
  g.updateWorldMatrix(true, true);
  const from = side === 'z' ? p3.set(a, b, 5) : side === 'x' ? p3.set(5, b, a) : p3.set(a, 5, b),
    dir = side === 'z' ? n3.set(0, 0, -1) : side === 'x' ? n3.set(-1, 0, 0) : n3.set(0, -1, 0);
  ray.set(from.applyMatrix4(g.matrixWorld), dir.transformDirection(g.matrixWorld));
  const hit = ray.intersectObject(g, true).find(q => q.face);
  if (!hit) return null;
  const inv = g.matrixWorld.clone().invert(),
    n = hit.face!.normal.clone().transformDirection(hit.object.matrixWorld).transformDirection(inv),
    p = hit.point.clone().applyMatrix4(inv).addScaledVector(n, 0.0025),
    up = new THREE.Vector3(0, side === 'y' ? 0 : 1, side === 'y' ? -1 : 0),
    x = up.clone().cross(n).normalize(),
    m = k.decal(w, h, draw, o);
  m.quaternion.setFromRotationMatrix(basis.makeBasis(x, n.clone().cross(x), n));
  m.rotateZ(o.roll ?? 0);
  m.position.copy(p);
  g.add(m);
  return m;
}

/** Наклейки на чужую неподвижную модель: на время примерки ставим её копию. */
export function onto(k: Bits, name: string, p: V3, f: (g: THREE.Object3D) => void) {
  if (!k.ctx.assets.has(name)) return;
  const g = k.put(name, p),
    own = [...g.children];
  f(g);
  for (const o of own) o.removeFromParent();
}
/** Сколы у замков и ручек; рисунок один на цвет грунта, поворот разный. */
export function worn(k: Bits, g: THREE.Object3D, paint: keyof typeof UNDER, list: [x: number, y: number][], size = 0.14) {
  list.forEach(([x, y], i) =>
    stick(k, g, 'z', [x, y], [size, size * 1.25], chips(paint.length * 7, UNDER[paint]), {
      key: 'скол:' + paint,
      cut: true,
      roll: (i * 1.9) % 3.1,
    }),
  );
}
const UNDER = { ivory: '#8b9087', vermil: '#e0b7a4', yellow: '#8a8370' };

/** Сколы краски: гуще у середины, грунт по краю, металл внутри. under — цвет грунта. */
const chips =
  (seed: number, under: string, n = 11): Draw =>
  (x, w, h) => {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const a = r() * 6.283,
        d = r() ** 1.5 * 0.4,
        cx = w * (0.5 + Math.cos(a) * d),
        cy = h * (0.5 + Math.sin(a) * d),
        q = Math.min(w, h) * (0.03 + r() * 0.075) * (1.25 - d * 1.6);
      for (const [c, s] of [
        [under, 1],
        ['#6f7475', 0.4],
      ] as [string, number][]) {
        x.fillStyle = c;
        x.beginPath();
        for (let j = 0; j < 7; j++) {
          const t = (j / 7) * 6.283,
            e = q * s * (0.6 + ((i * 7 + j * 5) % 6) * 0.14);
          x.lineTo(cx + Math.cos(t) * e * 1.3, cy + Math.sin(t) * e);
        }
        x.fill();
      }
    }
  };
/** Пояс потёртостей: короткие горизонтальные чёрточки. */
export const scuffs =
  (seed: number, color: string, n = 34): Draw =>
  (x, w, h) => {
    const r = rng(seed);
    x.fillStyle = color;
    for (let i = 0; i < n; i++) {
      const l = w * (0.015 + r() * 0.06),
        t = h * (0.012 + r() * 0.03);
      x.beginPath();
      x.ellipse(r() * w, h * (0.5 + (r() - 0.5) * (0.3 + r() * 0.6)), l, t, (r() - 0.5) * 0.15, 0, 7);
      x.fill();
    }
  };
/** Замятие картона у ребра: веер тёмных складок и светлый излом между ними. */
export const dent: Draw = (x, w, h) => {
  const line = (c: string, t: number, pts: [number, number][]) => {
    x.strokeStyle = c;
    x.lineWidth = h * t;
    x.beginPath();
    for (const [a, b] of pts) x.lineTo(a * w, b * h);
    x.stroke();
  };
  line('#9c7a50', 0.07, [
    [0.08, 0],
    [0.24, 0.42],
    [0.52, 0.6],
    [0.8, 0.36],
    [0.92, 0],
  ]);
  line('#dcc197', 0.06, [
    [0.12, 0],
    [0.27, 0.36],
    [0.52, 0.52],
    [0.76, 0.32],
    [0.88, 0],
  ]);
  line('#9c7a50', 0.06, [
    [0.5, 0.58],
    [0.42, 0.98],
  ]);
  line('#9c7a50', 0.05, [
    [0.3, 0.46],
    [0.1, 0.72],
  ]);
};
/** Трафарет на коробке: стрелки вверх и слово. */
export const stencil =
  (word: string): Draw =>
  (x, w, h) => {
    x.fillStyle = x.strokeStyle = '#4b3524';
    x.lineWidth = h * 0.06;
    for (const c of [0.36, 0.64]) {
      x.beginPath();
      x.moveTo(w * (c - 0.12), h * 0.3);
      x.lineTo(w * c, h * 0.04);
      x.lineTo(w * (c + 0.12), h * 0.3);
      x.fill();
      x.fillRect(w * (c - 0.04), h * 0.28, w * 0.08, h * 0.26);
    }
    x.fillRect(w * 0.14, h * 0.58, w * 0.72, h * 0.045);
    rows([[word, 0.62, '#4b3524']])((x.translate(0, h * 0.62), x), w, h * 0.38);
    x.setTransform(1, 0, 0, 1, 0, 0);
  };
/** Наклейка механика и заводская табличка. */
export const served = (month: string) =>
  rows(
    [
      ['ОБСЛУЖЕНО', 0.36, INK.paper],
      [month, 0.3, '#f0d48c'],
    ],
    { bg: INK.deep, edge: INK.paper },
  );
export const serial = (name: string, no: string) =>
  rows(
    [
      [name, 0.36],
      [no, 0.32, INK.vermil],
    ],
    { bg: '#b9bfbd', edge: '#6f7475' },
  );
