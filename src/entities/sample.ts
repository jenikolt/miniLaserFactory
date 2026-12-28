// Деталь на плите ОТК: кромка показывает результат реза — штрихи, нагар, грат.
import * as THREE from 'three';
import { AT } from '../core/layout';
import { rng } from '../core/anim';
import type { Ctx, SheetSpec } from '../core/types';
import type { CutResult, Shape } from '../game/schema';
import { dyn } from './kit';
import { partGeometry, thick } from './plate';
import { TEMPER, temperWidth } from './seam';
export class Sample {
  private g = dyn(new THREE.Group());
  private edge: THREE.MeshStandardMaterial;
  private tint = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    name: 'heat-tint',
  });
  private cv = document.createElement('canvas');
  private tex: THREE.CanvasTexture;
  constructor(
    private ctx: Ctx,
    parent: THREE.Object3D,
  ) {
    this.cv.width = 256;
    this.cv.height = 64;
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.wrapS = this.tex.wrapT = THREE.RepeatWrapping;
    this.edge = new THREE.MeshStandardMaterial({ map: this.tex, roughness: 0.42, metalness: 0.55, name: 'cut-edge' });
    this.g.position.set(AT.qc[0], AT.qc[1] + 0.002, AT.qc[2]);
    parent.add(this.g);
  }
  /** Поверхность плиты: уточняется, когда декоратор поставил стол. */
  level(y: number) {
    this.g.position.y = y + 0.002;
  }
  show(o: { shape: Shape; spec: SheetSpec; result: CutResult } | null) {
    for (const c of [...this.g.children]) {
      c.removeFromParent();
      (c as THREE.Mesh).geometry?.dispose();
      // матрицы капель грата — свой буфер; материалы и холст кромки служат следующей детали
      (c as THREE.InstancedMesh).isInstancedMesh && (c as THREE.InstancedMesh).dispose();
    }
    if (!o) return;
    const d = thick(o.spec.t),
      r = o.result;
    this.paint(r, d);
    const m = new THREE.Mesh(partGeometry(o.shape, d), [this.ctx.mats.sheet(o.spec.mat), this.edge]);
    m.rotation.x = -Math.PI / 2;
    m.castShadow = m.receiveShadow = true;
    this.g.add(m, this.halo(o.shape, d, r));
    if (r.dross > 0.12) this.g.add(this.beads(o.shape, r.dross));
  }
  /** Штрихи на стенке реза: чем быстрее вели, тем сильнее загнуты. */
  private paint(r: CutResult, d: number) {
    const x = this.cv.getContext('2d')!,
      n = rng(7),
      dark = r.ox * 0.55 + r.heat * 0.2;
    const base = Math.round(214 - dark * 150);
    x.fillStyle = `rgb(${base},${Math.round(base * (1 - r.ox * 0.08))},${Math.round(base * (1 - r.ox * 0.2))})`;
    x.fillRect(0, 0, 256, 64);
    for (let i = 0; i < 64; i++) {
      const k = 0.1 + n() * 0.3 * (0.5 + r.lag),
        px = i * 4 + n() * 2;
      x.strokeStyle = n() > 0.5 ? `rgba(20,16,14,${k})` : `rgba(255,250,240,${k * 0.7})`;
      x.lineWidth = 1 + n() * 1.4;
      x.beginPath();
      x.moveTo(px, 0);
      x.quadraticCurveTo(px + r.lag * 6, 30, px + r.lag * 34, 64);
      x.stroke();
    }
    this.tex.repeat.set(1 / 0.09, 1 / d);
    this.tex.needsUpdate = true;
  }
  /** Цвета побежалости у верхней кромки. */
  private halo(s: Shape, d: number, r: CutResult) {
    const P: number[] = [],
      C: number[] = [],
      I: number[] = [],
      t = { burn: r.heat, heat: r.heat, ox: r.ox },
      W = temperWidth(t) * 1.15,
      k = 0.3 + 0.5 * Math.max(r.heat, r.ox),
      // от кромки к чистому металлу; под кислородом у самой кромки тёмная окалина
      dark = (c: number, a: number) => c + (0.033 - c) * r.ox * a,
      row = [
        [0, ...TEMPER[3].map(c => dark(c, 0.8)), k],
        [0.28, ...TEMPER[2].map(c => dark(c, 0.55)), k],
        [0.58, ...TEMPER[1], k * 0.85],
        [1, ...TEMPER[0], 0],
      ],
      N = row.length;
    for (const ring of [s.outline, ...s.holes]) {
      const n = ring.length,
        b = P.length / 3,
        hole = ring !== s.outline;
      let A = 0;
      for (let i = 0; i < n; i++) A += ring[i][0] * ring[(i + 1) % n][1] - ring[(i + 1) % n][0] * ring[i][1];
      const side = (A > 0 ? 1 : -1) * (hole ? -1 : 1);
      for (let i = 0; i <= n; i++) {
        const p = ring[i % n],
          a = ring[(i + n - 1) % n],
          c = ring[(i + 1) % n],
          l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1,
          nx = (-(c[1] - a[1]) / l) * side,
          ny = ((c[0] - a[0]) / l) * side;
        for (const [u, cr, cg, cb, al] of row) {
          P.push(p[0] + nx * W * u, d + 0.0008, -(p[1] + ny * W * u));
          C.push(cr, cg, cb, al);
        }
        if (i < n)
          for (let j = 0; j < N - 1; j++) {
            const q = b + i * N + j;
            I.push(q, q + 1, q + N, q + N, q + 1, q + N + 1);
          }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4));
    g.setIndex(I);
    const m = new THREE.Mesh(g, this.tint);
    m.renderOrder = 3;
    return m;
  }
  /** Капли грата у нижней кромки. */
  private beads(s: Shape, k: number) {
    const r = rng(3),
      at: [number, number, number][] = [];
    for (const ring of [s.outline, ...s.holes])
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i],
          b = ring[(i + 1) % ring.length],
          n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.012);
        for (let j = 0; j < n; j++)
          if (r() < k * 0.8) at.push([a[0] + ((b[0] - a[0]) * j) / n, -(a[1] + ((b[1] - a[1]) * j) / n), 0.002 + r() * 0.0055 * (0.4 + k)]);
      }
    const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), this.ctx.mats.get('iron'), Math.max(1, at.length)),
      M = new THREE.Matrix4();
    at.forEach(([x, z, q], i) => m.setMatrixAt(i, M.makeScale(q, q, q).setPosition(x, q * 0.6, z)));
    m.count = at.length;
    m.castShadow = true;
    m.frustumCulled = false;
    return m;
  }
  private beltMat: THREE.MeshStandardMaterial | null = null;
  /** Лента станка бежит: сдвиг рисунка на своей копии материала. */
  belt(o: THREE.Object3D, t: number, k: number) {
    if (!this.beltMat) {
      o.traverse(q => {
        const m = q as THREE.Mesh;
        if (!m.isMesh || this.beltMat) return;
        this.beltMat = (m.material as THREE.MeshStandardMaterial).clone();
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const x = c.getContext('2d')!;
        x.fillStyle = '#8d8d8d';
        x.fillRect(0, 0, 64, 64);
        x.fillStyle = '#5d5d5d';
        for (let i = 0; i < 4; i++) x.fillRect(i * 16, 0, 5, 64);
        const T = new THREE.CanvasTexture(c);
        T.wrapS = T.wrapT = THREE.RepeatWrapping;
        T.repeat.set(4, 1);
        this.beltMat.map = T;
        m.material = this.beltMat;
      });
      if (!this.beltMat) return;
    }
    if (k > 0.05 && this.beltMat?.map) this.beltMat.map.offset.x = -(t * 5) % 1;
  }
}
