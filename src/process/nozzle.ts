// Медные сопла в продольном разрезе: одинарное и двойное, четыре отверстия. Кончик в начале координат, видна задняя половина (z < 0).
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import type { HeadState } from '../game/schema';

export type P2 = [number, number];
/** Половина тела вращения и два среза в плоскости z = 0. */
export function half(prof: P2[], seg = 28) {
  const lathe = new THREE.LatheGeometry(
      [...prof, prof[0]].map(p => new THREE.Vector2(...p)),
      seg,
      Math.PI / 2,
      Math.PI,
    ),
    shape = new THREE.Shape(prof.map(p => new THREE.Vector2(...p))),
    right = new THREE.ShapeGeometry(shape),
    left = right.clone().scale(-1, 1, 1);
  const flat = lathe.toNonIndexed();
  flat.computeVertexNormals();
  return { body: flat, right, left };
}
/** Отверстие d мм → радиус в макете. */
export const bore = (d: number) => 0.03 + d * 0.026;
/** Сдвиг луча от оси сопла в долях отверстия: луч касается стенки тогда же, когда это считает модель реза. */
export function shift(h: HeadState, hole = bore(h.d)): [number, number] {
  const k = hole / (h.d / 2),
    lim = Math.min(1, (hole * 1.15) / (Math.hypot(...h.off) * k || 1));
  return [h.off[0] * k * lim, h.off[1] * k * lim];
}
function profiles(d: number, kind: HeadState['kind']): P2[][] {
  const r = bore(d);
  if (kind === 'single')
    return [
      [
        [r, 0],
        [0.115 + r * 0.4, 0],
        [0.3, 0.27],
        [0.3, 0.3],
        [0.36, 0.3],
        [0.36, 0.42],
        [0.3, 0.42],
        [0.3, 0.6],
        [0.235, 0.6],
        [0.2, 0.44],
        [r + 0.012, 0.12],
        [r, 0.08],
      ],
    ];
  return [
    [
      [r + 0.045, 0],
      [0.13 + r * 0.4, 0],
      [0.32, 0.25],
      [0.32, 0.3],
      [0.37, 0.3],
      [0.37, 0.42],
      [0.31, 0.42],
      [0.31, 0.6],
      [0.275, 0.6],
      [0.265, 0.32],
      [r + 0.05, 0.07],
    ],
    [
      [r * 0.82, 0.075],
      [r + 0.022, 0.075],
      [0.215, 0.33],
      [0.225, 0.6],
      [0.175, 0.6],
      [0.16, 0.4],
      [r * 0.82 + 0.008, 0.16],
    ],
  ];
}
export function nozzleSet(ctx: Ctx) {
  const root = new THREE.Group(),
    made = new Map<string, THREE.Group>(),
    cut = (ctx.mats.get('vermil') as THREE.MeshStandardMaterial).clone();
  cut.name = 'vermil';
  root.userData.dynamic = true;
  let now = '';
  const make = (h: HeadState) => {
    const g = new THREE.Group();
    for (const [i, p] of profiles(h.d, h.kind).entries()) {
      const { body, left, right } = half(p),
        m = i ? 'brass' : 'copper';
      const b = new THREE.Mesh(body, ctx.mats.get(m));
      b.castShadow = true;
      g.add(b, new THREE.Mesh(right, cut), new THREE.Mesh(left, cut));
    }
    cut.side = THREE.DoubleSide;
    return g;
  };
  return {
    root,
    /** Поставить сопло; true — вид сменился. */
    show(h: HeadState) {
      const key = h.kind + h.d;
      if (key === now) return false;
      now = key;
      let g = made.get(key);
      if (!g) {
        made.set(key, (g = make(h)));
        root.add(g);
      }
      for (const q of made.values()) q.visible = q === g;
      return true;
    },
  };
}
