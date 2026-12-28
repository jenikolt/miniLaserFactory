// Вид из окон: один материал на все стёкла. Дневная и ночная картинки одного кадра смешиваются по env.night.
import * as THREE from 'three';
import type { Ctx } from '../core/types';
import { canvasTex } from './kit';
const DAY = new THREE.Color(1, 1, 1),
  /** Ночной картинки нет: дневная темнеет и синеет. */
  DIM = new THREE.Color(0.07, 0.11, 0.19);
/** Во сколько раз ярче огни ночного городка: тёплые точки читаются рядом с освещённой стеной, небо и крыши не меняются. */
const GLOW = 2.2;
export function viewMaterial(ctx: Ctx): { mat: THREE.Material; shift: (night: number) => void } {
  const day =
      ctx.assets.texture('view_day') ??
      canvasTex(256, 256, (x, w, h) => {
        const g = x.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#a9d0e4');
        g.addColorStop(0.62, '#e8f1ea');
        g.addColorStop(0.64, '#a8bfa5');
        g.addColorStop(1, '#8fab90');
        x.fillStyle = g;
        x.fillRect(0, 0, w, h);
      }),
    night = ctx.assets.texture('view_day') && ctx.assets.texture('view_night'),
    mat = new THREE.MeshBasicMaterial({ name: 'view', map: day, side: THREE.DoubleSide });
  if (!night) return { mat, shift: k => void mat.color.lerpColors(DAY, DIM, k) };
  // обе карты sRGB: видеокарта отдаёт линейный цвет, и смешиваем уже его
  const uNight = { value: night },
    uMix = { value: 0 };
  mat.onBeforeCompile = p => {
    Object.assign(p.uniforms, { uNight, uMix });
    p.fragmentShader = p.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uNight; uniform float uMix;')
      .replace(
        '#include <map_fragment>',
        `vec3 lit = texture2D( uNight, vMapUv ).rgb;
        lit *= 1.0 + ${(GLOW - 1).toFixed(2)} * smoothstep( 0.12, 0.4, lit.r - lit.b );
        diffuseColor.rgb *= mix( texture2D( map, vMapUv ).rgb, lit, uMix );`,
      );
  };
  mat.customProgramCacheKey = () => 'view-night';
  return { mat, shift: k => void (uMix.value = k) };
}
