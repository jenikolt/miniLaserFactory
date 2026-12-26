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
/** Бирка-рыбка: мелочь, которая без перемычки проваливается между ламелями. */
function fish(): Shape {
  return {
    outline: roundPoly(
      [
        [-0.085, 0.004, 0.012],
        [-0.055, 0.034, 0.03],
        [-0.005, 0.046, 0.03],
        [0.042, 0.012, 0.012],
        [0.082, 0.04, 0.006],
        [0.07, 0, 0.012],
        [0.082, -0.04, 0.006],
        [0.042, -0.012, 0.012],
        [-0.005, -0.04, 0.03],
        [-0.055, -0.03, 0.03],
      ],
      0.01,
    ),
    holes: [circle(-0.052, 0.008, 0.0085, 14), slot(-0.004, 0.002, 0.018, Math.PI / 2, 0.003)],
  };
}
/** Прямоугольная прорезь: середина, полудлина, наклон, полуширина. */
function slot(x: number, y: number, w: number, a: number, h = 0.004): Pt[] {
  return [
    [-w, -h],
    [w, -h],
    [w, h],
    [-w, h],
  ].map(([u, v]): Pt => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]);
}
/** Экран для костровой чаши: три языка пламени в толстой раме. */
function flames(): Shape {
  const tongue = (x: number, y: number, k: number, flip: number) =>
    roundPoly(
      (
        [
          [0, -0.13, 0.06],
          [0.055, -0.085, 0.05],
          [0.052, -0.01, 0.04],
          [0.018, 0.045, 0.03],
          [0.028, 0.14, 0.002],
          [-0.03, 0.08, 0.05],
          [-0.052, 0.0, 0.04],
          [-0.05, -0.085, 0.05],
        ] as [number, number, number][]
      ).map(([u, v, r]): [number, number, number] => [x + u * k * flip, y + v * k, r * k]),
      0.02,
      4,
    );
  return {
    outline: roundPoly(
      [
        [-0.22, -0.24],
        [0.22, -0.24],
        [0.22, 0.19],
        [0, 0.27, 0.09],
        [-0.22, 0.19],
      ],
      0.03,
    ),
    holes: [
      tongue(-0.128, -0.045, 0.95, 1),
      tongue(0, 0.015, 1.3, 1),
      tongue(0.128, -0.045, 0.95, -1),
      circle(-0.19, -0.212, 0.01, 14),
      circle(0.19, -0.212, 0.01, 14),
      circle(-0.19, 0.17, 0.01, 14),
      circle(0.19, 0.17, 0.01, 14),
    ],
  };
}
/** Ключ велосипедиста: рожок с одного конца, кольцо с другого, шестигранники между ними. */
function wrench(): Shape {
  const hex = (x: number, r: number) => circle(x, 0, r, 6);
  return {
    outline: roundPoly(
      [
        [-0.245, 0.03, 0.01],
        [-0.215, 0.066, 0.02],
        [-0.15, 0.062, 0.03],
        [-0.115, 0.032, 0.03],
        [0.13, 0.026, 0.03],
        [0.16, 0.055, 0.03],
        [0.225, 0.055, 0.045],
        [0.245, 0, 0.04],
        [0.225, -0.055, 0.045],
        [0.16, -0.055, 0.03],
        [0.13, -0.026, 0.03],
        [-0.115, -0.032, 0.03],
        [-0.15, -0.062, 0.03],
        [-0.215, -0.066, 0.02],
        [-0.245, -0.03, 0.01],
        [-0.185, -0.03, 0.01],
        [-0.17, 0, 0.012],
        [-0.185, 0.03, 0.01],
      ],
      0.01,
    ),
    holes: [hex(0.192, 0.031), hex(0.085, 0.015), hex(0.035, 0.013), hex(-0.012, 0.011), hex(-0.055, 0.009)],
  };
}
/** Медная шина: полоса с отверстиями под болты и прорезью для подгонки. */
function busbar(): Shape {
  const bolt = (x: number, y: number) => circle(x, y, 0.011, 18);
  return {
    outline: roundPoly(
      [
        [-0.23, -0.05],
        [0.09, -0.05],
        [0.13, -0.08],
        [0.23, -0.08],
        [0.23, 0.05],
        [-0.23, 0.05],
      ],
      0.014,
    ),
    holes: [
      bolt(-0.2, 0.022),
      bolt(-0.2, -0.022),
      bolt(-0.145, 0.022),
      bolt(-0.145, -0.022),
      bolt(0.2, 0.015),
      bolt(0.2, -0.045),
      bolt(0.15, 0.015),
      bolt(0.15, -0.045),
      roundPoly(slot(-0.02, 0, 0.055, 0, 0.011), 0.0105, 4),
    ],
  };
}
/** Рабочее колесо: пять загнутых лопастей. Закрутка зависит только от радиуса, поэтому контур себя не пересекает. */
function rotor(): Shape {
  const o: Pt[] = [],
    N = 5,
    blade = [
      [0, 0.075],
      [0.1, 0.082],
      [0.17, 0.115],
      [0.2, 0.15],
      [0.22, 0.185],
      [0.27, 0.205],
      [0.4, 0.212],
      [0.53, 0.205],
      [0.58, 0.185],
      [0.62, 0.15],
      [0.68, 0.115],
      [0.8, 0.084],
    ];
  for (let i = 0; i < N; i++)
    blade.forEach(([k0, r0], q) => {
      const [k1, r1] = blade[q + 1] ?? [1, blade[0][1]];
      for (const t of [0, 0.5]) {
        const r = r0 + (r1 - r0) * t,
          a = ((i + k0 + (k1 - k0) * t) / N) * TAU + (r - 0.075) * 5.5;
        o.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
    });
  // посадочное отверстие с пазом под шпонку
  const bore = Array.from({ length: 21 }, (_, i): Pt => {
    const a = 0.32 + (i / 20) * (TAU - 0.64);
    return [Math.cos(a) * 0.028, Math.sin(a) * 0.028];
  });
  bore.push([0.037, -0.0088], [0.037, 0.0088]);
  return {
    outline: o,
    holes: [
      bore,
      ...Array.from({ length: 5 }, (_, i) =>
        circle(Math.cos((i / 5) * TAU + 0.2) * 0.054, Math.sin((i / 5) * TAU + 0.2) * 0.054, 0.007, 12),
      ),
    ],
  };
}
/** Солнечные часы: диск с лучами, часовые штрихи и щель под стрелку-гномон. */
function sundial(): Shape {
  const o: Pt[] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU + Math.PI / 48,
      r = i % 2 ? 0.192 : 0.219;
    o.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  // от шести утра до шести вечера: тринадцать лучей по верхней половине
  const hours = Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI,
      long = i % 3 === 0;
    return slot(Math.cos(a) * 0.155, Math.sin(a) * 0.155, long ? 0.022 : 0.013, a, long ? 0.005 : 0.0035);
  });
  const sun = Array.from({ length: 16 }, (_, i): Pt => {
    const a = (i / 16) * TAU,
      r = i % 2 ? 0.026 : 0.044;
    return [Math.cos(a) * r, Math.sin(a) * r - 0.1];
  });
  return { outline: o, holes: [slot(0, 0.045, 0.05, Math.PI / 2, 0.005), sun, ...hours] };
}
export const PARTS: Record<string, { name: string; make(): Shape }> = {
  gear: { name: 'Шестерня', make: gear },
  snowflake: { name: 'Снежинка', make: snowflake },
  bracket: { name: 'Косынка', make: bracket },
  cat: { name: 'Кот-вывеска', make: cat },
  flange: { name: 'Фланец', make: flange },
  rocket: { name: 'Ракета', make: rocket },
  fish: { name: 'Бирка-рыбка', make: fish },
  flames: { name: 'Экран с пламенем', make: flames },
  wrench: { name: 'Ключ велосипедиста', make: wrench },
  busbar: { name: 'Токовая шина', make: busbar },
  rotor: { name: 'Рабочее колесо', make: rotor },
  sundial: { name: 'Солнечные часы', make: sundial },
};
const cache: Record<string, Shape> = {};
export const getPart = (id: string): Shape => (cache[id] ??= PARTS[id].make());
/** Эскиз игрока живёт под именем sketch. */
export const setSketch = (s: Shape) => {
  cache.sketch = s;
};
