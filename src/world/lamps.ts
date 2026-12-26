// Светильники: эмалевые плафоны на тросиках под концами ферм и на гнутых кронштейнах. От касания качаются.
import * as THREE from 'three';
import { HALL, type V3 } from '../core/layout';
import type { Ctx } from '../core/types';
import { Kit } from './kit';
import { COLS, TRUSS_TIP } from './walls';

interface Lamp {
  /** Точка подвеса и длина тросика. */
  p: THREE.Vector3;
  len: number;
  a: number;
  v: number;
  s: number;
}
export function buildLamps(ctx: Ctx) {
  const k = new Kit(ctx, ctx.group('hall')),
    lamps: Lamp[] = [],
    hang = (x: number, y: number, z: number, len: number, s = 1) => lamps.push({ p: new THREE.Vector3(x, y, z), len, a: 0, v: 0, s }),
    zt = HALL.z0 + TRUSS_TIP - 0.1,
    xt = HALL.x0 + TRUSS_TIP - 0.1;
  // над рядом оборудования; у стеллажа не вешаем: там отдыхает стрела крана
  for (const x of COLS.back) if (x > -9 && x < 10) hang(x, 3.9, zt, 0.42);
  for (const z of COLS.left) if (z > -5 && z < 7) hang(xt, 3.9, z, 0.42);
  // контора: два плафона на гнутых кронштейнах от задней стены
  for (const x of [5.0, 7.6]) {
    const z = HALL.z0;
    k.pipe(
      'deep',
      [
        [x, 2.55, z + 0.01],
        [x, 2.95, z + 0.2],
        [x, 2.95, z + 0.95],
        [x, 2.8, z + 0.95],
      ],
      0.018,
      { bend: 0.16 },
    );
    k.cyl('deep', [0.06, 0.06, 0.025], [x, 2.55, z], { axis: 'z', cast: false });
    hang(x, 2.8, z + 0.95, 0.03, 0.86);
  }
  // плафон: колпак с белой изнанкой, лампа
  const prof = (pts: [number, number][]) =>
      new THREE.LatheGeometry(
        pts.map(q => new THREE.Vector2(...q)),
        26,
      ),
    shade = prof([
      [0.27, -0.3],
      [0.262, -0.25],
      [0.19, -0.16],
      [0.08, -0.1],
      [0.055, -0.02],
      [0.02, 0],
      [0.0, 0],
    ]),
    inner = prof([
      [0.0, -0.11],
      [0.075, -0.115],
      [0.18, -0.17],
      [0.252, -0.252],
      [0.268, -0.3],
    ]),
    bulb = new THREE.SphereGeometry(0.075, 14, 10).translate(0, -0.21, 0),
    wire = new THREE.CylinderGeometry(0.007, 0.007, 1, 5).translate(0, 0.5, 0),
    zero = lamps.map(() => ({ p: [0, 0, 0] as V3 })),
    parts = (
      [
        ['deep', shade, true],
        ['white', inner, false],
        ['glowLamp', bulb, false],
        ['dark', wire, false],
      ] as const
    ).map(([m, g, cast]) => k.many(m, g, zero, { cast, recv: m !== 'glowLamp' }));
  const o = new THREE.Object3D(),
    place = () => {
      lamps.forEach((l, i) => {
        o.rotation.set(l.a * 0.6, 0, l.a);
        o.position.set(0, -l.len, 0).applyEuler(o.rotation).add(l.p);
        o.scale.setScalar(l.s);
        o.updateMatrix();
        for (let j = 0; j < 3; j++) parts[j].setMatrixAt(i, o.matrix);
        o.scale.set(1, l.len, 1);
        o.updateMatrix();
        parts[3].setMatrixAt(i, o.matrix);
      });
      for (const p of parts) p.instanceMatrix.needsUpdate = true;
    };
  place();
  for (const p of parts) p.computeBoundingSphere();
  lamps.forEach((l, i) =>
    ctx.taps.add({
      id: 'w:lamp' + i,
      obj: k.hit([0.6, 0.45, 0.6], [l.p.x, l.p.y - l.len - 0.17, l.p.z]),
      label: 'Плафон',
      say: i ? undefined : 'Эмалевый плафон старше станка. Работает и не жалуется.',
      onTap() {
        l.v += 2.4;
        ctx.audio.play('tick', { pos: l.p });
      },
    }),
  );
  return (dt: number) => {
    let move = false;
    for (const l of lamps)
      if (Math.abs(l.a) + Math.abs(l.v) > 0.002) {
        l.v += (-l.a * 26 - l.v * 1.1) * dt;
        l.a += l.v * dt;
        move = true;
      }
    if (move) {
      place();
      ctx.shadowsDirty();
    }
  };
}
