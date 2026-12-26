// Детали заказов: контуры в метрах сцены, середина около нуля, габарит до 0.5×0.55.
import type { Pt, Shape } from './schema';
import { circle, roundPoly } from './geo';
const TAU = Math.PI * 2;
function gear(): Shape {
  const T = 14,
    o: Pt[] = [];
  for (let i = 0; i < T; i++)
    for (const [k, r] of [
      [0, 0.165],
      [0.22, 0.165],
      [0.34, 0.205],
      [0.66, 0.205],
      [0.78, 0.165],
    ]) {
      const a = ((i + k) / T) * TAU;
      o.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
  const ring = Array.from({ length: 5 }, (_, i) =>
    circle(Math.cos((i / 5) * TAU + 0.3) * 0.1, Math.sin((i / 5) * TAU + 0.3) * 0.1, 0.028, 18),
  );
  return { outline: o, holes: [circle(0, 0, 0.04, 24), ...ring] };
}
function snowflake(): Shape {
  const side = [
      [0.045, 0.012],
      [0.078, 0.012],
      [0.114, 0.054],
      [0.131, 0.042],
      [0.104, 0.012],
      [0.146, 0.012],
      [0.172, 0.042],
      [0.188, 0.031],
      [0.17, 0.012],
      [0.21, 0.012],
    ],
    o: Pt[] = [];
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * TAU + Math.PI / 6,
      c = Math.cos(a),
      s = Math.sin(a),
      put = (r: number, q: number) => o.push([r * c - q * s, r * s + q * c]);
    for (const [r, q] of side) put(r, -q);
    put(0.226, 0);
    for (let i = side.length - 1; i >= 0; i--) put(side[i][0], side[i][1]);
  }
  return { outline: o, holes: [circle(0, 0, 0.022, 6)] };
}
function bracket(): Shape {
  return {
    outline: roundPoly(
      [
        [-0.2, -0.2],
        [0.2, -0.2],
        [0.2, -0.1],
        [-0.1, 0.2],
        [-0.2, 0.2],
      ],
      0.028,
    ),
    holes: [
      ...(
        [
          [-0.155, 0.145],
          [-0.155, -0.155],
          [0.145, -0.155],
          [-0.005, -0.155],
          [-0.155, -0.005],
        ] as Pt[]
      ).map(([x, y]) => circle(x, y, 0.02, 18)),
      roundPoly(
        [
          [-0.105, -0.105],
          [0.055, -0.105],
          [-0.105, 0.055],
        ],
        0.02,
      ),
    ],
  };
}
function cat(): Shape {
  const o: Pt[] = [],
    e = (d: number): Pt => [Math.cos((d * Math.PI) / 180) * 0.2, Math.sin((d * Math.PI) / 180) * 0.165 - 0.025];
  for (let d = -90; d <= 28; d += 8) o.push(e(d));
  o.push([0.182, 0.2], [0.168, 0.208]);
  for (let d = 68; d <= 112; d += 8) o.push(e(d));
  o.push([-0.168, 0.208], [-0.182, 0.2]);
  for (let d = 152; d < 270; d += 8) o.push(e(d));
  const eye = (x: number) =>
      Array.from({ length: 16 }, (_, i): Pt => {
        const a = (i / 16) * TAU;
        return [x + Math.cos(a) * 0.034, 0.01 + Math.sin(a) * 0.022 + Math.cos(a) * 0.008 * Math.sign(x)];
      }),
    slot = (x: number, y: number, w: number, a: number) =>
      [
        [-w, -0.004],
        [w, -0.004],
        [w, 0.004],
        [-w, 0.004],
      ].map(([u, v]): Pt => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]);
  return {
    outline: o,
    holes: [
      eye(-0.082),
      eye(0.082),
      roundPoly(
        [
          [-0.022, -0.045],
          [0.022, -0.045],
          [0, -0.072],
        ],
        0.006,
        3,
      ),
      slot(-0.115, -0.07, 0.036, -0.08),
      slot(-0.108, -0.096, 0.034, 0.16),
      slot(0.115, -0.07, 0.036, 0.08),
      slot(0.108, -0.096, 0.034, -0.16),
    ],
  };
}
function flange(): Shape {
  const h = Array.from({ length: 8 }, (_, i) =>
    circle(Math.cos(((i + 0.5) / 8) * TAU) * 0.145, Math.sin(((i + 0.5) / 8) * TAU) * 0.145, 0.018, 16),
  );
  return { outline: circle(0, 0, 0.195, 56), holes: [circle(0, 0, 0.085, 36), ...h] };
}
function rocket(): Shape {
  const half: Pt[] = Array.from({ length: 9 }, (_, i): Pt => [
    0.078 * Math.sin((i / 16) * Math.PI),
    0.25 - 0.2 * (1 - Math.cos((i / 16) * Math.PI)),
  ]);
  half.push([0.078, -0.06], [0.145, -0.14], [0.15, -0.24], [0.07, -0.185], [0.045, -0.225]);
  const left = half
    .slice(1)
    .reverse()
    .map(([x, y]): Pt => [-x, y]);
  return {
    outline: [...half, ...left],
    holes: [
      circle(0, 0.09, 0.034, 22),
      roundPoly(
        [
          [-0.03, -0.02],
          [0.03, -0.02],
          [0.03, -0.12],
          [-0.03, -0.12],
        ],
        0.012,
        3,
      ),
    ],
  };
}
export const PARTS: Record<string, { name: string; make(): Shape }> = {
  gear: { name: 'Шестерня', make: gear },
  snowflake: { name: 'Снежинка', make: snowflake },
  bracket: { name: 'Косынка', make: bracket },
  cat: { name: 'Кот-вывеска', make: cat },
  flange: { name: 'Фланец', make: flange },
  rocket: { name: 'Ракета', make: rocket },
};
const cache: Record<string, Shape> = {};
export const getPart = (id: string): Shape => (cache[id] ??= PARTS[id].make());
/** Эскиз игрока живёт под именем sketch. */
export const setSketch = (s: Shape) => {
  cache.sketch = s;
};
