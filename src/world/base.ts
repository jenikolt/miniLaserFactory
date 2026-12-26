// Подставка макета, плита пола и вся разметка: дорожка, зоны, зебра, потёртости, контактные тени.
import * as THREE from 'three';
import { rng } from '../core/anim';
import { AT, CRANE, GATE, HALL, MACHINE, OFFICE, WALKWAY, type V3 } from '../core/layout';
import type { Ctx } from '../core/types';
import { canvasTex, FONT, INK, Kit, type Draw, type Mat } from './kit';
import { zebra } from './surfaces';

/** Канал со шлангами охлаждения от чиллера к станку: вырез в полу. */
export const TRENCH = { x0: 0.94, x1: 1.3, z0: -5.72, z1: -2.32, y: -0.14 } as const;
/** Площадка за воротами. */
export const YARD = { x0: 6.4, x1: 13, z0: -14.6, z1: -7.8 } as const;
/** Зебра опасной зоны вокруг станка и выдвинутого стола. */
export const DANGER = { x0: -5.4, x1: 3.05, z0: -2.45, z1: 0.62 } as const;
const W = HALL.x1 - HALL.x0,
  D = HALL.z1 - HALL.z0,
  RIM = 0.55,
  FLAT: V3 = [-Math.PI / 2, 0, 0];

/** Прямоугольники пола вокруг выреза: [x0, z0, x1, z1]. */
const TILES: [number, number, number, number][] = [
  [HALL.x0, HALL.z0, HALL.x1, TRENCH.z0],
  [HALL.x0, TRENCH.z1, HALL.x1, HALL.z1],
  [HALL.x0, TRENCH.z0, TRENCH.x0, TRENCH.z1],
  [TRENCH.x1, TRENCH.z0, HALL.x1, TRENCH.z1],
];

export function buildBase(ctx: Ctx) {
  const k = new Kit(ctx, ctx.group('hall'));
  plinth(k);
  slab(k);
  marks(k);
  dirt(k);
  ctx.taps.add({
    id: 'w:plate',
    obj: k.hit([6.6, 0.4, 0.2], [0, -0.41, HALL.z1 + RIM + 0.05]),
    label: 'Табличка макета',
    say: 'Масштаб 1:24. Настоящий цех — 26 на 15 метров, а этот встанет на письменный стол.',
  });
}

function plinth(k: Kit) {
  const x0 = HALL.x0 - RIM,
    x1 = HALL.x1 + RIM,
    z0 = HALL.z0 - RIM,
    z1 = HALL.z1 + RIM,
    foot = (a: number, b: number, c: number, d: number) => {
      const cx = (a + c) / 2,
        cz = (b + d) / 2;
      k.box('woodDark', [c - a, 0.36, d - b], [cx, -0.62, cz], { r: 0.05 });
      k.box('brass', [c - a - 0.05, 0.03, d - b - 0.05], [cx, -0.275, cz], { cast: false });
    };
  foot(x0, z0, x1, z1);
  foot(YARD.x0 - RIM, YARD.z0 - RIM, x1, z0 + 0.12);
  // верхняя рама с валиком, стык досок «в ус» заменяют угловые накладки
  const lip = 0.04,
    board = (a: number, b: number, c: number, d: number) =>
      k.box('wood', [c - a, 0.13, d - b], [(a + c) / 2, -0.25, (b + d) / 2], { r: 0.035 });
  board(x0 - lip, HALL.z1 - 0.02, x1 + lip, z1 + lip);
  board(HALL.x1 - 0.02, YARD.z0 - RIM - lip, x1 + lip, HALL.z1 - 0.02);
  board(x0 - lip, z0 - lip, HALL.x0 - 0.2, HALL.z1 - 0.02);
  board(HALL.x0 - 0.2, z0 - lip, YARD.x0 - RIM - lip, HALL.z0 - 0.2);
  board(YARD.x0 - RIM - lip, YARD.z0 - RIM - lip, YARD.x0 + 0.02, HALL.z0 - 0.28);
  board(YARD.x0 + 0.02, YARD.z0 - RIM - lip, HALL.x1 - 0.02, YARD.z0 + 0.02);
  // латунные уголки спереди
  for (const s of [-1, 1]) {
    const x = s * (HALL.x1 + RIM);
    k.box('brass', [0.5, 0.2, 0.02], [x - s * 0.25, -0.55, z1 + 0.002], { r: 0.006 });
    k.box('brass', [0.02, 0.2, 0.5], [x + s * 0.002, -0.55, z1 - 0.25], { r: 0.006 });
    for (const q of [0.12, 0.38]) k.cyl('steel', [0.022, 0.022, 0.014, 10], [x - s * q, -0.45, z1 + 0.008], { axis: 'z', cast: false });
  }
  // табличка
  const w = 5.4,
    h = 0.3;
  k.box('brass', [w, h, 0.03], [0, -0.42 - h / 2, z1 + 0.005], { r: 0.012 });
  k.sign(
    w - 0.08,
    h - 0.06,
    (x, a, b) => {
      const g = x.createLinearGradient(0, 0, a, b);
      ['#d9b566', '#f0d894', '#cfa650', '#ecd08a', '#c99f49'].forEach((c, i) => g.addColorStop(i / 4, c));
      x.fillStyle = g;
      x.fillRect(0, 0, a, b);
      x.fillStyle = '#3d2a12';
      x.font = `800 ${b * 0.9}px ${FONT}`;
      x.textAlign = 'center';
      x.fillText('МИНИ-ЦЕХ ЛАЗЕРНОЙ РЕЗКИ  ·  МАСШТАБ 1:24', a / 2, b * 0.81, a * 0.97);
    },
    [0, -0.42, z1 + 0.0215],
    undefined,
    { ppm: 188 },
  );
  for (const s of [-1, 1]) k.cyl('steel', [0.02, 0.02, 0.01, 10], [s * (w / 2 - 0.022), -0.42, z1 + 0.018], { axis: 'z', cast: false });
}

function slab(k: Kit) {
  for (const [a, b, c, d] of TILES) {
    const cx = (a + c) / 2,
      cz = (b + d) / 2;
    k.box('concrete', [c - a, 0.148, d - b], [cx, -0.16, cz], { cast: false });
    k.box('floor', [c - a, 0.012, d - b], [cx, -0.012, cz], { cast: false });
  }
  k.box(
    'dark',
    [TRENCH.x1 - TRENCH.x0, 0.02, TRENCH.z1 - TRENCH.z0],
    [(TRENCH.x0 + TRENCH.x1) / 2, TRENCH.y - 0.02, (TRENCH.z0 + TRENCH.z1) / 2],
  );
  // деформационные швы плиты
  const seam = (x: number, z: number, w: number, d: number) => flat(k, 'grey', x, z, w, d, 0.0015);
  for (let x = -8.7; x < 13; x += 4.35) seam(x, (HALL.z1 - 3.4) / 2, 0.022, HALL.z1 + 3.4);
  for (const z of [-3.4, 1.2, 5.75]) seam(0, z, W, 0.022);
}

/** Плоская полоса на полу: середина, размеры, высота слоя. */
function flat(k: Kit, m: Mat, x: number, z: number, w: number, d: number, y: number) {
  return k.plane(m, w, d, [x, y, z], { rot: FLAT });
}
/** Номер участка в кружке и название. */
const zoneText =
  (text: string, n?: number, small?: string): Draw =>
  (x, w, h) => {
    let px = h * (small ? 0.62 : 0.86),
      left = 0;
    if (n) {
      const r = h * 0.46;
      x.fillStyle = INK.yellow;
      x.beginPath();
      x.arc(r + 1, h / 2, r, 0, 7);
      x.fill();
      x.fillStyle = INK.deep;
      x.font = `800 ${h * 0.74}px ${FONT}`;
      x.textAlign = 'center';
      x.fillText(String(n), r + 1, h * 0.76);
      left = r * 2 + h * 0.22;
    }
    x.fillStyle = INK.deep;
    x.textAlign = 'left';
    x.font = `800 ${px}px ${FONT}`;
    const wide = x.measureText(text).width;
    if (wide > w - left - 4) x.font = `800 ${(px *= (w - left - 4) / wide)}px ${FONT}`;
    x.fillText(text, left, small ? h * 0.52 : h / 2 + px * 0.35);
    if (small) {
      x.font = `700 ${h * 0.34}px ${FONT}`;
      x.fillText(small, left, h * 0.92);
    }
  };

function marks(k: Kit) {
  const P = WALKWAY,
    Y = 0.004,
    line = (x0: number, z0: number, x1: number, z1: number, m: Mat = 'yellow', w = 0.075) =>
      x0 === x1 ? flat(k, m, x0, (z0 + z1) / 2, w, Math.abs(z1 - z0), Y) : flat(k, m, (x0 + x1) / 2, z0, Math.abs(x1 - x0), w, Y);
  // дорожка вдоль цеха и ответвление к двери конторы
  const dx = OFFICE.door,
    s0 = dx - 0.48,
    s1 = dx + 0.48,
    door = OFFICE.z1 + 0.12;
  flat(k, 'green', (P.x0 + P.x1) / 2, (P.z0 + P.z1) / 2, P.x1 - P.x0, P.z1 - P.z0, 0.0025);
  flat(k, 'green', dx, (door + P.z0) / 2, s1 - s0, P.z0 - door, 0.0025);
  line(P.x0, P.z1, P.x1, P.z1);
  line(P.x0, P.z0, s0, P.z0);
  line(s1, P.z0, P.x1, P.z0);
  line(s0, door, s0, P.z0);
  line(s1, door, s1, P.z0);
  line(P.x0, P.z0, P.x0, P.z1);
  // пешеход и стрелки
  const walker: Draw = (x, w, h) => {
    x.fillStyle = x.strokeStyle = INK.paper;
    x.lineCap = x.lineJoin = 'round';
    x.lineWidth = h * 0.09;
    x.beginPath();
    x.arc(w * 0.5, h * 0.13, h * 0.095, 0, 7);
    x.fill();
    const go = (...p: number[]) => {
      x.beginPath();
      for (let i = 0; i < p.length; i += 2) x.lineTo(p[i] * w, p[i + 1] * h);
      x.stroke();
    };
    go(0.5, 0.3, 0.47, 0.58, 0.63, 0.75, 0.66, 0.94);
    go(0.47, 0.58, 0.36, 0.76, 0.22, 0.92);
    go(0.24, 0.52, 0.32, 0.36, 0.5, 0.3, 0.66, 0.44, 0.8, 0.44);
  };
  for (const x of [-3.6, 6.4]) k.sign(0.62, 0.72, walker, [x, 0.006, 2.4], FLAT, { cut: true });
  // зебра опасной зоны
  const z = zebra(),
    b = DANGER,
    t = 0.13;
  flat(k, z, (b.x0 + b.x1) / 2, b.z1, b.x1 - b.x0 + t, t, Y);
  flat(k, z, (b.x0 + b.x1) / 2, b.z0, b.x1 - b.x0 + t, t, Y);
  flat(k, z, b.x0, (b.z0 + b.z1) / 2, t, b.z1 - b.z0 - t, Y);
  flat(k, z, b.x1, (b.z0 + b.z1) / 2, t, b.z1 - b.z0 - t, Y);
  // зоны: уголки, как в размеченных по 5S цехах, и подпись со стороны зрителя
  const zone = (x0: number, z0: number, x1: number, z1: number, m: Mat = 'deep') => {
      const l = Math.min(0.5, (x1 - x0) / 3, (z1 - z0) / 3),
        w = 0.05;
      for (const [x, sx] of [
        [x0, 1],
        [x1, -1],
      ])
        for (const [zz, sz] of [
          [z0, 1],
          [z1, -1],
        ]) {
          flat(k, m, x + (sx * l) / 2, zz, l, w, Y);
          flat(k, m, x, zz + sz * (l / 2 + w / 2), w, l - w, Y);
        }
    },
    label = (text: string, x: number, zz: number, w: number, n?: number, small?: string, h = 0.4) =>
      k.sign(w, h, zoneText(text, n, small), [x, 0.006, zz], FLAT, { cut: true, ppm: 200 });
  const [rx, , rz] = AT.rack,
    [sx, , sz] = AT.scrap;
  zone(rx - 1.95, rz - 1.25, rx + 1.95, rz + 1.25);
  label('МЕТАЛЛ', rx + 0.35, rz + 1.62, 1.7, 2);
  zone(sx - 1.75, sz - 0.98, sx + 1.75, sz + 0.98, 'vermil');
  label('ЛОМ', sx, sz + 1.3, 0.9);
  label('ЛАЗЕР', MACHINE.cabin.x + 0.1, 1.05, 1.45, 3);
  label('СТОЛ ЕЗДИТ, ОТОЙДИТЕ', MACHINE.out[0] + 0.05, 0.98, 2.2, undefined, undefined, 0.26);
  const south = (at: V3, w: number, d: number, text: string, n: number, lw: number) => {
    zone(at[0] - w / 2, at[2] - d / 2, at[0] + w / 2, at[2] + d / 2);
    label(text, at[0], at[2] + d / 2 + 0.34, lw, n);
  };
  south(AT.sort, 3.3, 1.95, 'РАЗБОРКА', 4, 1.9);
  south(AT.deburr, 2.9, 1.9, 'ШЛИФОВКА', 5, 1.95);
  south(AT.qc, 2.6, 1.7, 'КОНТРОЛЬ', 6, 1.85);
  south(AT.pack, 2.4, 1.6, 'УПАКОВКА', 7, 1.85);
  label('ОТГРУЗКА', GATE.x, 3.2, 1.85, 8);
  zone(AT.oxygen[0] - 0.95, -7.2, AT.nitrogen[0] + 0.7, -5.75, 'yellow');
  label('ГАЗЫ', (AT.oxygen[0] + AT.nitrogen[0]) / 2 - 0.1, -5.42, 1.0);
  // линия у щитовой: к шкафу не подходить с тележками
  flat(k, z, AT.cabinet[0], -6.05, 1.5, 0.1, Y);
  // путь ящиков к воротам
  for (const x of [GATE.x - 0.92, GATE.x + 0.92]) flat(k, z, x, (HALL.z0 + 2.6) / 2, 0.09, 2.6 - HALL.z0, Y);
}

/** Потёртости, следы погрузчика и мягкие тени под крупными вещами: одна полупрозрачная картинка на весь пол. */
function dirt(k: Kit) {
  const S = 1024 / W,
    H = Math.round(D * S),
    X = (v: number) => (v - HALL.x0) * S,
    Z = (v: number) => (v - HALL.z0) * S,
    tex = canvasTex(1024, H, x => {
      const r = rng(24);
      // светлые натоптанные места и тёмные пятна
      for (let i = 0; i < 46; i++) {
        const cx = r() * 1024,
          cz = Z(-3 + r() * 10),
          q = 14 + r() * 46,
          g = x.createRadialGradient(cx, cz, 0, cx, cz, q);
        const c = i % 3 ? '235,240,228' : '40,46,38';
        g.addColorStop(0, `rgba(${c},.1)`);
        g.addColorStop(1, `rgba(${c},0)`);
        x.fillStyle = g;
        x.fillRect(cx - q, cz - q, q * 2, q * 2);
      }
      x.lineCap = 'round';
      for (let i = 0; i < 90; i++) {
        x.strokeStyle = i % 2 ? `rgba(35,40,34,${0.05 + r() * 0.09})` : `rgba(240,240,228,${0.06 + r() * 0.12})`;
        x.lineWidth = 0.6 + r() * 1.2;
        const cx = r() * 1024,
          cz = Z(-2.6 + r() * 9.8),
          a = (r() - 0.5) * 1.2,
          l = 6 + r() * 34;
        x.beginPath();
        x.moveTo(cx, cz);
        x.quadraticCurveTo(cx + l * 0.5, cz + a * l * 0.3, cx + l, cz + a * l);
        x.stroke();
      }
      // следы шин: от стеллажа вдоль южного края и разворот
      const track = (pts: [number, number][], o: number) => {
        for (const s of [-0.36, 0.36]) {
          x.strokeStyle = `rgba(28,32,28,${o})`;
          x.lineWidth = 0.13 * S;
          x.lineCap = 'butt';
          x.beginPath();
          pts.forEach(([a, b], i) => {
            const n = pts[Math.min(pts.length - 1, i + 1)],
              p = pts[Math.max(0, i - 1)],
              l = Math.hypot(n[0] - p[0], n[1] - p[1]) || 1,
              px = X(a - ((n[1] - p[1]) / l) * s),
              pz = Z(b + ((n[0] - p[0]) / l) * s);
            i ? x.lineTo(px, pz) : x.moveTo(px, pz);
          });
          x.stroke();
        }
      };
      const arc = (cx: number, cz: number, q: number, a: number, b: number) =>
        Array.from({ length: 15 }, (_, i): [number, number] => {
          const w = a + ((b - a) * i) / 14;
          return [cx + Math.cos(w) * q, cz + Math.sin(w) * q];
        });
      track([[12.4, 6.55], [4, 6.5], [-3, 6.6], [-7.2, 6.45], ...arc(-7.2, 4.85, 1.6, Math.PI / 2, Math.PI), [-8.8, 3], [-8.9, 1.2]], 0.13);
      track([...arc(-5.6, 4.1, 2.5, 2.2, 0.9), [-1.5, 6.8], [3, 6.9]], 0.08);
      // тени: приём с shadowBlur работает и в iOS Safari, ctx.filter — нет
      const ao = (x0: number, z0: number, x1: number, z1: number, blur = 0.45, o = 0.36) => {
        x.save();
        x.shadowColor = `rgba(20,30,26,${o})`;
        x.shadowBlur = blur * S;
        x.shadowOffsetX = 4000;
        x.fillStyle = '#000';
        x.fillRect(X(x0) - 4000, Z(z0), (x1 - x0) * S, (z1 - z0) * S);
        x.restore();
      };
      const at = (p: readonly [number, number, number], w: number, d: number, blur?: number, o?: number) =>
        ao(p[0] - w / 2, p[2] - d / 2, p[0] + w / 2, p[2] + d / 2, blur, o);
      const c = MACHINE.cabin;
      ao(c.x - c.w / 2, c.z - c.d / 2, c.x + c.w / 2, c.z + c.d / 2, 0.55, 0.45);
      at(MACHINE.out, 3.3, 1.8, 0.4, 0.4);
      at(AT.rack, 3.3, 1.9, 0.4, 0.36);
      at(AT.scrap, 3, 1.5, 0.4, 0.4);
      at([CRANE.x, 0, CRANE.z], 0.5, 0.5, 0.35);
      at(AT.console, 0.9, 0.5, 0.35);
      at(AT.filter, 1.5, 1.3);
      at(AT.compressor, 2, 1);
      at(AT.oxygen, 1.5, 0.6);
      at(AT.nitrogen, 0.9, 0.9);
      at(AT.cabinet, 1.2, 0.6);
      at(AT.source, 1.3, 0.9);
      at(AT.chiller, 1.2, 0.9);
      at(AT.service, 1.8, 0.8, 0.4, 0.29);
      at(AT.sort, 2.6, 1.3, 0.4, 0.25);
      at(AT.deburr, 2.2, 1.3, 0.4, 0.4);
      at(AT.qc, 1.9, 0.95, 0.4, 0.29);
      at(AT.pack, 1.6, 0.8, 0.4, 0.29);
      ao(10.45, HALL.z0, 11.95, 2.6, 0.4, 0.32);
      ao(HALL.x0, HALL.z0 - 1, HALL.x1, HALL.z0 + 0.06, 0.9, 0.5);
      ao(HALL.x0 - 1, HALL.z0, HALL.x0 + 0.06, HALL.z1, 0.9, 0.5);
    });
  const m = new THREE.MeshLambertMaterial({ name: 'floorDirt', map: tex, transparent: true, depthWrite: false });
  const geo: THREE.BufferGeometry[] = TILES.map(([a, b, c, d]) => {
    const g = new THREE.PlaneGeometry(c - a, d - b).rotateX(-Math.PI / 2).translate((a + c) / 2, 0.008, (b + d) / 2),
      p = g.attributes.position,
      u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) - HALL.x0) / W, 1 - (p.getZ(i) - HALL.z0) / D);
    return g;
  });
  const g = merge(geo),
    o = new THREE.Mesh(g, m);
  o.renderOrder = -1;
  o.name = 'floorDirt';
  k.root.add(o);
}
function merge(list: THREE.BufferGeometry[]) {
  const P: number[] = [],
    U: number[] = [];
  for (const q of list) {
    const g = q.toNonIndexed();
    P.push(...g.attributes.position.array);
    U.push(...g.attributes.uv.array);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.computeVertexNormals();
  return g;
}
