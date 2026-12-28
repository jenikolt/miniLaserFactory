// Контора технолога: деревянный пол, стеклянные перегородки в тонких рамах, сдвижная дверь, полка кабель-канала.
// Когда камера заходит внутрь, передняя стенка опускается, как у кукольного домика: рамы не перекрывают стол.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bake } from '../core/bake';
import { damp } from '../core/anim';
import { OFFICE, type V3 } from '../core/layout';
import type { Ctx } from '../core/types';
import { INK, Kit } from './kit';

export function buildOffice(ctx: Ctx) {
  const root = ctx.group('hall'),
    k = new Kit(ctx, root),
    { x0, x1, z0, z1, h, door } = OFFICE,
    w = x1 - x0,
    d = z1 - z0,
    cx = (x0 + x1) / 2,
    cz = (z0 + z1) / 2;
  // пол из досок: ряды со сдвигом стыков дают тени швов
  const rows = 14,
    rw = d / rows;
  for (let i = 0; i < rows; i++) {
    const cut = x0 + 0.9 + ((i * 1.83) % (w - 1.8)),
      z = z0 + rw * (i + 0.5),
      y = 0.012 + (i % 3) * 0.0012;
    for (const [j, [a, b]] of [
      [x0, cut],
      [cut, x1],
    ].entries())
      k.box('wood', [b - a - 0.008, 0.014, rw - 0.008], [(a + b) / 2, y - 0.0005, z], { cast: false, board: i * 2 + j, fine: 1.3 });
  }
  k.box('dark', [w, 0.014, d], [cx, 0, cz], { cast: false });
  k.box('brass', [w + 0.08, 0.022, 0.06], [cx, 0, z1], { cast: false }); // порог
  k.box('woodDark', [w - 0.02, 0.09, 0.03], [cx, 0.02, z0 + 0.05], { cast: false });
  // кабель-канал с розетками над столом
  k.box('white', [w - 0.3, 0.09, 0.06], [cx, 0.95, z0 + 0.032], { r: 0.012, cast: false });
  for (let x = x0 + 0.7; x < x1 - 0.4; x += 0.62) k.box('ivory', [0.09, 0.065, 0.012], [x, 0.963, z0 + 0.067], { r: 0.008, cast: false });
  // полка-лоток под потолком: сеть приходит из цеха
  k.box('zinc', [w - 0.1, 0.012, 0.16], [cx, 2.28, z0 + 0.12]);
  k.box('zinc', [w - 0.1, 0.05, 0.008], [cx, 2.28, z0 + 0.2], { cast: false });
  for (const [i, m] of (['cable', 'hoseBlue', 'plasticGrey'] as const).entries())
    k.cyl(m, [0.014, 0.014, w - 0.12, 8], [x0 + 0.06, 2.306, z0 + 0.08 + i * 0.035], { axis: 'x', cast: false });

  // боковая перегородка слева неподвижна, передняя и правая опускаются
  const wall = (g: Kit, from: V3, len: number, ry: number, posts: number[], open?: [number, number]) => {
    const q = new Kit(ctx, g.group(from, [0, ry, 0])),
      t = 0.045;
    const rail = (y: number, hh: number, a = 0, b = len) => q.box('deep', [b - a, hh, 0.055], [(a + b) / 2, y, 0], { r: 0.008 });
    rail(h - 0.06, 0.06);
    const spans: [number, number][] = open
      ? [
          [0, open[0]],
          [open[1], len],
        ]
      : [[0, len]];
    for (const [a, b] of spans) {
      rail(0, 0.1, a, b);
      rail(0.62, 0.035, a, b);
      q.box('ivory', [b - a - 0.03, 0.53, 0.026], [(a + b) / 2, 0.095, 0], { cast: false });
      q.plane('glass', b - a, h - 0.72, [(a + b) / 2, 0.655 + (h - 0.72) / 2, 0]).renderOrder = 2;
    }
    if (open) rail(2.12, 0.05, open[0], open[1]);
    for (const x of posts) q.box('deep', [t, h, 0.06], [x, 0, 0], { r: 0.008 });
    return q;
  };
  wall(k, [x0, 0, z1], d, Math.PI / 2, [0.03, d / 2, d - 0.03]);
  const front = k.group([0, 0, 0], [0, 0, 0], true),
    f = new Kit(ctx, front),
    a = door - 0.46 - x0,
    b = door + 0.46 - x0;
  const fr = wall(f, [x0, 0, z1], w, 0, [0.03, 1.2, 2.4, 3.6, a, b, w - 0.03], [a, b]);
  wall(f, [x1, 0, z1], d, Math.PI / 2, [0.03, d / 2, d - 0.03]);
  // дверь сдвинута влево по рельсу
  const dx = a - 0.5;
  fr.box('deep', [2.0, 0.05, 0.03], [a + 0.05, 2.16, 0.055]);
  const leaf = new Kit(ctx, fr.group([dx, 0.02, 0.075]));
  for (const s of [-1, 1]) leaf.box('vermil', [0.07, 2.1, 0.035], [s * 0.42, 0, 0], { r: 0.01 });
  for (const [y, hh] of [
    [0, 0.14],
    [0.95, 0.06],
    [2.03, 0.07],
  ])
    leaf.box('vermil', [0.8, hh, 0.034], [0, y, 0], { r: 0.008 });
  leaf.plane('glass', 0.78, 1.9, [0, 1.08, 0]).renderOrder = 2;
  leaf.cyl('deep', [0.014, 0.014, 0.34, 10], [0.42, 0.85, 0.045]);
  for (const s of [-0.3, 0.3]) leaf.cyl('deep', [0.04, 0.04, 0.02, 14], [s, 2.16, 0.012], { axis: 'z' });
  // надпись над дверью и матовая полоса
  fr.box('deep', [1.5, 0.26, 0.05], [door - x0 - 0.5, h, 0], { r: 0.015 });
  fr.sign(1.42, 0.2, ['ТЕХНОЛОГ', { bg: INK.deep, fg: INK.paper, size: 0.9 }], [door - x0 - 0.5, h + 0.13, 0.026]);
  fr.sign(
    3.5,
    0.13,
    (x, W, H) => {
      x.fillStyle = 'rgba(245,241,230,1)';
      for (let i = 0; i < 36; i++) {
        x.beginPath();
        x.arc(((i + 0.5) * W) / 36, H / 2, H * (i % 3 ? 0.13 : 0.24), 0, 7);
        x.fill();
      }
    },
    [1.82, 1.42, 0.006],
    undefined,
    { cut: true },
  );
  bake(front);
  joinGlass(k.root);
  joinGlass(front);

  ctx.taps.add({
    id: 'w:office',
    obj: f.hit([a, 1.6, 0.1], [x0 + a / 2, 1.7, z1]),
    label: 'Контора',
    say: 'Стекло, чтобы технолог видел станок, а станок не слышал технолога.',
    card: 'nesting',
  });
  let low = 0;
  return (dt: number) => {
    const to = ctx.rig.pose === 'office' ? 1 : 0;
    if (Math.abs(low - to) < 0.0005) return;
    low = Math.abs(low - to) < 0.004 ? to : damp(low, to, 4.5, dt);
    front.position.y = -(h + 0.3) * low;
    front.visible = low < 0.97;
    ctx.shadowsDirty();
  };
}
/** Прозрачное ядро не склеивает: стёкла одной группы соединяем сами. */
function joinGlass(root: THREE.Object3D) {
  const list: THREE.Mesh[] = [];
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert(),
    walk = (o: THREE.Object3D) => {
      if (o.renderOrder === 2) list.push(o as THREE.Mesh);
      for (const c of o.children) if (!c.userData.dynamic) walk(c);
    };
  walk(root);
  const g = mergeGeometries(list.map(m => m.geometry.applyMatrix4(inv.clone().multiply(m.matrixWorld)))),
    all = new THREE.Mesh(g, list[0].material);
  all.renderOrder = 2;
  all.receiveShadow = true;
  list.forEach(m => m.removeFromParent());
  root.add(all);
}
