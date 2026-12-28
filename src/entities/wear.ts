// Следы работы на подвижных вещах без новых вызовов отрисовки: цвет вершин общей сетки, тонкие накладки, сдвиг развёртки.
import * as THREE from 'three';
import { clamp, rng } from '../core/anim';
import type { Ctx, MatName } from '../core/types';
import { eachMesh } from './kit';
/** Вершина общей сетки: место в координатах модели, цвет и блеск можно менять. */
export interface Spot {
  p: THREE.Vector3;
  n: THREE.Vector3;
  c: THREE.Color;
  /** x — шероховатость, y — металл. */
  rm: THREE.Vector3;
  /** Узел модели; у неподвижной сетки пусто. */
  node: string;
}
/** Подкрасить вершины после fuse(): f меняет c и rm на месте. */
export function tone(root: THREE.Object3D, f: (s: Spot) => void) {
  const s: Spot = { p: new THREE.Vector3(), n: new THREE.Vector3(), c: new THREE.Color(), rm: new THREE.Vector3(), node: '' };
  for (const o of root.children) {
    const m = o as THREE.SkinnedMesh,
      a = m.isMesh ? m.geometry.attributes : null;
    if (!a?.aRM) continue;
    for (let i = 0; i < a.position.count; i++) {
      s.p.fromBufferAttribute(a.position, i);
      s.n.fromBufferAttribute(a.normal, i);
      s.c.fromBufferAttribute(a.color as THREE.BufferAttribute, i);
      s.rm.fromBufferAttribute(a.aRM, i);
      s.node = m.isSkinnedMesh ? (m.skeleton.bones[a.skinIndex.getX(i)].parent?.name ?? '') : '';
      f(s);
      a.color.setXYZ(i, s.c.r, s.c.g, s.c.b);
      a.aRM.setXYZ(i, s.rm.x, s.rm.y, s.rm.z);
    }
  }
}
/** Доски одной модели берут разные куски рисунка дерева: у соседних не совпадают сучки. */
export function boards(root: THREE.Object3D, name: MatName, seed: number) {
  const r = rng(seed);
  eachMesh(root, m => {
    if ((m.material as THREE.Material).name !== name || !m.geometry.attributes.uv) return;
    const g = (m.geometry = m.geometry.clone()),
      p = g.attributes.position,
      uv = g.attributes.uv,
      up = Array.from({ length: p.count }, (_, i) => i),
      top = (i: number): number => {
        while (up[i] !== i) i = up[i] = up[up[i]];
        return i;
      },
      at = new Map<string, number>(),
      ix = g.index;
    // доска — связный кусок сетки: вершины в одной точке и вершины одного треугольника
    for (let i = 0; i < p.count; i++) {
      const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2e3)).join();
      const j = at.get(k);
      if (j === undefined) at.set(k, i);
      else up[top(i)] = top(j);
    }
    for (let i = 0, n = ix ? ix.count : p.count; i < n; i += 3) {
      const q = [0, 1, 2].map(k => top(ix ? ix.getX(i + k) : i + k));
      up[q[1]] = q[0];
      up[top(q[2])] = top(q[0]);
    }
    const move = new Map<number, [number, number]>();
    for (let i = 0; i < p.count; i++) {
      const k = top(i);
      let d = move.get(k);
      if (!d) move.set(k, (d = [r() * 0.9, r() * 0.9]));
      uv.setXY(i, uv.getX(i) + d[0], uv.getY(i) + d[1]);
    }
  });
}
/** Светоотражающая полоса поверх ткани: кусок поверхности узла между высотами y0 и y1, поднятый на миллиметр. */
export function stripe(ctx: Ctx, holder: THREE.Object3D, from: MatName, y0: number, y1: number, mat: MatName) {
  const out: number[] = [],
    nor: number[] = [],
    V = [0, 1, 2].map(() => new THREE.Vector3()),
    N = [0, 1, 2].map(() => new THREE.Vector3());
  type C = [THREE.Vector3, THREE.Vector3];
  const cut = (poly: C[], y: number, side: number) => {
    const r: C[] = [];
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length],
        da = (a[0].y - y) * side,
        db = (b[0].y - y) * side;
      if (da >= 0) r.push(a);
      if (da * db < 0) {
        const k = da / (da - db);
        r.push([a[0].clone().lerp(b[0], k), a[1].clone().lerp(b[1], k)]);
      }
    });
    return r;
  };
  for (const o of holder.children) {
    const m = o as THREE.Mesh;
    if (!m.isMesh || (m.material as THREE.Material).name !== from) continue;
    const { position: p, normal: n } = m.geometry.attributes,
      ix = m.geometry.index,
      cnt = ix ? ix.count : p.count;
    m.updateMatrix();
    for (let i = 0; i < cnt; i += 3) {
      for (let k = 0; k < 3; k++) {
        const v = ix ? ix.getX(i + k) : i + k;
        V[k].fromBufferAttribute(p, v).applyMatrix4(m.matrix);
        N[k].fromBufferAttribute(n, v);
      }
      if (Math.max(V[0].y, V[1].y, V[2].y) <= y0 || Math.min(V[0].y, V[1].y, V[2].y) >= y1) continue;
      // воротник, карманы и торцы смотрят вверх или вниз: на них полосы нет
      if (Math.abs(N[0].y + N[1].y + N[2].y) > 2) continue;
      const q = cut(
        cut(
          V.map((v, k): C => [v.clone(), N[k].clone()]),
          y0,
          1,
        ),
        y1,
        -1,
      );
      for (let k = 2; k < q.length; k++)
        for (const [v, w] of [q[0], q[k - 1], q[k]]) {
          out.push(v.x + w.x * 0.0016, v.y, v.z + w.z * 0.0016);
          nor.push(w.x, w.y, w.z);
        }
    }
  }
  if (!out.length) return;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  holder.add(new THREE.Mesh(g, ctx.mats.get(mat)));
}
/** Царапины и вмятины на бортах контейнера лома: накладки в полтора миллиметра. Наружные грани наклонены чуть наружу. */
export function battered(ctx: Ctx, bin: THREE.Object3D) {
  bin.updateMatrixWorld(true);
  const r = rng(63),
    // короб без рёбер и надписей: только краска
    ray = new THREE.Raycaster(),
    paint: THREE.Mesh[] = [];
  eachMesh(bin, m => (m.material as THREE.Material).name === 'vermil' && paint.push(m));
  // лыжи под днищем доходят ровно до его плоскости: чуть ниже, чтобы не мерцали
  eachMesh(bin, m => (m.material as THREE.Material).name === 'dark' && (m.position.y -= 0.004));
  if (!paint.length) return;
  const o = new THREE.Vector3(),
    d = new THREE.Vector3(),
    hit = (side: number, u: number, y: number) => {
      // side 0 — к зрителю, 1 — правый торец, 2 — сверху на кромку
      if (side === 2) (o.set(u, 2, y), d.set(0, -1, 0));
      else if (side) (o.set(2.5, y, u), d.set(-1, 0, 0));
      else (o.set(u, y, 1.5), d.set(0, 0, -1));
      ray.set(o.applyMatrix4(bin.matrixWorld), d);
      const h = ray.intersectObjects(paint, false)[0];
      return h ? { p: bin.worldToLocal(h.point.clone()), n: h.face!.normal.clone() } : null;
    },
    bins = { plasticWhite: [] as number[], iron: [] as number[], vermil: [] as number[] },
    nors = { plasticWhite: [] as number[], iron: [] as number[], vermil: [] as number[] },
    tri = (k: keyof typeof bins, v: THREE.Vector3[], n: THREE.Vector3[]) =>
      v.forEach((p, i) => {
        bins[k].push(p.x, p.y, p.z);
        nors[k].push(n[i].x, n[i].y, n[i].z);
      });
  const scratch = (side: number, u: number, y: number, L: number, a: number, w: number) => {
    const A = hit(side, u, y),
      B = hit(side, u + Math.cos(a) * L, y + Math.sin(a) * L);
    // через ребро и за край борта царапина не идёт
    if (!A || !B || A.n.dot(B.n) < 0.98 || Math.abs(A.p.clone().sub(B.p).dot(A.n)) > 0.004) return;
    const t = B.p.clone().sub(A.p),
      q = new THREE.Vector3().crossVectors(A.n, t).normalize(),
      n = [A.n, A.n, A.n],
      // линза: концы сходятся
      lens = (k: keyof typeof bins, ww: number, up: number, e: number) => {
        const f = (s: number, c: number) =>
            A.p
              .clone()
              .addScaledVector(t, s)
              .addScaledVector(q, c * ww)
              .addScaledVector(A.n, up),
          P = [f(-e, 0), f(0.45, -1), f(1 + e, 0), f(0.4, 1)];
        tri(k, [P[0], P[1], P[2]], n);
        tri(k, [P[0], P[2], P[3]], n);
      };
    lens('plasticWhite', w, 0.0032, 0);
    // под частью царапин уже пошла ржавчина
    if (r() < 0.25) lens('iron', w * 1.7, 0.0022, 0.05);
  };
  for (let i = 0; i < 70; i++) {
    const side = i % 4 === 3 ? 1 : 0,
      u = (r() - 0.5) * (side ? 1.2 : 2.8),
      y = 0.15 + r() * 0.34,
      L = 0.06 + r() * 0.15;
    // надпись и знак не царапаем; чаще сверху вниз: обрезки цепляют борт, когда сыплются
    if (side || (Math.abs(u) > 0.5 && Math.abs(u + 0.86) > 0.14))
      scratch(side, u, y, L, r() < 0.7 ? 1.2 + r() * 0.7 : r() * 0.5, 0.0016 + r() * 0.0022);
  }
  // кромка борта: сюда ложатся листы и цепи
  for (let i = 0; i < 26; i++)
    scratch(
      2,
      (r() - 0.5) * 2.7,
      i % 3 ? 0.712 + r() * 0.03 : -0.712 - r() * 0.03,
      0.05 + r() * 0.2,
      0.06 * (r() - 0.5),
      0.003 + r() * 0.005,
    );
  // вмятины: плоский круг с нормалями чаши — свет ложится как на вдавленный лист
  const dents: [number, number, number][] = [];
  for (let i = 0; i < 60 && dents.length < 6; i++) {
    const side = i % 3 === 2 ? 1 : 0,
      u = (r() - 0.5) * (side ? 1.0 : 2.7),
      y = 0.22 + r() * 0.2,
      R = 0.06 + r() * 0.045,
      h = hit(side, u, y);
    if (!h || (!side && (Math.abs(u) < 0.6 || Math.abs(u + 0.86) < 0.2))) continue;
    // только на ровном месте между рёбрами
    const flat = [
      [1.3, 0],
      [-1.3, 0],
      [0, 0.95],
      [0, -0.95],
    ].every(([a, b]) => {
      const q = hit(side, u + a * R, y + b * R);
      return q && Math.abs(q.p.sub(h.p).dot(h.n)) < 0.003;
    });
    if (!flat || dents.some(([s, v]) => s === side && Math.abs(v - u) < 0.34)) continue;
    dents.push([side, u, y]);
    const tx = new THREE.Vector3(0, 1, 0).cross(h.n).normalize(),
      ty = new THREE.Vector3().crossVectors(h.n, tx),
      ring = (j: number, k: number) => {
        const a = (j / 9) * Math.PI * 2,
          e = tx
            .clone()
            .multiplyScalar(Math.cos(a) * 1.25)
            .addScaledVector(ty, Math.sin(a) * 0.85);
        return {
          p: h.p
            .clone()
            .addScaledVector(e, R * k)
            .addScaledVector(h.n, 0.0014),
          n: h.n
            .clone()
            .addScaledVector(e, k > 0.9 ? 0 : -0.75)
            .normalize(),
        };
      },
      mid = { p: h.p.clone().addScaledVector(h.n, 0.0014), n: h.n.clone() };
    for (let j = 0; j < 9; j++) {
      const a = ring(j, 0.6),
        b = ring(j + 1, 0.6),
        c = ring(j, 1),
        e = ring(j + 1, 1);
      tri('vermil', [mid.p, a.p, b.p], [mid.n, a.n, b.n]);
      tri('vermil', [a.p, c.p, e.p], [a.n, c.n, e.n]);
      tri('vermil', [a.p, e.p, b.p], [a.n, e.n, b.n]);
    }
  }
  for (const k of ['plasticWhite', 'iron', 'vermil'] as const) {
    if (!bins[k].length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(bins[k], 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nors[k], 3));
    const m = new THREE.Mesh(g, ctx.mats.get(k));
    m.receiveShadow = true;
    bin.add(m);
  }
}
const mixTo = (s: Spot, c: THREE.Color, k: number) => s.c.lerp(c, clamp(k, 0, 1)),
  SHINE = new THREE.Color(0xb9bdbe),
  RUST = new THREE.Color(0x6a4a36),
  SOOT = new THREE.Color(0x14100f),
  BLUE = new THREE.Color(0x3a4763),
  WORN = new THREE.Color(0x8b8a86);
/** Световозвращающая лента: белое на одежде становится серебристым и ловит свет ламп. */
export function reflective(s: Spot) {
  if (s.node === 'head' || s.rm.y > 0.5 || Math.min(s.c.r, s.c.g, s.c.b) < 0.6) return;
  s.c.setRGB(0.72, 0.76, 0.78);
  s.rm.set(0.34, 0.25, 0.1);
}
/** Вилы: к концам краска и окалина стёрты до блеска, у спинки ржавчина. */
export function forkWear(s: Spot) {
  if (s.node !== 'fork' || s.rm.y < 0.6 || s.p.z < 0.5) return;
  const k = clamp((s.p.z - 0.55) / 0.4, 0, 1);
  mixTo(s, RUST, 0.35 * (1 - k));
  mixTo(s, SHINE, k * (s.n.y > -0.5 ? 0.95 : 0.4));
  s.rm.x += (0.3 - s.rm.x) * k;
  s.rm.y += (0.95 - s.rm.y) * k;
}
/** Контуры прежних заказов на гребёнке: x, z, полуразмеры, 1 — круг. */
const PAST = [
  [-0.86, -0.3, 0.25, 0.25, 1],
  [-0.86, 0.32, 0.25, 0.25, 1],
  [-0.2, -0.02, 0.3, 0.44, 0],
  [0.46, -0.34, 0.2, 0.2, 1],
  [0.52, 0.28, 0.27, 0.2, 0],
  [1.02, 0, 0.17, 0.5, 0],
];
const spot = (x: number, z: number) => {
  let d = 9;
  for (const [cx, cz, a, b, o] of PAST) {
    const u = Math.abs(x - cx),
      v = Math.abs(z - cz);
    d = Math.min(d, o ? Math.abs(Math.hypot(u, v) - a) : Math.abs(Math.max(u - a, v - b)));
  }
  return d;
};
/** Гребёнка стола: чистые края, нагар и цвета побежалости там, где прошли прежние резы, капли шлака. */
export function slatWear(s: Spot) {
  // зубья — тёмное железо выше ламелей
  if (s.p.y < 0.07 || s.rm.y < 0.6 || s.rm.y > 0.9 || Math.abs(s.p.z) > 0.7) return;
  const d = spot(s.p.x, s.p.z),
    up = clamp((s.p.y - 0.074) / 0.04, 0, 1),
    burn = Math.exp(-((d / 0.045) ** 2)),
    near = Math.exp(-((d / 0.1) ** 2)),
    grain = 0.5 + 0.5 * Math.sin(s.p.x * 91 + s.p.z * 57);
  mixTo(s, WORN, 0.55 * (1 - near) * up);
  mixTo(s, BLUE, 0.6 * (near - burn) * up);
  mixTo(s, grain > 0.72 ? RUST : SOOT, burn * (0.45 + 0.5 * up));
  s.rm.x += (0.9 - s.rm.x) * burn;
  s.rm.y *= 1 - burn * 0.7;
}
