// Музейный зал разрезов: тёмный пол, четыре подставки, мягкий полукруглый задник, который переезжает к текущему экспонату.
import * as THREE from 'three';
import { EXHIBIT, EXHIBIT_AT, type ExhibitId, type PoseId } from '../core/layout';
import type { Ctx } from '../core/types';
import { canvasTex, Kit } from './kit';

/** Размер верха подставки. Голова стоит на круглой. Пол зала ниже верха на STAND_H. */
export const STAND_SIZE: Record<ExhibitId, [number, number]> = { source: [5, 2.2], head: [2.2, 2.2], cut: [3.2, 2], motion: [4.2, 2.4] };
export const STAND_H = 0.95;
const POSE: Partial<Record<PoseId, ExhibitId>> = { xSource: 'source', xHead: 'head', xCut: 'cut', xMotion: 'motion' };

export function buildMuseum(ctx: Ctx) {
  const k = new Kit(ctx, ctx.group('exhibit')),
    y0 = EXHIBIT.y - STAND_H;
  for (const id of Object.keys(EXHIBIT_AT) as ExhibitId[]) {
    const [x, y, z] = EXHIBIT_AT[id],
      [w, d] = STAND_SIZE[id];
    if (id === 'head') {
      const r = w / 2;
      k.cyl('dark', [r - 0.16, r - 0.16, 0.09, 56], [x, y0, z]);
      k.cyl('deep', [r - 0.09, r - 0.09, STAND_H - 0.2, 56], [x, y0 + 0.09, z], { r: 0.03 });
      k.cyl('brass', [r + 0.012, r + 0.012, 0.03, 64], [x, y - 0.115, z]);
      k.cyl('wood', [r, r, 0.085, 64], [x, y - 0.085, z], { r: 0.022 });
      k.ring('brass', r - 0.16, 0.007, [x, y, z], { rot: [Math.PI / 2, 0, 0], cast: false, seg: 72 });
    } else {
      k.box('dark', [w - 0.32, 0.09, d - 0.32], [x, y0, z]);
      k.box('deep', [w - 0.18, STAND_H - 0.2, d - 0.18], [x, y0 + 0.09, z], { r: 0.04 });
      k.box('brass', [w + 0.024, 0.03, d + 0.024], [x, y - 0.115, z], { r: 0.012 });
      k.box('wood', [w, 0.085, d], [x, y - 0.085, z], { r: 0.024 });
      // латунная жилка по верху
      const a = w - 0.26,
        b = d - 0.26;
      for (const s of [-1, 1]) {
        k.box('brass', [a, 0.006, 0.014], [x, y - 0.002, z + (s * b) / 2], { cast: false });
        k.box('brass', [0.014, 0.006, b], [x + (s * a) / 2, y - 0.002, z], { cast: false });
      }
      // филёнки спереди и сзади
      const n = Math.round((w - 0.4) / 1.1),
        pw = (w - 0.4) / n;
      for (let i = 0; i < n; i++)
        for (const s of [-1, 1])
          k.box('green', [pw - 0.12, STAND_H - 0.44, 0.02], [x - (w - 0.4) / 2 + pw * (i + 0.5), y0 + 0.2, z + s * (d / 2 - 0.088)], {
            r: 0.01,
            cast: false,
          });
    }
  }
  // пол и задник — одна чаша с плавным переходом: линии горизонта нет
  const R = 5.7,
    c = 1.5,
    prof: THREE.Vector2[] = [new THREE.Vector2(0.001, 0), new THREE.Vector2(R - c, 0)];
  for (let i = 1; i <= 10; i++) {
    const a = (i / 10) * (Math.PI / 2);
    prof.push(new THREE.Vector2(R - c + Math.sin(a) * c, c - Math.cos(a) * c));
  }
  prof.push(new THREE.Vector2(R, 4.6));
  const tex = canvasTex(256, 256, (x, w, h) => {
      const g = x.createLinearGradient(0, h, 0, 0);
      g.addColorStop(0, '#0e1715');
      g.addColorStop(0.34, '#1d322c');
      g.addColorStop(0.62, '#2f4f45');
      g.addColorStop(1, '#0d1614');
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      // к краям темнее
      const e = x.createLinearGradient(0, 0, w, 0);
      e.addColorStop(0, 'rgba(6,11,10,1)');
      e.addColorStop(0.3, 'rgba(6,11,10,0)');
      e.addColorStop(0.7, 'rgba(6,11,10,0)');
      e.addColorStop(1, 'rgba(6,11,10,1)');
      x.fillStyle = e;
      x.fillRect(0, 0, w, h);
    }),
    back = new THREE.Mesh(
      new THREE.LatheGeometry(prof.slice(1), 64, 0, Math.PI * 1.06),
      new THREE.MeshBasicMaterial({ name: 'cyclorama', map: tex, side: THREE.DoubleSide }),
    );
  // середина дуги — напротив среднего азимута камеры
  back.rotation.y = Math.PI - (Math.PI * 1.06) / 2 + 0.32;
  back.position.set(0, y0 - 0.002, 0);
  back.userData.dynamic = true;
  k.root.add(back);
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(60, 48).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ name: 'museumFloor', color: 0x16211e, roughness: 0.38, metalness: 0.1 }),
  );
  floor.position.set(6, y0 - 0.004, 0);
  floor.receiveShadow = true;
  k.root.add(floor);
  let at: ExhibitId | null = null;
  return () => {
    const id = POSE[ctx.rig.pose];
    if (!id || id === at) return;
    at = id;
    back.position.x = EXHIBIT_AT[id][0];
  };
}
