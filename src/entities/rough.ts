// Простые формы на случай, если набора моделей нет: габариты и узлы те же, что в контракте.
import type * as THREE from 'three';
import type { Ctx, MatName, V3 } from '../core/types';
import { Rough } from './kit';
type Make = (r: Rough, sub: () => Rough) => void;
const one = (sub: () => Rough, m: MatName, s: V3, at: V3 = [0, 0, 0]) => sub().box(m, s, at).build();
const person =
  (suit: MatName, top: MatName, hat: MatName): Make =>
  (r, sub) => {
    const body = sub()
      .cyl(suit, [0.18, 0.2, 0.22], [0, 0, 0])
      .cyl(top, [0.15, 0.185, 0.34], [0, 0.2, 0])
      .child('head', [0, 0.58, 0], sub().ball('skin', 0.165, [0, 0.14, 0]).cyl(hat, [0.12, 0.19, 0.14], [0, 0.2, 0]).build());
    for (const [n, s] of [
      ['L', 1],
      ['R', -1],
    ] as [string, number][]) {
      const fore = sub().cyl(top, [0.045, 0.04, 0.16], [0, -0.16, 0]).ball('skin', 0.05, [0, -0.19, 0]).build();
      body.child(
        'arm' + n,
        [s * 0.19, 0.5, 0],
        sub()
          .cyl(top, [0.05, 0.047, 0.18], [0, -0.18, 0])
          .child('fore' + n, [0, -0.17, 0], fore)
          .build(),
      );
      const shin = sub().cyl(suit, [0.07, 0.065, 0.2], [0, -0.2, 0]).box('dark', [0.13, 0.07, 0.22], [0, -0.23, 0.03], 0.03).build();
      r.child(
        'leg' + n,
        [s * 0.09, 0.45, 0],
        sub()
          .cyl(suit, [0.085, 0.075, 0.22], [0, -0.21, 0])
          .child('shin' + n, [0, -0.215, 0], shin)
          .build(),
      );
    }
    r.child('body', [0, 0.45, 0], body.build());
  };
const MAKE: Record<string, Make> = {
  cabin(r) {
    r.box('dark', [4.2, 0.1, 2.3], [0, 0, 0]);
    for (const s of [-1, 1]) {
      r.box('ivory', [4.4, 0.83, 0.12], [0, 0.08, s * 1.19]).box('vermil', [4.41, 0.08, 0.125], [0, 0.72, s * 1.19]);
      r.box('steel', [4.1, 0.03, 0.05], [0, 0.92, s * 1.17]);
    }
    r.box('ivory', [0.12, 0.83, 2.3], [2.14, 0.08, 0])
      .box('ivory', [0.12, 0.5, 2.3], [-2.14, 0.08, 0])
      .box('dark', [4.1, 0.04, 2.2], [0, 0.3, 0]);
  },
  hood(r) {
    for (const s of [-1, 1])
      r.box('deep', [0.05, 0.75, 0.05], [s * 2.17, 0, 0.03])
        .box('deep', [0.05, 0.05, 1.7], [s * 2.17, 0.7, 0.85])
        .box('deep', [0.05, 0.4, 0.05], [s * 2.17, 0, 2.42])
        .box('deep', [0.05, 0.05, 2.45], [s * 2.17, 0, 1.22]);
    r.box('deep', [4.4, 0.05, 0.05], [0, 0.7, 0.03])
      .box('deep', [4.4, 0.05, 0.05], [0, 0.7, 1.7])
      .box('deep', [4.4, 0.05, 0.05], [0, 0.36, 2.42]);
    r.box('glassLaser', [4.3, 0.01, 1.64], [0, 0.72, 0.86], 0).box('glassLaser', [4.3, 0.36, 0.01], [0, 0.03, 2.42], 0);
  },
  gantry(r) {
    r.box('vermil', [0.2, 0.2, 2.3], [0.2, 0.2, 0]);
    for (const s of [-1, 1]) r.box('dark', [0.32, 0.2, 0.12], [0.18, 0, s * 1.17]);
  },
  head_car(r, sub) {
    r.box('ivory', [0.08, 0.24, 0.2], [0.07, 0.18, 0]);
    r.child(
      'tool',
      [0, 0, 0],
      sub()
        .cyl('copper', [0.04, 0.01, 0.06], [0, 0, 0])
        .cyl('steel', [0.05, 0.05, 0.1], [0, 0.06, 0])
        .box('deep', [0.13, 0.36, 0.14], [0, 0.16, 0])
        .build(),
    );
  },
  table(r) {
    for (const s of [-1, 1]) r.box('dark', [2.8, 0.08, 0.06], [0, 0, s * 0.77]).box('dark', [0.06, 0.08, 1.6], [s * 1.37, 0, 0]);
    for (let i = 0; i < 20; i++) r.box('iron', [0.012, 0.1, 1.5], [-1.28 + i * 0.135, 0.02, 0], 0);
  },
  table_frame(r) {
    for (const s of [-1, 1]) {
      r.box('green', [3.3, 0.1, 0.08], [0, 0.62, s * 0.85]).box('steel', [3.3, 0.04, 0.04], [0, 0.72, s * 0.78]);
      for (const x of [-1.5, 0, 1.5]) r.box('green', [0.08, 0.62, 0.08], [x, 0, s * 0.85]);
      r.box('yellow', [0.08, 1.2, 0.08], [-1.6, 0, s * 0.95]);
    }
  },
  console(r, sub) {
    r.box('dark', [0.5, 0.05, 0.42], [0, 0, 0])
      .box('ivory', [0.2, 0.95, 0.16], [0, 0.04, -0.04])
      .box('ivory', [0.9, 0.1, 0.4], [0, 0.95, 0.04], 0.03, [0.3, 0, 0]);
    r.box('deep', [0.9, 0.62, 0.08], [0, 1.08, -0.18], 0.03, [-0.2, 0, 0]);
    r.child('estop', [0.34, 1.05, 0.1], sub().cyl('glowRed', [0.045, 0.04, 0.05], [0, 0, 0]).build());
  },
  tower(r, sub) {
    r.cyl('zinc', [0.02, 0.02, 0.4], [0, 0, 0]);
    r.child('green', [0, 0.4, 0], sub().cyl('glowGreen', [0.05, 0.05, 0.09], [0, 0, 0]).build());
    r.child('yellow', [0, 0.5, 0], sub().cyl('glowYellow', [0.05, 0.05, 0.09], [0, 0, 0]).build());
    r.child('red', [0, 0.6, 0], sub().cyl('glowRed', [0.05, 0.05, 0.09], [0, 0, 0]).build());
  },
  crane_post: r => void r.cyl('yellow', [0.17, 0.18, 3.5], [0, 0, 0]).cyl('dark', [0.32, 0.36, 0.06], [0, 0, 0]),
  crane_arm(r, sub) {
    r.box('yellow', [4.5, 0.22, 0.14], [2.25, 0, 0]);
    r.child('trolley', [0, 0, 0], one(sub, 'vermil', [0.32, 0.16, 0.3], [0, -0.12, 0]));
  },
  vacuum(r) {
    r.box('yellow', [2.2, 0.08, 0.1], [0, 0.17, 0])
      .box('blue', [0.34, 0.16, 0.24], [0.3, 0.25, 0])
      .box('steel', [0.05, 0.25, 0.05], [0, 0.2, 0]);
    for (const x of [-1, -0.35, 0.35, 1]) {
      r.box('yellow', [0.07, 0.06, 1.1], [x, 0.12, 0]);
      for (const z of [-0.5, 0.5]) r.cyl('rubber', [0.03, 0.08, 0.05], [x, 0, z]).cyl('steel', [0.015, 0.015, 0.08], [x, 0.05, z]);
    }
  },
  deburr(r, sub) {
    r.box('ivory', [1.5, 1.35, 1.2], [0, 0, 0], 0.04)
      .box('deep', [1.51, 0.5, 1.21], [0, 0.85, 0], 0.04)
      .box('grey', [2.2, 0.12, 1], [0, 0.78, 0]);
    r.child('belt', [0, 0, 0], one(sub, 'rubber', [2.2, 0.01, 0.9], [0, 0.9, 0]));
  },
  caliper(r, sub) {
    r.box('steel', [0.34, 0.012, 0.03], [0, 0, 0], 0.002).box('steel', [0.02, 0.012, 0.1], [-0.16, 0, 0.04], 0.002);
    r.child(
      'jaw',
      [-0.14, 0, 0],
      sub().box('steel', [0.02, 0.012, 0.1], [0, 0, 0.04], 0.002).box('dark', [0.09, 0.02, 0.05], [0.04, 0, 0], 0.004).build(),
    );
  },
  rack(r, sub) {
    for (const x of [-1.6, 0, 1.6]) for (const z of [-0.9, 0.9]) r.box('blue', [0.08, 2.3, 0.08], [x, 0, z]);
    for (let i = 0; i < 5; i++) r.child('c' + i, [0, 0.3 + i * 0.42, 0], one(sub, 'yellow', [3, 0.06, 1.6]));
  },
  scrap_bin(r) {
    for (const s of [-1, 1]) r.box('green', [3, 0.6, 0.05], [0, 0, s * 0.72]).box('green', [0.05, 0.6, 1.5], [s * 1.47, 0, 0]);
    r.box('green', [3, 0.05, 1.5], [0, 0.05, 0]);
  },
  crate(r) {
    r.box('woodDark', [1.1, 0.06, 1.1], [0, 0, 0]);
    for (const s of [-1, 1]) r.box('wood', [1.1, 0.44, 0.03], [0, 0.06, s * 0.53]).box('wood', [0.03, 0.44, 1.1], [s * 0.53, 0.06, 0]);
  },
  forklift(r, sub) {
    r.box('yellow', [0.9, 0.5, 1.2], [0, 0.18, -0.35], 0.06)
      .box('dark', [0.06, 0.9, 0.06], [0.38, 0.65, -0.1])
      .box('dark', [0.06, 0.9, 0.06], [-0.38, 0.65, -0.1]);
    r.box('dark', [0.9, 0.05, 0.9], [0, 1.55, -0.4]);
    r.child('mast', [0, 0, 0.35], one(sub, 'dark', [0.6, 1.5, 0.08], [0, 0.05, 0]));
    r.child(
      'fork',
      [0, 0.06, 0.42],
      sub().box('iron', [0.1, 0.03, 0.62], [0.2, 0, 0.3]).box('iron', [0.1, 0.03, 0.62], [-0.2, 0, 0.3]).build(),
    );
    r.child(
      'wheelF',
      [0, 0.18, 0.2],
      sub()
        .cyl('rubber', [0.18, 0.18, 0.9], [0, -0.45, 0], [0, 0, Math.PI / 2])
        .build(),
    );
    r.child(
      'wheelR',
      [0, 0.15, -0.65],
      sub()
        .cyl('rubber', [0.15, 0.15, 0.8], [0, -0.4, 0], [0, 0, Math.PI / 2])
        .build(),
    );
  },
  truck(r, sub) {
    r.box('dark', [1.9, 0.2, 5], [0, 0.35, 0])
      .box('wood', [2, 0.06, 3.6], [0, 0.56, 0.85])
      .box('blue', [2, 1.4, 1.4], [0, 0.4, -1.9], 0.08);
    for (const s of [-1, 1]) r.box('white', [0.05, 1.7, 3.6], [s * 1, 0.6, 0.85]);
    r.box('white', [2.05, 0.05, 3.6], [0, 2.3, 0.85]);
    r.child('doorL', [1, 0.6, 2.66], one(sub, 'white', [0.98, 1.68, 0.04], [-0.5, 0, 0]));
    r.child('doorR', [-1, 0.6, 2.66], one(sub, 'white', [0.98, 1.68, 0.04], [0.5, 0, 0]));
  },
  operator: person('blue', 'vest', 'vermil'),
  engineer: person('denim', 'cloth', 'hair'),
  storeman: person('green', 'green', 'deep'),
  packer: person('denim', 'clothRed', 'clothRed'),
  driver: person('denim', 'blue', 'dark'),
  sweeper(r, sub) {
    r.cyl('ivory', [0.24, 0.26, 0.16], [0, 0.03, 0]);
    for (const s of [-1, 1]) r.ball('glowGreen', 0.022, [s * 0.07, 0.115, 0.235]);
    r.child('brush', [0.17, 0.015, 0.17], one(sub, 'vermil', [0.18, 0.01, 0.02]));
  },
  cat(r, sub) {
    r.cyl('hairGrey', [0.05, 0.09, 0.2], [0, 0, 0]);
    r.child('head', [0, 0.22, 0.03], sub().ball('hairGrey', 0.07, [0, 0.03, 0]).build());
    r.child('tail', [0, 0.03, -0.08], one(sub, 'hairGrey', [0.03, 0.03, 0.18], [0, 0, -0.09]));
  },
  cat_sleep: r => void r.cyl('hairGrey', [0.1, 0.15, 0.1], [0, 0, 0]),
};
export const rough = (ctx: Ctx, name: string) => (): THREE.Group => {
  const r = new Rough(ctx);
  MAKE[name]?.(r, () => new Rough(ctx));
  return r.build();
};
