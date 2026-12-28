// Защитное стекло кожуха — светофильтр: умножает то, что за ним, и не даёт пелены. Блики — отдельный слой с той же геометрией.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { MACHINE } from '../core/layout';
import { dress } from './shade';

export function filterGlass() {
  const m = new THREE.MeshBasicMaterial({
    name: 'glassLaser',
    color: 0xffb050,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    side: THREE.FrontSide,
    blending: THREE.CustomBlending,
  });
  m.blendSrc = THREE.ZeroFactor;
  m.blendDst = THREE.SrcColorFactor;
  m.blendSrcAlpha = THREE.ZeroFactor;
  m.blendDstAlpha = THREE.OneFactor;
  return m;
}
/** Пропускание: издали стекло густо-оранжевое, вблизи светлее, чтобы читались шов и искры. */
const FAR = new THREE.Color(1, 0.62, 0.3),
  NEAR = new THREE.Color(1, 0.8, 0.52);
export function createHoodGlass(ctx: Ctx) {
  const filter = ctx.mats.get('glassLaser') as THREE.MeshBasicMaterial,
    gloss = new THREE.MeshStandardMaterial({
      name: 'glassGloss',
      color: 0xff8a1a,
      roughness: 0.1,
      transparent: true,
      opacity: 0.035,
      depthWrite: false,
    }),
    at = new THREE.Vector3(MACHINE.cabin.x, 1.2, MACHINE.cabin.z);
  // на level 0 смешивание идёт уже в sRGB: тот же оттенок требует большей плотности
  const [base, haze] = ctx.quality.level ? [0.03, 0.2] : [0.1, 0.36];
  gloss.envMapIntensity = 0.8;
  dress(gloss, { glass: true, dust: 0.1 });
  return {
    attach() {
      const list: THREE.Mesh[] = [];
      ctx.scene.traverse(o => {
        const m = o as THREE.Mesh;
        if (m.isMesh && m.material === filter) list.push(m);
      });
      for (const m of list) {
        const g = new THREE.Mesh(m.geometry, gloss);
        g.name = 'блики стекла';
        g.renderOrder = m.renderOrder + 1;
        g.raycast = () => {};
        g.userData.dynamic = true;
        m.add(g);
        g.updateMatrixWorld();
      }
    },
    update() {
      const k = THREE.MathUtils.smoothstep(ctx.camera.position.distanceTo(at), 6.6, 8.8);
      filter.color.copy(NEAR).lerp(FAR, k);
      // издали стекло само слегка рыжее, вблизи пелены нет
      gloss.opacity = base + haze * k;
    },
  };
}
