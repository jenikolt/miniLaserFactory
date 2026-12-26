// Чистый стол оптики и стол ОТК. Середина обоих столов свободна: там работают голова, деталь и штангенциркуль.
import * as THREE from 'three';
import type { Ctx, Part } from '../../core/types';
import { AT } from '../../core/layout';
import { ease, tween } from '../../core/anim';
import { fuse } from '../../entities/fuse';
import { Room, cycle, once } from './base';
import { INK, disc, inMM, poly, print, rect, text } from './draw';
import { POSTERS } from './posters';

export interface ServiceApi {
  nozzleBox: THREE.Object3D;
  lensKit: THREE.Object3D;
}
export function createService(ctx: Ctx): Part {
  /* --- оптика --- */
  const r = new Room(ctx, 'service'),
    [x, , z] = AT.service,
    y = 0.9;
  r.put('optics_bench', [x, 0, z]);
  const nozzleBox = r.live('nozzle_box', [x - 0.62, y, z + 0.1], 0.12, ['n0', 'n1', 'n2', 'n3', 'n4', 'n5']),
    lensKit = r.live('lens_kit', [x + 0.62, y, z + 0.1], -0.1);
  ctx.scene.userData.service = { nozzleBox, lensKit } satisfies ServiceApi;
  r.tap('nozzles', 'Кассета сопел', [0.42, 0.18, 0.36], [x - 0.62, y + 0.08, z + 0.1], {
    card: 'nozzle',
    say: 'Диаметр подбираем по толщине: тонкому листу – малое.',
    onTap: () => r.sound('nozzle', [x, 1, z]),
  });
  r.tap('lens', 'Защитные стёкла', [0.42, 0.2, 0.36], [x + 0.62, y + 0.09, z + 0.1], {
    card: 'glass',
    say: 'Одна пылинка на стекле, и луч её зажарит.',
    onTap: () => r.sound('glassWipe', [x, 1, z]),
  });
  // памятка центровки на зелёном щитке навеса: точка на скотче внутри кольца сопла
  r.sign(
    0.76,
    0.105,
    inMM(760, 105, (c, w, h) => {
      rect(c, 0, 0, w, h, INK.deep);
      text(c, 'ТОЧКА – В ЦЕНТР КОЛЬЦА', 18, 70, { size: 50, color: INK.ivory, weight: 800, max: 366 });
      (
        [
          [440, 0, 0],
          [560, 12, -7],
          [680, -12, 8],
        ] as [number, number, number][]
      ).forEach(([cx, a, b], i) => {
        disc(c, cx, h / 2, 31, '#e9d79f', INK.ivory, 5);
        disc(c, cx + a, h / 2 + b, 8, INK.dark);
        i
          ? (poly(
              c,
              [
                [cx + 42, 40],
                [cx + 64, 66],
              ],
              null,
              '#ef7a5c',
              9,
              false,
            ),
            poly(
              c,
              [
                [cx + 64, 40],
                [cx + 42, 66],
              ],
              null,
              '#ef7a5c',
              9,
              false,
            ))
          : poly(
              c,
              [
                [cx + 41, 54],
                [cx + 50, 66],
                [cx + 67, 38],
              ],
              null,
              '#7fd0a0',
              9,
              false,
            );
      });
    }),
    [x + 0.4, 1.56, z + 0.3285],
    undefined,
    { ppm: 670 },
  );
  r.tap('centering', 'Памятка центровки', [0.8, 0.13, 0.06], [x + 0.4, 1.56, z + 0.34], {
    card: 'centering',
    say: 'Скотч на сопло, короткий импульс, и смотрим, куда попали.',
    onTap: () => r.sound('tape', [x, 1, z]),
  });

  /* --- ОТК --- */
  const q = new Room(ctx, 'finish'),
    [qx, qy, qz] = AT.qc;
  q.put('qc_table', [qx, 0, qz]);
  q.put('gauge_set', [qx - 0.77, qy, qz + 0.02], Math.PI / 2);
  const scope = q.live('microscope', [qx + 0.7, qy, qz - 0.08], -0.35);
  // памятка по кромке на подставке
  const st = q.group([qx, qy, qz - 0.36], [-0.32, 0, 0]),
    sk = new Room(ctx, st);
  sk.box('deep', [0.44, 0.33, 0.012], [0, 0.005, -0.008], { r: 0.004 });
  print(sk, { ...POSTERS.edge, ppm: 300 }, [0, 0.17, 0.0005], undefined, 0.32);
  q.box('deep', [0.3, 0.012, 0.12], [qx, qy, qz - 0.4], { r: 0.004 });
  // печать ОТК с подушечкой
  const stamp = q.group([qx + 0.8, qy, qz + 0.32], [0, 0, 0], true),
    pk = new Room(ctx, stamp);
  pk.cyl('dark', [0.034, 0.034, 0.02, 20], [0, 0, 0]);
  pk.cyl('wood', [0.012, 0.02, 0.05, 14], [0, 0.02, 0]);
  pk.ball('wood', 0.024, [0, 0.085, 0], 14);
  fuse(stamp);
  q.box('paper', [0.21, 0.004, 0.28], [qx + 0.62, qy, qz + 0.3], { rot: [0, 0.12, 0], cast: false });
  q.sign(
    0.2,
    0.27,
    inMM(200, 270, (c, w, h) => {
      rect(c, 0, 0, w, h, '#f7f2e4');
      text(c, 'ПАСПОРТ ДЕТАЛИ', w / 2, 34, { size: 27, weight: 800, align: 'center', max: 180 });
      ['Размер', 'Кромка', 'Грат', 'Плоскость'].forEach((s, i) => {
        text(c, s, 16, 76 + i * 34, { size: 25 });
        poly(
          c,
          [
            [112, 78 + i * 34],
            [150, 78 + i * 34],
          ],
          null,
          INK.grey,
          2,
          false,
        );
        poly(
          c,
          [
            [160, 68 + i * 34],
            [167, 76 + i * 34],
            [182, 56 + i * 34],
          ],
          null,
          '#2f7a53',
          5,
          false,
        );
      });
      c.save();
      c.translate(132, 226);
      c.rotate(-0.22);
      disc(c, 0, 0, 34, null, '#3557a5', 5);
      text(c, 'ОТК', 0, 12, { size: 36, color: '#3557a5', weight: 800, align: 'center' });
      c.restore();
    }),
    [qx + 0.62, qy + 0.0055, qz + 0.3],
    [-Math.PI / 2, 0, 0.12],
    { ppm: 900 },
  );
  q.tap('scope', 'Микроскоп', [0.26, 0.42, 0.32], [qx + 0.7, qy + 0.2, qz - 0.08], {
    card: 'striations',
    say: 'Под ним кромка похожа на вельвет. Чем мельче рубчик, тем лучше.',
    onTap: once(() => (q.sound('click', [qx, 1, qz]), tween(0.9, k => (scope.rotation.y = -0.35 + Math.sin(k * Math.PI) * 0.5), ease.io))),
  });
  q.tap('gauges', 'Меры и угольник', [0.3, 0.24, 0.6], [qx - 0.77, qy + 0.1, qz + 0.02], {
    card: 'tolerance',
    say: 'Плитка-мера точна до микрона. Руками без перчаток не трогать!',
    onTap: () => q.sound('caliper', [qx, 1, qz]),
  });
  q.tap('stamp', 'Печать ОТК', [0.32, 0.14, 0.32], [qx + 0.7, qy + 0.05, qz + 0.3], {
    card: 'qc',
    say: cycle(['Годен! Приятнее всего звучит в пятницу.', 'Печать тяжёлая: на ней вся ответственность.']),
    onTap: once(async () => {
      const [a, b] = [stamp.position.x, stamp.position.z];
      await tween(0.35, k => stamp.position.set(a - 0.13 * k, qy + Math.sin(k * Math.PI) * 0.12, b), ease.io);
      q.sound('stamp', [qx, 1, qz]);
      await tween(0.4, k => stamp.position.set(a - 0.13 * (1 - k), qy + Math.sin(k * Math.PI) * 0.12, b), ease.io);
    }),
  });
  q.tap('edgecard', 'Памятка по кромке', [0.46, 0.32, 0.12], [qx, qy + 0.17, qz - 0.4], {
    card: 'dross',
    say: 'Кромка всё расскажет: скорость, фокус и давление газа.',
  });
  return {};
}
