// Следы жизни: потёртости, колея погрузчика и рохли, масло, стёртая краска разметки, мягкие тени под крупными вещами, потёки под окнами.
// Одна полупрозрачная картинка и одна сетка на весь пол и стены: новый след — это рисунок на холсте, а не новый слой.
import * as THREE from 'three';
import { rng } from '../core/anim';
import { AT, CRANE, HALL, MACHINE, WALKWAY } from '../core/layout';
import { TILES } from './base';
import { canvasTex, type Kit } from './kit';
import { WINDOWS_BACK, WINDOWS_LEFT } from './walls';
type P2 = [number, number];
const W = HALL.x1 - HALL.x0,
  D = HALL.z1 - HALL.z0,
  S = 1024 / W,
  FLOOR = Math.round(D * S),
  /** Полоса потёков в нижней части холста: точек на метр, высота, просвет. */
  RUN = { s: 46, h: 104, gap: 8 } as const,
  H = FLOOR + RUN.gap + RUN.h,
  X = (v: number) => (v - HALL.x0) * S,
  Z = (v: number) => (v - HALL.z0) * S;

/** Колея: пунктир шины, местами пропадает; лево и право идут вместе, но рвутся по-своему. */
function tracks(x: CanvasRenderingContext2D, pts: P2[], half: number, tyre: number, o: number, seed: number) {
  const r = rng(seed),
    step = 0.09,
    line: P2[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [a, b] = [pts[i], pts[i + 1]],
      n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let j = 0; j < n; j++) line.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
  }
  for (const s of [-1, 1]) {
    let left = 0,
      goal = 0,
      k = 0;
    for (let i = 1; i + 1 < line.length; i++) {
      if (left-- <= 0) {
        left = 6 + r() * 16;
        goal = r() < 0.2 ? 0 : 0.4 + r() * 0.6;
      }
      // след набирает и теряет силу плавно
      k += (goal - k) * 0.3;
      if (k < 0.04) continue;
      const [ax, az] = line[i - 1],
        [bx, bz] = line[i + 1],
        yaw = Math.atan2(bz - az, bx - ax);
      x.save();
      x.translate(X(line[i][0] - Math.sin(yaw) * s * half), Z(line[i][1] + Math.cos(yaw) * s * half));
      x.rotate(yaw);
      x.fillStyle = `rgba(30,33,30,${o * k * 0.75})`;
      x.fillRect((-step / 2) * S, (-tyre / 2) * S, step * S, tyre * S);
      x.fillStyle = `rgba(30,33,30,${o * k * 0.3})`;
      x.fillRect((-step / 4) * S, (-tyre / 2) * S, (step / 2) * S, tyre * S);
      x.restore();
    }
  }
}
/** Масляное пятно: тёмная середина, растёкшийся край, пара капель рядом. */
function oil(x: CanvasRenderingContext2D, cx: number, cz: number, q: number, seed: number) {
  const r = rng(seed),
    drop = (a: number, b: number, w: number, o: number) => {
      const g = x.createRadialGradient(X(a), Z(b), 0, X(a), Z(b), w * S);
      g.addColorStop(0, `rgba(38,32,22,${o})`);
      g.addColorStop(0.7, `rgba(46,39,26,${o * 0.72})`);
      g.addColorStop(1, 'rgba(60,52,36,0)');
      x.fillStyle = g;
      x.fillRect(X(a - w), Z(b - w), w * 2 * S, w * 2 * S);
    };
  for (let i = 0; i < 5; i++) drop(cx + (r() - 0.5) * q * 1.1, cz + (r() - 0.5) * q * 0.8, q * (0.45 + r() * 0.4), 0.16);
  for (let i = 0; i < 3; i++) drop(cx + (r() - 0.5) * q * 4, cz + (r() - 0.5) * q * 3, 0.03 + r() * 0.03, 0.4);
}
/** Стёртая краска: сквозь полосу от (x0, z0) до (x1, z1) проступает пол, к середине участка сильнее. */
function worn(x: CanvasRenderingContext2D, x0: number, z0: number, x1: number, z1: number, seed: number, w = 0.075) {
  const r = rng(seed),
    l = Math.hypot(x1 - x0, z1 - z0),
    side = x0 === x1;
  for (let i = 0; i < l * 34; i++) {
    const t = (r() + r()) / 2,
      e = (r() < 0.5 ? -1 : 1) * w * (0.2 + r() * 0.34),
      a = x0 + (x1 - x0) * t + (side ? e : 0),
      b = z0 + (z1 - z0) * t + (side ? 0 : e),
      long = 0.04 + r() * 0.1,
      thin = 0.02 + r() * 0.03;
    x.fillStyle = `rgba(150,161,146,${0.45 + r() * 0.4})`;
    x.fillRect(X(a), Z(b), (side ? thin : long) * S, (side ? long : thin) * S);
  }
}
export function dirt(k: Kit) {
  const tex = canvasTex(1024, H, x => {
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
    // погрузчик ездит вдоль южной кромки стеллажа и лома: у остановок шины шаркают сильнее
    const fz = 2.75;
    tracks(
      x,
      [
        [-10.2, fz],
        [-6.1, fz],
      ],
      0.41,
      0.15,
      0.34,
      3,
    );
    tracks(
      x,
      [
        [-10.25, fz + 0.03],
        [-9.0, fz - 0.02],
      ],
      0.4,
      0.13,
      0.3,
      11,
    );
    tracks(
      x,
      [
        [-7.1, fz - 0.03],
        [-5.7, fz + 0.02],
      ],
      0.41,
      0.14,
      0.3,
      17,
    );
    // рохля: от стоянки мимо поддонов вдоль южного края, ниже подписей участков
    const bend = (a: P2, b: P2, c: P2): P2[] =>
      Array.from({ length: 9 }, (_, i): P2 => {
        const t = i / 8,
          m = (q: 0 | 1) => (1 - t) ** 2 * a[q] + 2 * t * (1 - t) * b[q] + t * t * c[q];
        return [m(0), m(1)];
      });
    tracks(
      x,
      [...bend([12.25, 5.2], [11.6, 5.25], [10.6, 5.32]), ...bend([10.2, 5.4], [9.9, 6.2], [9.2, 6.2]), [2.6, 6.22], [-4.6, 6.2]],
      0.19,
      0.09,
      0.26,
      29,
    );
    tracks(x, bend([9.45, 6.5], [9.4, 6.2], [8.4, 6.16]), 0.19, 0.09, 0.24, 31);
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
    // масло: редко и только там, где ему есть откуда взяться
    oil(x, -9.75, 2.72, 0.24, 5);
    oil(x, -8.05, -5.62, 0.2, 7);
    oil(x, -6.05, 6.05, 0.2, 13);
    oil(x, -5.1, -0.55, 0.13, 19);
    oil(x, 2.75, 5.0, 0.15, 23);
    // краска стёрта там, где через неё ездят и ходят: тележка, оператор, погрузчик
    const { x0, z0, z1 } = WALKWAY;
    for (const [i, c] of [-2.6, 0, 3.66, 5, 8.5].entries()) worn(x, c - 0.6, z1, c + 0.6, z1, 40 + i);
    for (const [i, c] of [2.2, 3.55].entries()) worn(x, c - 0.6, z0, c + 0.6, z0, 50 + i);
    worn(x, x0, z0, x0, z1, 60);
    for (const s of [-8.1, -5.1]) worn(x, s - 0.25, 2.33, s + 0.25, 2.33, 70 + s, 0.05);
    runs(x);
  });
  const m = new THREE.MeshLambertMaterial({ name: 'floorDirt', map: tex, transparent: true, depthWrite: false });
  const geo: THREE.BufferGeometry[] = TILES.map(([a, b, c, d]) => {
    const g = new THREE.PlaneGeometry(c - a, d - b).rotateX(-Math.PI / 2).translate((a + c) / 2, 0.008, (b + d) / 2),
      p = g.attributes.position,
      u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) - HALL.x0) / W, 1 - Z(p.getZ(i)) / H);
    return g;
  });
  geo.push(...sills());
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
/** Окна подряд: место на стене и начало своего куска в полосе потёков. */
const PANES = (() => {
  let at = 0;
  return [...WINDOWS_BACK.map(q => ({ q, left: false })), ...WINDOWS_LEFT.map(q => ({ q, left: true }))].map(({ q, left }) => {
    const w = q.b - q.a,
      top = q.y0 - 0.03,
      p = { left, c: (q.a + q.b) / 2, w, top, h: Math.min(RUN.h / RUN.s, top - HALL.band - 0.04), u: at };
    at += w * RUN.s;
    return p;
  });
})();
/** Слабые потёки с подоконников: вода находит углы и стыки, между ними штукатурка чистая. */
function runs(x: CanvasRenderingContext2D) {
  const r = rng(91),
    y = FLOOR + RUN.gap;
  for (const p of PANES)
    for (const at of [0.03, 0.09, 0.3 + r() * 0.1, 0.62 + r() * 0.12, 0.93, 0.975]) {
      const w = (0.03 + r() * 0.06) * RUN.s,
        h = p.h * RUN.s * (0.35 + r() * 0.6),
        o = (at < 0.1 || at > 0.9 ? 0.42 : 0.24) * (0.7 + r() * 0.5),
        g = x.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, `rgba(98,88,66,${o})`);
      g.addColorStop(0.5, `rgba(98,88,66,${o * 0.6})`);
      g.addColorStop(1, 'rgba(98,88,66,0)');
      x.fillStyle = g;
      x.fillRect(p.u + at * p.w * RUN.s - w / 2, y, w, h);
      x.fillRect(p.u + at * p.w * RUN.s - w, y, w * 2, h * 0.6);
    }
}
/** Полоса стены под каждым окном. */
function sills() {
  return PANES.map(p => {
    const g = new THREE.PlaneGeometry(p.w, p.h),
      u = g.attributes.uv,
      v = 1 - (FLOOR + RUN.gap) / H;
    // левая стена смотрит на +X: её ось U идёт к −Z
    for (let i = 0; i < u.count; i++) u.setXY(i, (p.u + u.getX(i) * p.w * RUN.s) / 1024, v - ((1 - u.getY(i)) * p.h * RUN.s) / H);
    if (p.left) return g.rotateY(Math.PI / 2).translate(HALL.x0 + 0.004, p.top - p.h / 2, p.c);
    return g.translate(p.c, p.top - p.h / 2, HALL.z0 + 0.004);
  });
}
