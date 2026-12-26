// Свои материалы здания, которых нет в библиотеке художника: зебра, утеплитель в срезе стены, рифлёный лист. Развёртка в метрах.
import * as THREE from 'three';
import { rng } from '../core/anim';
import { canvasTex, INK, type Draw } from './kit';
const made = new Map<string, THREE.MeshStandardMaterial>();
/** size — сколько метров занимает один повтор рисунка. */
function tiled(name: string, px: number, size: number, draw: Draw, o: THREE.MeshStandardMaterialParameters, bump = 0) {
  let m = made.get(name);
  if (!m) {
    const map = canvasTex(px, px, draw, { repeat: [1 / size, 1 / size] });
    made.set(name, (m = new THREE.MeshStandardMaterial({ name, map, ...o })));
    if (bump) {
      m.bumpMap = map;
      m.bumpScale = bump;
    }
  }
  return m;
}
/** Чёрно-жёлтая зебра под 45°: полосы на полу, кромки ворот, основания колонн. */
export const zebra = () =>
  tiled(
    'zebra',
    128,
    0.28,
    (x, w) => {
      x.fillStyle = INK.yellow;
      x.fillRect(0, 0, w, w);
      x.fillStyle = INK.dark;
      for (const s of [-w, 0, w]) {
        x.beginPath();
        x.moveTo(s, 0);
        x.lineTo(s + w / 2, 0);
        x.lineTo(s + w * 1.5, w);
        x.lineTo(s + w, w);
        x.fill();
      }
    },
    { roughness: 0.6 },
  );
/** Минеральная вата в срезе стены. */
export const wool = () =>
  tiled(
    'wool',
    256,
    0.6,
    (x, w) => {
      const r = rng(5);
      x.fillStyle = '#e2bd62';
      x.fillRect(0, 0, w, w);
      for (let i = 0; i < 260; i++) {
        const a = r() * w,
          b = r() * w,
          l = 14 + r() * 40;
        x.strokeStyle = ['rgba(255,232,160,.5)', 'rgba(170,116,32,.35)', 'rgba(255,246,205,.4)'][i % 3];
        x.lineWidth = 1 + r() * 2.5;
        for (const dx of [-w, 0, w])
          for (const dy of [-w, 0, w]) {
            x.beginPath();
            x.moveTo(a + dx, b + dy);
            x.quadraticCurveTo(a + dx + l / 2, b + dy + 16 * (i % 2 ? 1 : -1), a + dx + l, b + dy);
            x.stroke();
          }
      }
    },
    { roughness: 1 },
  );
/** Рифлёный стальной лист («чечевица»). */
export const tread = () =>
  tiled(
    'tread',
    128,
    0.16,
    (x, w) => {
      x.fillStyle = '#8e969a';
      x.fillRect(0, 0, w, w);
      x.lineCap = 'round';
      for (const [cx, cy, a] of [
        [w / 4, w / 4, 1],
        [(w * 3) / 4, (w * 3) / 4, 1],
        [(w * 3) / 4, w / 4, -1],
        [w / 4, (w * 3) / 4, -1],
      ]) {
        x.strokeStyle = '#d5dadc';
        x.lineWidth = 11;
        x.beginPath();
        x.moveTo(cx - 17, cy - 17 * a);
        x.lineTo(cx + 17, cy + 17 * a);
        x.stroke();
      }
    },
    { roughness: 0.42, metalness: 0.55 },
    1.2,
  );
