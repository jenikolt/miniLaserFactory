// Ворота отгрузки: рама, рулонная штора, полосовая завеса, табло и сигнальные лампы.
// Для аниматора: ctx.scene.userData.gate = { shutter, strips, set(k), push(k) }.
//   set(k) — штора 0 закрыта … 1 открыта (мгновенно; для плавности звать из tween); push(k) — завесу отталкивает ящик, k −1…1 (минус — на улицу).
import * as THREE from 'three';
import { clamp, damp, tween } from '../core/anim';
import { GATE, type V3 } from '../core/layout';
import type { Ctx } from '../core/types';
import { boxGeo, INK, Kit } from './kit';
import { zebra } from './surfaces';

export interface GateApi {
  shutter: THREE.Object3D;
  strips: THREE.Object3D;
  k: number;
  set(k: number): void;
  push(k: number): void;
}
export function buildGate(ctx: Ctx) {
  const k = new Kit(ctx, ctx.group('ship')),
    { x, w, h, z } = GATE,
    half = w / 2;
  // рама закрывает слои стены в проёме
  for (const s of [-1, 1]) {
    k.box('dark', [0.12, h + 0.06, 0.4], [x + s * (half + 0.01), 0, z - 0.14], { r: 0.012 });
    k.box(zebra(), [0.1, 1.2, 0.03], [x + s * (half + 0.012), 0.02, z + 0.068], { r: 0.008 });
    k.box('zinc', [0.05, h, 0.09], [x + s * (half - 0.07), 0, z - 0.17]); // направляющие шторы
    // отбойные столбики
    k.cyl('yellow', [0.07, 0.07, 0.72], [x + s * (half + 0.3), 0, z + 0.34], { r: 0.03 });
    k.cyl('dark', [0.072, 0.072, 0.09], [x + s * (half + 0.3), 0.42, z + 0.34], { cast: false });
    k.cyl('dark', [0.1, 0.1, 0.016], [x + s * (half + 0.3), 0, z + 0.34], { cast: false });
  }
  k.box('dark', [w + 0.14, 0.1, 0.4], [x, h - 0.01, z - 0.14], { r: 0.012 });
  k.box('zinc', [w, 0.012, 0.46], [x, 0.001, z - 0.13], { cast: false }); // порог
  // короб шторы, привод
  k.box('ivory', [w + 0.34, 0.34, 0.34], [x, h + 0.07, z + 0.16], { r: 0.05 });
  k.box('vermil', [w + 0.345, 0.05, 0.345], [x, h + 0.12, z + 0.16], { r: 0.012, cast: false });
  k.cyl('dark', [0.1, 0.1, 0.24], [x + half + 0.16, h + 0.24, z + 0.17], { axis: 'x', r: 0.02 });
  k.box('ivory', [0.15, 0.24, 0.07], [x - half - 0.24, 1.25, z + 0.036], { r: 0.015 });
  for (const [i, m] of (['glowGreen', 'glowRed', 'glowYellow'] as const).entries())
    k.cyl(m, [0.022, 0.022, 0.016, 12], [x - half - 0.24, 1.43 - i * 0.065, z + 0.07], { axis: 'z', cast: false });

  // штора: рейки в одном InstancedMesh, поднятые выше короба прячутся
  const N = 20,
    H = h / N,
    shutter = k.group([x, 0, z - 0.17], [0, 0, 0], true),
    sk = new Kit(ctx, shutter),
    slats = sk.many(
      'ivory',
      boxGeo(w - 0.12, H - 0.008, 0.035, 0.014),
      Array.from({ length: N }, () => ({ p: [0, 0, 0] as V3 })),
    ),
    bar = sk.box('vermil', [w - 0.12, 0.07, 0.055], [0, 0, 0], { r: 0.012 }),
    m = new THREE.Matrix4();
  slats.frustumCulled = false;
  const api: GateApi = {
    shutter,
    strips: null!,
    k: -1,
    set(q) {
      q = clamp(q, 0, 1);
      if (q === api.k) return;
      api.k = q;
      const up = q * (h - 0.02);
      for (let i = 0; i < N; i++) {
        const y = up + (i + 0.5) * H;
        m.makeTranslation(0, y, 0);
        if (y > h) m.scale(new THREE.Vector3(0, 0, 0));
        slats.setMatrixAt(i, m);
      }
      slats.instanceMatrix.needsUpdate = true;
      slats.visible = q < 0.99;
      bar.position.y = up + 0.035;
      ctx.shadowsDirty();
    },
    push(q) {
      push = clamp(q, -1, 1);
      hold = 0.12;
    },
  };
  // полосовая завеса: над рольгангом полосы короче
  const S = 8,
    pvc = new THREE.MeshStandardMaterial({
      name: 'pvc',
      color: 0xf0d48a,
      transparent: true,
      opacity: 0.42,
      roughness: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    strips = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1, 1, 1).translate(0, -0.5, 0), pvc, S),
    ang = new Float32Array(S),
    step = (w - 0.06) / S,
    o = new THREE.Object3D();
  strips.position.set(x, h - 0.02, z - 0.03);
  strips.userData.dynamic = true;
  strips.frustumCulled = false;
  k.root.add(strips);
  api.strips = strips;
  k.box('zinc', [w - 0.02, 0.05, 0.05], [x, h - 0.05, z - 0.03], { cast: false });
  let push = 0,
    hold = 0,
    live = 1;
  const lay = (t: number) => {
    for (let i = 0; i < S; i++) {
      const u = -w / 2 + 0.03 + step * (i + 0.5),
        long = Math.abs(u) > 0.76 ? h - 0.12 : h - 0.74;
      o.position.set(u, 0, i % 2 ? 0.008 : -0.008);
      o.rotation.x = ang[i] + Math.sin(t * 1.3 + i * 0.9) * 0.012 * live;
      o.scale.set(step + 0.035, long, 1);
      o.updateMatrix();
      strips.setMatrixAt(i, o.matrix);
    }
    strips.instanceMatrix.needsUpdate = true;
  };
  lay(0);
  api.set(1);
  ctx.scene.userData.gate = api;

  // табло и вывеска
  k.box('dark', [1.7, 0.4, 0.09], [x, 3.12, z + 0.05], { r: 0.02 });
  k.sign(1.62, 0.32, ['ОТГРУЗКА', { bg: '#1c2422', fg: '#ffc83c', size: 0.86 }], [x, 3.32, z + 0.0975], undefined, { glow: true });
  let busy = false;
  ctx.taps.add({
    id: 'w:gate',
    obj: k.hit([w + 0.3, h + 0.6, 0.3], [x, h / 2 + 0.3, z + 0.02]),
    label: 'Ворота',
    say: 'Завеса держит тепло: ящики проходят, сквозняк нет.',
    async onTap() {
      push = -0.35;
      hold = 0.1;
      if (busy) return;
      busy = true;
      ctx.audio.play('gate', { pos: shutter.position });
      const a = api.k;
      await tween(1.3, q => api.set(a + (0.45 - a) * q));
      await tween(1.3, q => api.set(0.45 + 0.55 * q));
      busy = false;
    },
  });
  return (dt: number, t: number) => {
    hold = Math.max(0, hold - dt);
    let far = false;
    for (let i = 0; i < S; i++) {
      const to = hold > 0 ? push * (0.75 + 0.25 * Math.cos(i * 1.7)) : 0;
      ang[i] = damp(ang[i], to, hold > 0 ? 9 : 2.2 + (i % 3) * 0.5, dt);
      if (Math.abs(ang[i]) > 0.002) far = true;
    }
    const p = ctx.rig.pose;
    if (far || p === 'ship' || p === 'home' || p === 'title') lay(t);
  };
}
