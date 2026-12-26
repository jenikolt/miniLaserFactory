// Правка стандартного материала three, одна на всё приложение: свет дуги и потолочных ламп, пятно света в музее,
// пыль, потёртости, фактура краски и металла. Меняется ShaderLib, поэтому действует и на чужие MeshStandardMaterial, и на clone().
// Фактура берётся по координатам самого предмета, а не по UV: не плывёт на подвижных деталях и не зависит от развёртки.
import * as THREE from 'three';
import { HALL, MACHINE } from '../core/layout';
import { A, artUniform, LAMPS, sharedTexture } from './shared';

/** Особенности материала; хранятся в defines, переживают clone(). */
export interface Look {
  /** пятна и разводы, 0..1 */ grime?: number;
  /** рельеф: сила и размер плитки, м */ peel?: number;
  peelT?: number;
  /** потёртости на рёбрах, 0..1 */ wear?: number;
  /** что видно под стёртой краской, sRGB */ under?: number;
  /** пыль у пола, 0..1 */ dust?: number;
  /** царапины, 0..1 */ scratch?: number;
  /** шлифовка вдоль U: сила и размер плитки, м */ brush?: number;
  brushT?: number;
  /** окалина горячего проката, 0..1 */ scale?: number;
  /** шлифовка и окалина по развёртке, а не по координатам предмета */ uv?: boolean;
  /** волокно: 1 — бумага и картон, 2 — ткань, 3 — кожа и резина; сила и плитка, м */ fiber?: 1 | 2 | 3;
  fiberK?: number;
  fiberT?: number;
  /** ворс: светлая кайма */ fuzz?: number;
  /** просвечивает (лист, ткань тента), 0..1 */ thin?: number;
  /** наливной пол: отражает стены и окна */ floor?: boolean;
  /** светится: 1 — при питании цеха, 2 — лампы здания */ glow?: 1 | 2;
  /** прозрачное: блики плотнее самого стекла */ glass?: boolean;
}
const swap = (src: string, a: string, b: string) => {
  if (!src.includes(a)) console.warn('Шейдер three изменился:', a);
  return src.replace(a, () => b);
};
const f = (v: number) => v.toFixed(4);
const C = MACHINE.cabin;
const COMMON = /* glsl */ `
uniform vec4 uArt[ ${artUniform.value.length} ]; uniform sampler2D tDetail, tRelief;
uniform mat3 normalMatrix;
varying vec3 vArtP, vArtN;
#define aENV uArt[ ${A.ENV} ]
#define aARC uArt[ ${A.ARC} ]
#define aTINT uArt[ ${A.TINT} ]
#define aFILL uArt[ ${A.FILL} ]
#define aFCOL uArt[ ${A.FCOL} ]
#define aPOOL uArt[ ${A.POOL} ]
#define aRIM uArt[ ${A.RIM} ]
#define aRCOL uArt[ ${A.RCOL} ]
#define aWARM uArt[ ${A.WARM} ]
vec2 artUV( vec3 p, vec3 n ) { vec3 q = abs( n ); return q.y > max( q.x, q.z ) ? p.xz : q.x > q.z ? p.zy + 0.31 : p.xy + 0.63; }
/* внутри здания: 1; снаружи и в музее: 0 */
float artHall( vec3 p ) { return step( ${f(HALL.x0 - 0.1)}, p.x ) * step( p.x, ${f(HALL.x1 + 0.1)} ) * step( ${f(HALL.z0 - 0.1)}, p.z ) * step( -1.0, p.y ); }
/* дуга горит в кабине станка: снаружи её видно только сквозь оранжевое стекло */
float artCabin( vec3 p ) { vec3 q = abs( p - vec3( ${f(C.x)}, 1.0, ${f(C.z)} ) ); return ( 1.0 - smoothstep( ${f(C.w / 2 - 0.05)}, ${f(C.w / 2 + 0.05)}, q.x ) ) * ( 1.0 - smoothstep( ${f(C.d / 2 - 0.05)}, ${f(C.d / 2 + 0.05)}, q.z ) ) * ( 1.0 - smoothstep( 0.72, 0.78, p.y - 1.0 ) ); }
float artSpec( vec3 N, vec3 V, vec3 l, float al, float NV ) {
  vec3 h = normalize( V + l ); float nh = clamp( dot( N, h ), 0.0, 1.0 ), nl = clamp( dot( N, l ), 0.0, 1.0 ), a2 = al * al, k = al * 0.5;
  return a2 / ( 3.1416 * pow( nh * nh * ( a2 - 1.0 ) + 1.0, 2.0 ) ) * 0.25 / ( ( NV * ( 1.0 - k ) + k ) * ( nl * ( 1.0 - k ) + k ) ) * nl;
}
#if defined( ART_BRUSH ) || defined( ART_SCALE )
  uniform sampler2D tBrush;
#endif
#ifdef ART_FIBER
  uniform sampler2D tFiber;
#endif
`;
/** Фактура: после нормалей и до расчёта света. */
const SURFACE = /* glsl */ `
  vec3 aP = cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz, aG = ( vec4( nonPerturbedNormal, 0.0 ) * viewMatrix ).xyz;
  vec3 aO = normalize( vArtN ); vec2 aU = artUV( vArtP, aO ); float aLow = aP.y < -20.0 ? aP.y + 40.0 : aP.y;
  #if defined( ART_GRIME ) || defined( ART_SCRATCH ) || defined( ART_WEAR ) || defined( ART_DUST )
    vec3 aD = texture2D( tDetail, aU * 0.31 ).rgb, aD2 = texture2D( tDetail, aU * 1.37 + 0.37 ).rgb;
  #endif
  #ifdef ART_GRIME
  { float k = ( aD.r - 0.5 ) * 0.8 + ( aD2.r - 0.5 ) * 0.35 + ( aD2.g - 0.5 ) * 0.22;
    diffuseColor.rgb *= clamp( 1.0 + k * ART_GRIME, 0.3, 1.5 ); roughnessFactor = clamp( roughnessFactor - k * ART_GRIME * 0.35, 0.04, 1.0 ); }
  #endif
  #ifdef ART_SCRATCH
  { float k = aD2.b * ART_SCRATCH; roughnessFactor = min( roughnessFactor + k * 0.25, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.25 + 0.03, k * 0.5 ); }
  #endif
  #ifdef ART_SCALE
  { vec3 s = texture2D( tBrush, ART_UV * 0.42 ).rgb; float k = ( s.b - 0.4 ) * ART_SCALE;
    diffuseColor.rgb *= 1.0 - k * 0.55; roughnessFactor = clamp( roughnessFactor + k * 0.35, 0.05, 1.0 ); metalnessFactor *= 1.0 - max( k, 0.0 ) * 0.5; }
  #endif
  #ifdef ART_BRUSH
  { vec3 s = texture2D( tBrush, ART_UV * ART_BRUSHT ).rgb; float k = ( s.r - 0.5 ) * 0.75 + ( s.g - 0.5 ) * 0.5;
    diffuseColor.rgb *= 1.0 + k * ART_BRUSH; roughnessFactor = clamp( roughnessFactor + k * ART_BRUSH * 0.45, 0.05, 1.0 ); }
  #endif
  #ifdef ART_FIBER
  { vec3 s = texture2D( tFiber, aU * ART_FIBERT ).rgb;
    #if ART_FIBER == 1
      float k = s.r - 0.45;
    #elif ART_FIBER == 2
      float k = s.g - 0.55;
    #else
      float k = s.b - 0.7;
    #endif
    diffuseColor.rgb *= 1.0 + k * ART_FIBERK; }
  #endif
  #ifdef ART_PEEL
  { vec2 q = texture2D( tRelief, aU * ART_PEELT ).rg * 2.0 - 1.0; vec3 w = abs( aO );
    vec3 b = w.y > max( w.x, w.z ) ? vec3( q.x, 0.0, q.y ) : w.x > w.z ? vec3( 0.0, q.y, q.x ) : vec3( q.x, q.y, 0.0 );
    normal = normalize( normal + normalMatrix * b * ART_PEEL ); }
  #endif
  #ifdef ART_WEAR
  /* выпуклое ребро: нормаль расходится быстрее, чем точка */
  { vec3 nx = dFdx( nonPerturbedNormal ), ny = dFdy( nonPerturbedNormal ), px = dFdx( vViewPosition ), py = dFdy( vViewPosition );
    float c = -( dot( nx, px ) + dot( ny, py ) ) / max( dot( px, px ) + dot( py, py ), 1e-9 );
    float k = smoothstep( 14.0, 60.0, c ) * smoothstep( 0.50, 0.72, aD2.r * 0.6 + aD.r * 0.5 ) * ART_WEAR;
    diffuseColor.rgb = mix( diffuseColor.rgb, ART_UNDER, k ); roughnessFactor = mix( roughnessFactor, 0.45, k ); }
  #endif
  #ifdef ART_DUST
  { float k = ( 1.0 - smoothstep( 0.0, 0.34, aLow + ( aD.r - 0.5 ) * 0.22 ) ) * ( 1.0 - abs( aG.y ) * 0.6 ) + smoothstep( 0.92, 1.0, aG.y ) * aD.r * 0.12;
    k *= ART_DUST; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.36, 0.32, 0.25 ), k * 0.5 ); roughnessFactor = mix( roughnessFactor, 0.92, k ); metalnessFactor *= 1.0 - k * 0.7; }
  #endif
  #ifdef ART_FLOOR
  { vec3 a = texture2D( tDetail, aP.xz * 0.083 ).rgb, b = texture2D( tDetail, aP.xz * 0.9 ).rgb;
    float k = ( a.r - 0.5 ) * 0.14 + ( b.g - 0.5 ) * 0.10; diffuseColor.rgb *= 1.0 + k;
    /* швы заливки через 3.25 м; затёртые дорожки тускнеют */
    vec2 g = abs( fract( vec2( aP.x + 13.0, aP.z + 7.5 ) / vec2( 3.25, 3.0 ) + 0.5 ) - 0.5 ) * vec2( 3.25, 3.0 ), w = fwidth( aP.xz ) + 0.004;
    vec2 j = 1.0 - smoothstep( vec2( 0.006 ), vec2( 0.006 ) + w, g ); float s = max( j.x, j.y ) * step( aP.z, 7.4 ) * min( 1.0, 0.012 / max( w.x, w.y ) + 0.35 );
    diffuseColor.rgb *= 1.0 - 0.30 * s; roughnessFactor = clamp( roughnessFactor + ( a.r - 0.45 ) * 0.38 + b.b * 0.2 + s * 0.3, 0.12, 1.0 ); }
  #endif`;
/** Свои источники: лампы, дуга, заполняющий и контровой свет. Идёт после карты окружения. */
const light = (level: number) => /* glsl */ `
  { vec3 N = ( vec4( normal, 0.0 ) * viewMatrix ).xyz, V = normalize( cameraPosition - aP ), R = reflect( -V, N );
    float NV = clamp( dot( N, V ), 1e-3, 1.0 ), al = max( material.roughness * material.roughness, 0.004 ), hall = artHall( aP );
    vec3 E = vec3( 0.0 ), S = vec3( 0.0 );
    #ifdef ART_FLOOR
      /* отражение коробки цеха: зелёная панель, светлая стена, над ней небо */
      vec3 r = normalize( R + vec3( 0.0, 1e-3, 0.0 ) ); float tz = r.z < -1e-3 ? ( ${f(HALL.z0)} - aP.z ) / r.z : 99.0, tx = r.x < -1e-3 ? ( ${f(HALL.x0)} - aP.x ) / r.x : 99.0;
      float t = min( tz, tx ), y = r.y * t, bl = 0.05 + material.roughness * 0.12 * t;
      vec3 box = mix( vec3( 0.10, 0.19, 0.14 ), vec3( 0.78, 0.73, 0.60 ), smoothstep( ${f(HALL.band)} - bl, ${f(HALL.band)} + bl, y ) ) * ( tx < tz ? 0.8 : 1.0 );
      vec3 sky = radiance; radiance = mix( box * dot( radiance, vec3( 0.45 ) ), sky, smoothstep( ${f(HALL.h)} - bl, ${f(HALL.h)} + bl, y ) ) * ( 1.35 + 0.5 * hall );
    #endif
    if ( hall > 0.5 ) {
      /* у пола и в углу у стен света меньше */
      float c = mix( 0.80, 1.0, smoothstep( 0.0, 0.55, aP.y + abs( N.y ) ) ) * mix( 0.78, 1.0, smoothstep( 0.0, 1.6, aP.x - ${f(HALL.x0)} + max( N.x, 0.0 ) ) ) * mix( 0.82, 1.0, smoothstep( 0.0, 1.4, aP.z - ${f(HALL.z0)} + max( N.z, 0.0 ) ) );
      irradiance *= c;
      if ( aWARM.w > 0.01 ) {
        E += aWARM.rgb * aWARM.w * ( 0.055 + 0.03 * N.y );
        for ( int i = 0; i < ${LAMPS}; i ++ ) {
          vec4 L = uArt[ ${A.LAMP} + i ]; vec3 l = L.xyz - aP; float d2 = dot( l, l ); if ( d2 > 90.0 || L.w < 0.01 ) continue;
          float d = sqrt( d2 ); l /= d; float k = L.w * aWARM.w * smoothstep( 0.18, 0.85, l.y ) / ( 0.6 + d2 );
          E += aWARM.rgb * k * max( dot( N, l ) * 0.9 + 0.1, 0.0 );
          ${level ? 'S += aWARM.rgb * k * min( artSpec( N, V, l, al + 0.05, NV ), 6.0 ) * 0.5;' : ''}
        }
      }
    }
    /* заполняющий свет спереди сверху: без тени, поэтому мягкий, с заходом за край */
    float fl = aFILL.w * clamp( dot( N, aFILL.xyz ) * 0.75 + 0.25, 0.0, 1.0 );
    vec3 fc = aFCOL.rgb;
    if ( aENV.z > 0.5 ) { float q = 1.0 - smoothstep( aPOOL.w * 0.5, aPOOL.w, length( aP.xz - aPOOL.xz ) ); fl *= 0.12 + 0.88 * q; }
    E += fc * fl; S += fc * fl * artSpec( N, V, aFILL.xyz, al + 0.12, NV ) * 0.6;
    if ( aRIM.w > 0.001 ) { float q = 1.0 - smoothstep( aPOOL.w * 0.6, aPOOL.w * 1.1, length( aP.xz - aPOOL.xz ) );
      float k = aRIM.w * q; E += aRCOL.rgb * k * max( dot( N, aRIM.xyz ), 0.0 ); S += aRCOL.rgb * k * min( artSpec( N, V, aRIM.xyz, al + 0.04, NV ), 9.0 ); }
    if ( aARC.w > 0.002 ) {
      vec3 l = aARC.xyz - aP; float d2 = dot( l, l ), d = sqrt( d2 ); l /= d;
      float in0 = aTINT.w > 0.5 ? artCabin( aP ) : 1.0; vec3 col = aTINT.rgb * mix( vec3( 0.42, 0.16, 0.03 ), vec3( 1.0 ), in0 );
      float k = aARC.w / ( 0.05 + d2 ); vec3 e = col * k;
      E += e * max( dot( N, l ) * 0.8 + 0.2, 0.0 );
      S += e * min( artSpec( N, V, l, al + 0.03, NV ), 12.0 );
      #ifdef ART_GLASS
        /* стекло кожуха подсвечено изнутри */
        totalEmissiveRadiance += diffuseColor.rgb * aTINT.rgb * aARC.w * 0.55 / ( 0.35 + d2 );
      #endif
    }
    #ifdef ART_FUZZ
      E += ( irradiance + E ) * ART_FUZZ * pow( 1.0 - NV, 2.0 );
    #endif
    #ifdef ART_THIN
      E += irradiance * ART_THIN * 0.5;
    #endif
    irradiance += E; radiance += S;
  }`;
let done = false;
export function patchStandard(tex: (n: string) => THREE.Texture | null, level: number) {
  if (done) return;
  done = true;
  const L = THREE.ShaderLib.physical;
  L.uniforms.uArt = artUniform;
  for (const [u, n] of [
    ['tDetail', 'detail'],
    ['tRelief', 'relief'],
    ['tBrush', 'brush'],
    ['tFiber', 'fiber'],
  ])
    L.uniforms[u] = { value: sharedTexture(tex(n)) };
  let v = L.vertexShader;
  v = swap(v, '#include <common>', '#include <common>\nvarying vec3 vArtP, vArtN;');
  v = swap(
    v,
    'vViewPosition = - mvPosition.xyz;',
    `vViewPosition = - mvPosition.xyz; vArtP = position; vArtN = normal;
	#ifdef USE_INSTANCING
	  vArtP += instanceMatrix[ 3 ].xyz;
	#endif`,
  );
  L.vertexShader = v;
  let s = L.fragmentShader;
  s = swap(s, '#include <lights_pars_begin>', '#include <lights_pars_begin>\n' + COMMON);
  s = swap(s, '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + SURFACE);
  s = swap(
    s,
    '#include <emissivemap_fragment>',
    `#include <emissivemap_fragment>
  #ifdef ART_GLOW
    totalEmissiveRadiance *= ART_GLOW == 1 ? aENV.y : aFCOL.w;
  #endif`,
  );
  // в музее ключевой свет собран в пятно вокруг экспоната
  const beg = swap(
    THREE.ShaderChunk.lights_fragment_begin,
    'getDirectionalLightInfo( directionalLight, directLight );',
    `getDirectionalLightInfo( directionalLight, directLight );
		if ( aENV.z > 0.5 ) directLight.color *= 0.05 + 0.95 * ( 1.0 - smoothstep( aPOOL.w * 0.62, aPOOL.w, length( aP.xz - aPOOL.xz ) ) );`,
  );
  s = swap(s, '#include <lights_fragment_begin>', beg);
  s = swap(s, '#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + light(level));
  s = swap(
    s,
    '#include <opaque_fragment>',
    `#ifdef ART_GLASS
    { float k = clamp( max( totalSpecular.r, max( totalSpecular.g, totalSpecular.b ) ), 0.0, 1.0 ), a = diffuseColor.a; diffuseColor.a = a + ( 1.0 - a ) * k;
      outgoingLight = ( ( totalDiffuse + totalEmissiveRadiance ) * a + totalSpecular ) / max( diffuseColor.a, 1e-3 ); }
  #endif
  #include <opaque_fragment>`,
  );
  L.fragmentShader = s;
}
/** Включить особенности материала; clone() их сохраняет. */
export function dress<T extends THREE.MeshStandardMaterial>(m: T, k: Look): T {
  const d = (m.defines ??= {}),
    on = (n: string, v: number | undefined) => v && (d[n] = f(v));
  on('ART_GRIME', k.grime);
  on('ART_SCRATCH', k.scratch);
  on('ART_WEAR', k.wear);
  if (k.wear) {
    const c = new THREE.Color(k.under ?? 0x9a9c98);
    d.ART_UNDER = `vec3( ${f(c.r)}, ${f(c.g)}, ${f(c.b)} )`;
  }
  on('ART_DUST', k.dust);
  on('ART_SCALE', k.scale);
  if (k.scale || k.brush) d.ART_UV = k.uv ? 'vUv' : 'aU';
  if (k.uv) d.USE_UV = '';
  if (k.brush) {
    on('ART_BRUSH', k.brush);
    d.ART_BRUSHT = f(1 / (k.brushT ?? 0.5));
  }
  if (k.fiber) {
    d.ART_FIBER = k.fiber;
    d.ART_FIBERK = f(k.fiberK ?? 0.3);
    d.ART_FIBERT = f(1 / (k.fiberT ?? 0.4));
  }
  if (k.peel) {
    d.ART_PEEL = f(k.peel);
    d.ART_PEELT = f(1 / (k.peelT ?? 0.32));
  }
  on('ART_FUZZ', k.fuzz);
  on('ART_THIN', k.thin);
  if (k.floor) d.ART_FLOOR = 1;
  if (k.glow) d.ART_GLOW = k.glow;
  if (k.glass) d.ART_GLASS = 1;
  m.clone = (() => {
    const c = new (m.constructor as new () => T)().copy(m);
    c.defines = { ...m.defines };
    return dress(c, k);
  }) as any;
  return m;
}
