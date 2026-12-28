// Свет: солнце из окон с единственной тенью, мягкое небо спереди, потолочные лампы, живая дуга реза, музейный зал.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { AT, EXHIBIT, HALL, MACHINE, POSES, type V3 } from '../core/layout';
import { A, ART, LAMPS } from './shared';
import { createEnvs, type EnvName } from './env';
import { createHoodGlass } from './hood';

/** Настройка света; на съёмке правится через scene.userData.light. */
export const LOOK = {
  day: { sun: 0xffe6c4, sunK: 2.6, sky: 0xe6eff2, ground: 0x8d8a78, hemi: 0.66, fill: 0xfbf4ea, fillK: 1.0, env: 0.62 },
  night: { sun: 0xa9bfee, sunK: 0.5, sky: 0x4a68a0, ground: 0x2a2622, hemi: 0.28, fill: 0x5f7fb8, fillK: 0.2, env: 0.5 },
  studio: { sun: 0xfff0da, sunK: 4.6, sky: 0x4a5a66, ground: 0x1c1a18, hemi: 0.32, fill: 0xaecbe6, fillK: 0.55, env: 0.95 },
  /** Направления НА источник. */
  sunDir: [-0.64, 0.92, 0.3] as V3,
  fillDir: [0.42, 0.62, 0.72] as V3,
  keyDir: [0.55, 0.95, 0.72] as V3,
  rimDir: [-0.7, 0.45, -0.85] as V3,
  rim: 0xbfdcff,
  rimK: 2.6,
  warm: 0xffc98c,
  lampDay: 0.12,
  lampNight: 1,
  arc: 0xffd9a0,
  arcK: 3.4,
};
/** Где висят лампы, если архитектор ещё не поставил светильники. */
const SPOTS: V3[] = [
  [-9, 3.6, -1],
  [-8.5, 3.6, 4.2],
  [-3.4, 3.6, -3.4],
  [-2.4, 3.6, 3.2],
  [1.6, 3.6, -1],
  [3.4, 3.6, 3.4],
  [6.2, 2.7, -5.6],
  [9.8, 3.6, 1.4],
];
const FIT = { shop: [HALL.x0 - 0.6, -0.7, -14.2, HALL.x1 + 0.6, HALL.h + 0.2, HALL.z1 + 0.6], half: 2.7 };
export interface LightRig {
  update(dt: number, t: number): void;
}
export function createLights(ctx: Ctx): LightRig {
  const { scene, env, quality: q } = ctx,
    sun = new THREE.DirectionalLight(0xffffff, 1),
    hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1),
    cam = sun.shadow.camera,
    envs = createEnvs(ctx.renderer);
  // three к этому времени уже поднял новый контекст: его обработчик подписан раньше
  ctx.renderer.domElement.addEventListener('webglcontextrestored', () => {
    envs.make();
    envName = '';
  });
  scene.userData.light = LOOK;
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(q.shadow);
  sun.shadow.bias = -0.0005;
  scene.add(sun, sun.target, hemi);

  const c1 = new THREE.Color(),
    c2 = new THREE.Color(),
    v = new THREE.Vector3(),
    dir = new THREE.Vector3(),
    view = new THREE.Matrix4(),
    zero = new THREE.Vector3(),
    up = new THREE.Vector3(0, 1, 0);
  const mix = (a: number, b: number, k: number) => c1.set(a).lerp(c2.set(b), k),
    num = (a: number, b: number, k: number) => a + (b - a) * k;
  const hood = createHoodGlass(ctx);
  let fitted = '',
    envName: EnvName | '' = '',
    first = true,
    flick = 1,
    heat = 0;
  /** Рамка теней: точно по цеху или по одному экспонату. */
  const fit = (key: string, d: V3, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
    const id = key + d.join();
    if (id === fitted) return;
    fitted = id;
    dir.set(...d).normalize();
    view.lookAt(dir, zero, up);
    const inv = view.clone().invert(),
      lo = new THREE.Vector3(1e9, 1e9, 1e9),
      hi = new THREE.Vector3(-1e9, -1e9, -1e9);
    for (let i = 0; i < 8; i++) {
      v.set(i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0).applyMatrix4(inv);
      lo.min(v);
      hi.max(v);
    }
    const mid = lo.clone().add(hi).multiplyScalar(0.5),
      w = (hi.x - lo.x) / 2,
      h = (hi.y - lo.y) / 2,
      deep = hi.z - lo.z;
    mid.applyMatrix4(view);
    sun.target.position.copy(mid);
    sun.position.copy(mid).addScaledVector(dir, deep / 2 + 2);
    Object.assign(cam, { left: -w, right: w, top: h, bottom: -h, near: 0.5, far: deep + 4 });
    cam.updateProjectionMatrix();
    const texel = (2 * Math.max(w, h)) / q.shadow;
    sun.shadow.normalBias = Math.min(0.06, texel * 1.7);
    sun.shadow.radius = key === 'shop' ? 2.6 : 5;
    sun.updateMatrixWorld();
    sun.target.updateMatrixWorld();
    ctx.shadowsDirty(key === 'shop' ? 'shop' : 'exhibit');
  };
  /** Лампы — под настоящими светильниками: вершины glowLamp выше 2.1 м собираем в комки и раскладываем на LAMPS мест. */
  const placeLamps = () => {
    const cells = new Map<string, { p: THREE.Vector3; n: number }>();
    scene.updateMatrixWorld();
    scene.traverse(o => {
      const m = o as THREE.InstancedMesh;
      if (!m.isMesh || Array.isArray(m.material) || m.material.name !== 'glowLamp') return;
      const pos = m.geometry.attributes.position,
        im = new THREE.Matrix4();
      for (let j = 0; j < (m.isInstancedMesh ? m.count : 1); j++) {
        if (m.isInstancedMesh) m.getMatrixAt(j, im);
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i);
          if (m.isInstancedMesh) v.applyMatrix4(im);
          v.applyMatrix4(m.matrixWorld);
          if (v.y < 2.1 || v.y > 6 || v.z < HALL.z0) continue;
          const k = Math.round(v.x / 1.1) + ',' + Math.round(v.z / 1.1),
            c = cells.get(k) ?? { p: new THREE.Vector3(), n: 0 };
          c.p.add(v);
          c.n++;
          cells.set(k, c);
        }
      }
    });
    const found = [...cells.values()].map(c => c.p.divideScalar(c.n));
    const use = SPOTS.map(s => new THREE.Vector3(...s));
    // каждое место притягивается к ближайшему светильнику
    for (const s of use) {
      let best = 3.2,
        at: THREE.Vector3 | null = null;
      for (const f of found) {
        const d = Math.hypot(f.x - s.x, f.z - s.z);
        if (d < best) {
          best = d;
          at = f;
        }
      }
      if (at) s.copy(at);
    }
    use.forEach((s, i) => i < LAMPS && ART[A.LAMP + i].set(s.x, s.y - 0.1, s.z, i === 6 ? 6 : 9));
  };
  /** Прозрачное и светящееся тени не отбрасывает, иначе окна закрывают солнце. */
  const trim = () =>
    scene.traverse(o => {
      const m = o as THREE.Mesh,
        a = m.material as THREE.Material;
      if (m.isMesh && a && !Array.isArray(a) && (a.transparent || a.name === 'glowLamp')) m.castShadow = false;
    });
  const at = AT.console;
  ART[A.ARC].set(at[0], at[1], at[2], 0);
  return {
    update(dt, t) {
      if (first) {
        first = false;
        trim();
        hood.attach();
        placeLamps();
      }
      hood.update();
      const n = env.night,
        s = env.studio > 0.5,
        L = LOOK,
        D = s ? L.studio : L.day,
        N = s ? L.studio : L.night;
      sun.color.copy(mix(D.sun, N.sun, n));
      sun.intensity = num(D.sunK, N.sunK, n);
      hemi.color.copy(mix(D.sky, N.sky, n));
      hemi.groundColor.copy(mix(D.ground, N.ground, n));
      hemi.intensity = num(D.hemi, N.hemi, n);
      scene.environmentIntensity = num(D.env, N.env, n);
      const want: EnvName = s ? 'studio' : n > 0.5 ? 'night' : 'day';
      if (want !== envName) scene.environment = envs.map((envName = want));
      const pose = POSES[ctx.rig.pose];
      if (s) {
        const [x, , z] = pose.t;
        fit('x' + x, L.keyDir, x - FIT.half, EXHIBIT.y - 0.9, z - 2, x + FIT.half, EXHIBIT.y + 3, z + 2);
        ART[A.POOL].set(x, EXHIBIT.y, z, 4.4);
      } else {
        const b = FIT.shop;
        fit('shop', L.sunDir, b[0], b[1], b[2], b[3], b[4], b[5]);
      }
      ART[A.ENV].set(n, env.power, s ? 1 : 0, t % 1000);
      v.set(...L.fillDir).normalize();
      ART[A.FILL].set(v.x, v.y, v.z, num(D.fillK, N.fillK, n) * Math.PI * 0.5);
      const lamps = num(L.lampDay, L.lampNight, n);
      c1.copy(mix(D.fill, N.fill, n));
      ART[A.FCOL].set(c1.r, c1.g, c1.b, 0.3 + 0.7 * n);
      v.set(...L.rimDir).normalize();
      ART[A.RIM].set(v.x, v.y, v.z, s ? L.rimK : 0);
      c1.set(L.rim);
      ART[A.RCOL].set(c1.r, c1.g, c1.b, Math.min(1, heat));
      c1.set(L.warm);
      ART[A.WARM].set(c1.r, c1.g, c1.b, s ? 0 : lamps * 5);
      // дуга дышит: быстрая дрожь расплава и редкие провалы
      const a = env.arc,
        w = 0.78 + 0.16 * Math.sin(t * 61) * Math.sin(t * 23.7) + 0.14 * Math.sin(t * 97.3 + Math.sin(t * 13) * 3);
      flick += (w * (Math.sin(t * 7.1) * Math.sin(t * 3.3) > 0.86 ? 0.55 : 1) - flick) * Math.min(1, dt * 30);
      heat += (a.k - heat) * Math.min(1, dt * 14);
      if (heat < 0.002) heat = 0;
      ART[A.ARC].set(a.pos.x, a.pos.y, a.pos.z, heat * flick * L.arcK);
      c1.set(L.arc);
      const cab = MACHINE.cabin,
        inside = Math.abs(a.pos.x - cab.x) < cab.w / 2 && Math.abs(a.pos.z - cab.z) < cab.d / 2 && a.pos.y > 0 && a.pos.y < 2;
      ART[A.TINT].set(c1.r, c1.g, c1.b, inside ? 1 : 0);
    },
  };
}
