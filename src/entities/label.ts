// Короткие надписи на подвижных предметах: ящик заказа, погрузчик.
import * as THREE from 'three';
import { dyn } from './kit';
const FONT = '"Sofia Sans Condensed", "Arial Narrow", sans-serif';
export interface Label {
  mesh: THREE.Mesh;
  /** Первая строка крупнее, вторая мельче; длинная строка сжимается. */
  set(...rows: string[]): void;
}
export function label(w: number, h: number, bg: string, ink: string): Label {
  const cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = Math.round((512 * h) / w);
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const mesh = dyn(
    new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.8, name: 'entity-label' })),
  );
  let was = '';
  return {
    mesh,
    set(...rows) {
      if (rows.join() === was) return;
      was = rows.join();
      const x = cv.getContext('2d')!,
        H = cv.height;
      x.fillStyle = bg;
      x.fillRect(0, 0, 512, H);
      x.fillStyle = ink;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      const big = rows.length > 1 ? 0.44 : 0.72;
      rows.forEach((r, i) => {
        x.font = `${i ? 600 : 800} ${Math.round(H * (i ? 0.26 : big))}px ${FONT}`;
        x.fillText(r, 256, H * (rows.length > 1 ? (i ? 0.78 : 0.38) : 0.54), 470);
      });
      map.needsUpdate = true;
    },
  };
}
