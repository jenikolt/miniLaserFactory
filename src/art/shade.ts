// Правка стандартного материала three, одна на всё приложение: свет дуги и потолочных ламп, пятно света в музее,
// пыль, потёртости, фактура краски и металла. Меняется ShaderLib, поэтому действует и на чужие MeshStandardMaterial, и на clone().
// Фактура берётся по координатам самого предмета, а не по UV: не плывёт на подвижных деталях и не зависит от развёртки.
import * as THREE from 'three';
import { HALL, MACHINE } from '../core/layout';
import { A, artUniform, LAMPS, sharedTexture } from './shared';

/** Особенности материала. Числа уходят в униформы uLook, поэтому на всю палитру хватает нескольких программ; clone() их сохраняет. */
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
  /** из чего сложен прокат: доля тонкой шлифовки и полос валка */ fine?: number;
  roll?: number;
  /** матовое зерно, 0..1 */ grain?: number;
  /** тёплые пятна окисления, 0..1 */ patina?: number;
  /** волокно: 1 — бумага и картон, 2 — ткань, 3 — кожа и резина; сила и плитка, м */ fiber?: 1 | 2 | 3;
  fiberK?: number;
  fiberT?: number;
  /** ворс: светлая кайма */ fuzz?: number;
  /** просвечивает (лист, ткань тента), 0..1 */ thin?: number;
  /** наливной пол: отражает стены и окна */ floor?: boolean;
  /** светится: 1 — при питании цеха, 2 — лампы здания */ glow?: 1 | 2;
  /** прозрачное: блики плотнее самого стекла; dust — пыль у рам кожуха */ glass?: boolean;
}
const swap = (src: string, a: string, b: string) => {
  if (!src.includes(a)) console.warn('Шейдер three изменился:', a);
  return src.replace(a, () => b);
};
const f = (v: number) => v.toFixed(4);
const C = MACHINE.cabin;
const COMMON = /* glsl */ `
uniform vec4 uArt[ ${artUniform.value.length} ]; uniform sampler2D tDetail, tRelief, tBrush, tFiber;
uniform mat3 normalMatrix; uniform vec4 uLook[ 7 ];
varying vec3 vArtP, vArtN;
#define kGRIME uLook[ 0 ].x
#define kSCRATCH uLook[ 0 ].y
#define kWEAR uLook[ 0 ].z
#define kDUST uLook[ 0 ].w
#define kPEEL uLook[ 1 ].xy
#define kFUZZ uLook[ 1 ].z
#define kTHIN uLook[ 1 ].w
#define kBRUSH uLook[ 2 ]
#define kFIBER uLook[ 3 ]
#define kUNDER uLook[ 4 ].rgb
#define kGLOW uLook[ 4 ].w
#define kSURF uLook[ 5 ].x
#define kGLASS uLook[ 5 ].y
#define kROLL uLook[ 6 ]
#define aENV uArt[ ${A.ENV} ]
#define aARC uArt[ ${A.ARC} ]
#define aTINT uArt[ ${A.TINT} ]
#define aFILL uArt[ ${A.FILL} ]
#define aFCOL uArt[ ${A.FCOL} ]
#define aPOOL uArt[ ${A.POOL} ]
#define aRIM uArt[ ${A.RIM} ]
#define aRCOL uArt[ ${A.RCOL} ]
#define aHEAT uArt[ ${A.RCOL} ].w
#define aWARM uArt[ ${A.WARM} ]
vec2 artUV( vec3 p, vec3 n ) { vec3 q = abs( n ); return q.y > max( q.x, q.z ) ? p.xz : q.x > q.z ? p.zy + 0.31 : p.xy + 0.63; }
/* внутри здания: 1; снаружи и в музее: 0 */
float artHall( vec3 p ) { return step( ${f(HALL.x0 - 0.1)}, p.x ) * step( p.x, ${f(HALL.x1 + 0.1)} ) * step( ${f(HALL.z0 - 0.1)}, p.z ) * step( -1.0, p.y ); }
/* дуга горит в кабине станка: снаружи её видно только сквозь оранжевое стекло */
float artCabin( vec3 p ) { vec3 q = abs( p - vec3( ${f(C.x)}, 1.0, ${f(C.z)} ) ); return ( 1.0 - smoothstep( ${f(C.w / 2 - 0.05)}, ${f(C.w / 2 + 0.05)}, q.x ) ) * ( 1.0 - smoothstep( ${f(C.d / 2 - 0.05)}, ${f(C.d / 2 + 0.05)}, q.z ) ) * ( 1.0 - smoothstep( 0.72, 0.78, p.y - 1.0 ) ); }
/* расстояние до отрезка */
float artLane( vec2 p, vec2 a, vec2 b ) { vec2 u = p - a, v = b - a; return length( u - v * clamp( dot( u, v ) / dot( v, v ), 0.0, 1.0 ) ); }
float artSpec( vec3 N, vec3 V, vec3 l, float al, float NV ) {
  vec3 h = normalize( V + l ); float nh = clamp( dot( N, h ), 0.0, 1.0 ), nl = clamp( dot( N, l ), 0.0, 1.0 ), a2 = al * al, k = al * 0.5;
  return a2 / ( 3.1416 * pow( nh * nh * ( a2 - 1.0 ) + 1.0, 2.0 ) ) * 0.25 / ( ( NV * ( 1.0 - k ) + k ) * ( nl * ( 1.0 - k ) + k ) ) * nl;
}
`;
/** Фактура: после нормалей и до расчёта света. */
const SURFACE = /* glsl */ `
  vec3 aP = cameraPosition - ( vec4( vViewPosition, 0.0 ) * viewMatrix ).xyz, aG = ( vec4( nonPerturbedNormal, 0.0 ) * viewMatrix ).xyz;
  vec3 aO = normalize( vArtN ); vec2 aU = artUV( vArtP, aO ); float aLow = aP.y < -20.0 ? aP.y + 40.0 : aP.y;
  /* на тонких гранях сглаживание выносит цвет вершин за край треугольника: без границ видны чёрные и белые точки */
  diffuseColor.rgb = clamp( diffuseColor.rgb, 0.0, 1.3 ); roughnessFactor = clamp( roughnessFactor, 0.04, 1.0 ); metalnessFactor = clamp( metalnessFactor, 0.0, 1.0 );
  /* ветви по униформам: на всю палитру одна программа, ненужное карта не читает */
  vec3 aD = vec3( 0.5 ), aD2 = vec3( 0.5 );
  if ( kSURF > 0.5 ) {
    aD = texture2D( tDetail, aU * 0.31 ).rgb; aD2 = texture2D( tDetail, aU * 1.37 + 0.37 ).rgb;
  { float k = ( ( aD.r - 0.5 ) * 0.8 + ( aD2.r - 0.5 ) * 0.35 + ( aD2.g - 0.5 ) * 0.22 ) * kGRIME;
    diffuseColor.rgb *= clamp( 1.0 + k, 0.3, 1.5 ); roughnessFactor = clamp( roughnessFactor - k * 0.35, 0.04, 1.0 );
    k = aD2.b * kSCRATCH; roughnessFactor = min( roughnessFactor + k * 0.25, 1.0 ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.25 + 0.03, k * 0.5 ); }
  }
  if ( kBRUSH.y > 0.0 ) { /* шлифовка: сила, плиток на метр, окалина, по развёртке ли */
    vec2 u = kBRUSH.w > 0.5 ? vUv : aU; vec3 s = texture2D( tBrush, u * vec2( 0.42, 0.26 ) ).rgb; float k = ( s.b - 0.4 ) * kBRUSH.z;
    diffuseColor.rgb *= 1.0 - k * vec3( 0.60, 0.54, 0.46 ); roughnessFactor = clamp( roughnessFactor + k * 0.35, 0.05, 1.0 ); metalnessFactor *= 1.0 - max( k, 0.0 ) * 0.5;
    s = texture2D( tBrush, u * kBRUSH.y ).rgb; k = ( ( s.r - 0.5 ) * kROLL.x + ( s.g - 0.5 ) * kROLL.y ) * kBRUSH.x;
    diffuseColor.rgb *= 1.0 + k; roughnessFactor = clamp( roughnessFactor + k * 0.45, 0.05, 1.0 );
    if ( kROLL.z > 0.0 ) { /* матовое зерно без направления */
      k = ( texture2D( tDetail, u * 2.3 ).g - 0.5 ) * kROLL.z; diffuseColor.rgb *= 1.0 + k; roughnessFactor = clamp( roughnessFactor - k * 0.5, 0.05, 1.0 ); }
    if ( kROLL.w > 0.0 ) { /* медь: крупные пятна окисла от розового к бурому */
      k = smoothstep( 0.20, 0.95, texture2D( tDetail, u * 0.23 + 0.21 ).r ) * kROLL.w;
      diffuseColor.rgb *= mix( vec3( 1.03, 1.03, 1.05 ), vec3( 0.86, 0.72, 0.66 ), k ); roughnessFactor = clamp( roughnessFactor + k * 0.16, 0.05, 1.0 ); } }
  if ( kFIBER.w > 0.0 )
    diffuseColor.rgb *= 1.0 + dot( texture2D( tFiber, aU * kFIBER.w ).rgb - vec3( 0.45, 0.55, 0.70 ), kFIBER.rgb );
  if ( kSURF > 0.5 ) {
  { vec2 q = texture2D( tRelief, aU * kPEEL.y ).rg * 2.0 - 1.0; vec3 w = abs( aO );
    vec3 b = w.y > max( w.x, w.z ) ? vec3( q.x, 0.0, q.y ) : w.x > w.z ? vec3( 0.0, q.y, q.x ) : vec3( q.x, q.y, 0.0 );
    normal = normalize( normal + normalMatrix * b * kPEEL.x ); }
  /* выпуклое ребро: нормаль расходится быстрее, чем точка */
  { vec3 nx = dFdx( nonPerturbedNormal ), ny = dFdy( nonPerturbedNormal ), px = dFdx( vViewPosition ), py = dFdy( vViewPosition );
    float c = -( dot( nx, px ) + dot( ny, py ) ) / max( dot( px, px ) + dot( py, py ), 1e-9 );
    float k = smoothstep( 40.0, 150.0, c ) * smoothstep( 0.50, 0.72, aD2.r * 0.6 + aD.r * 0.5 ) * kWEAR;
    diffuseColor.rgb = mix( diffuseColor.rgb, kUNDER, k * 0.65 ); roughnessFactor = mix( roughnessFactor, 0.45, k ); }
  { float k = ( 1.0 - smoothstep( 0.0, 0.34, aLow + ( aD.r - 0.5 ) * 0.22 ) ) * ( 1.0 - abs( aG.y ) * 0.6 ) + smoothstep( 0.92, 1.0, aG.y ) * aD.r * 0.12;
    k *= kDUST; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.36, 0.32, 0.25 ), k * 0.5 ); roughnessFactor = mix( roughnessFactor, 0.92, k ); metalnessFactor *= 1.0 - k * 0.7; }
  }
  #ifdef ART_FLOOR
  { vec3 a = texture2D( tDetail, aP.xz * 0.083 ).rgb, b = texture2D( tDetail, aP.xz * 0.9 ).rgb; float c = texture2D( tDetail, aP.zx * 0.031 + 0.4 ).r;
    float k = ( a.r - 0.5 ) * 0.10 + ( c - 0.5 ) * 0.08 + ( b.g - 0.5 ) * 0.09; diffuseColor.rgb *= 1.0 + k;
    /* швы заливки: шаг 4.35 на 4.575 м, в стороне от подписей */
    const vec2 q = vec2( 4.35, 4.575 );
    vec2 g = abs( fract( ( aP.xz - vec2( 0.0, 1.2 ) ) / q + 0.5 ) - 0.5 ) * q, w = fwidth( aP.xz ) + 0.004;
    vec2 j = 1.0 - smoothstep( vec2( 0.009 ), vec2( 0.009 ) + w, g ); float s = max( j.x, j.y ) * min( 1.0, 0.018 / max( w.x, w.y ) + 0.35 );
    /* дорожки: где ходят и ездят, заливка вытерта — светлее и матовее */
    float t = min( artLane( aP.xz, vec2( -7.2, 6.45 ), vec2( 11.8, 6.55 ) ), min( artLane( aP.xz, vec2( -8.2, 1.4 ), vec2( -7.2, 6.45 ) ),
      min( artLane( aP.xz, vec2( -7.0, -0.6 ), vec2( -6.4, -4.9 ) ), min( artLane( aP.xz, vec2( -6.4, -4.9 ), vec2( 2.6, -4.7 ) ), artLane( aP.xz, vec2( 3.6, 1.7 ), vec2( 9.9, -2.4 ) ) ) ) ) );
    t = ( 1.0 - smoothstep( 0.15, 1.05, t + ( a.r - 0.5 ) * 0.9 ) ) * ( 0.7 + 0.6 * b.r );
    diffuseColor.rgb *= ( 1.0 + 0.05 * t ) * ( 1.0 - 0.34 * s );
    roughnessFactor = clamp( roughnessFactor + ( a.r - 0.45 ) * 0.22 + ( c - 0.5 ) * 0.30 + b.b * 0.2 + t * 0.20 + s * 0.3, 0.14, 1.0 ); }
  #endif`;
/** Свои источники: лампы, дуга, заполняющий и контровой свет. Идёт после карты окружения. */
const light = (level: number) => /* glsl */ `
  { vec3 N = ( vec4( normal, 0.0 ) * viewMatrix ).xyz, V = normalize( cameraPosition - aP ), R = reflect( -V, N );
    float NV = clamp( dot( N, V ), 1e-3, 1.0 ), al = max( material.roughness * material.roughness, 0.004 ), hall = artHall( aP );
    vec3 E = vec3( 0.0 ), S = vec3( 0.0 );
    /* глаз привыкает к дуге: всё прочее в кабине темнеет, шов и искры светятся */
    float dim = 1.0 - 0.6 * aHEAT * aTINT.w * ( aTINT.w > 0.5 ? artCabin( aP ) : 0.0 );
    reflectedLight.directDiffuse *= dim; reflectedLight.directSpecular *= dim;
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
    irradiance *= dim; radiance *= dim; E *= dim; S *= dim;
    if ( aARC.w > 0.002 ) {
      vec3 l = aARC.xyz - aP; float d2 = dot( l, l ), d = sqrt( d2 ); l /= d;
      float in0 = aTINT.w > 0.5 ? artCabin( aP ) : 1.0; vec3 col = aTINT.rgb * mix( vec3( 0.42, 0.16, 0.03 ), vec3( 1.0 ), in0 );
      float k = aARC.w * exp( -d * 0.9 ) / ( 0.035 + d2 ); vec3 e = col * k;
      E += e * max( dot( N, l ) * 0.8 + 0.2, 0.0 );
      S += e * min( artSpec( N, V, l, al + 0.03, NV ), 12.0 );
      /* стекло кожуха подсвечено изнутри */
      totalEmissiveRadiance += diffuseColor.rgb * aTINT.rgb * aARC.w * kGLASS * 0.9 / ( 0.6 + d2 );
    }
    E += ( irradiance + E ) * kFUZZ * ( 1.0 - NV ) * ( 1.0 - NV ) + irradiance * kTHIN * 0.5;
    irradiance += E; radiance += S;
  }`;
let done = false;
export function patchStandard(tex: (n: string) => THREE.Texture | null, level: number) {
  if (done) return;
  done = true;
  const L = THREE.ShaderLib.physical;
  L.uniforms.uArt = artUniform;
  // у чужих материалов без dress() все особенности нулевые
  L.uniforms.uLook = { value: Array.from({ length: 7 }, () => new THREE.Vector4()) };
  for (const [u, n] of [
    ['tDetail', 'detail'],
    ['tRelief', 'relief'],
    ['tBrush', 'brush'],
    ['tFiber', 'fiber'],
  ])
    L.uniforms[u] = { value: sharedTexture(tex(n)) };
  // чужой материал без dress() получает те же программы, что библиотечный
  THREE.MeshStandardMaterial.prototype.onBeforeCompile = setLook;
  let v = L.vertexShader;
  const uv = '#ifndef USE_UV\n  #define USE_UV\n#endif\n';
  v = swap(uv + v, '#include <common>', '#include <common>\nvarying vec3 vArtP, vArtN;');
  v = swap(
    v,
    'vViewPosition = - mvPosition.xyz;',
    `vViewPosition = - mvPosition.xyz; vArtP = position; vArtN = normal;
	#ifdef USE_INSTANCING
	  vArtP += instanceMatrix[ 3 ].xyz;
	#endif`,
  );
  L.vertexShader = v;
  let s = uv + L.fragmentShader;
  s = swap(s, '#include <lights_pars_begin>', '#include <lights_pars_begin>\n' + COMMON);
  s = swap(s, '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + SURFACE);
  s = swap(
    s,
    '#include <emissivemap_fragment>',
    `#include <emissivemap_fragment>
  if ( kGLOW > 0.5 ) totalEmissiveRadiance *= kGLOW < 1.5 ? aENV.y : aFCOL.w;`,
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
    `if ( kGLASS > 0.5 ) { /* стекло почти не рассеивает свет; солнечный зайчик на плоской панели ограничен */ totalDiffuse *= 1.2; totalSpecular = 0.6 * totalSpecular / ( 1.0 + totalSpecular ); float k = clamp( max( totalSpecular.r, max( totalSpecular.g, totalSpecular.b ) ), 0.0, 1.0 ), a = diffuseColor.a; diffuseColor.a = a + ( 1.0 - a ) * k;
      outgoingLight = ( ( totalDiffuse + totalEmissiveRadiance ) * a + totalSpecular ) / max( diffuseColor.a, 1e-3 );
      if ( kDUST > 0.0 ) { /* пыль у рам кожуха: только кромка панели, середина чистая */
        vec3 p = vArtP; float e = min( abs( abs( p.x ) - 0.74 ), abs( abs( p.x ) - 2.17 ) ); if ( abs( vArtN.x ) > 0.5 ) e = 1.0;
        e = min( e * 1.6, min( abs( p.y - 0.05 ), abs( p.y - 0.39 ) + step( p.y, 0.388 ) ) ); if ( vArtN.y > 0.95 ) e = min( e, min( abs( p.z - 1.91 ), abs( p.z - 0.12 ) ) );
        float n = texture2D( tDetail, aU * 1.9 ).r, d = ( 1.0 - smoothstep( 0.0, 0.03 + 0.08 * n, e ) ) * ( 0.5 + 0.5 * n ) * kDUST;
        outgoingLight = mix( outgoingLight, vec3( 0.80, 0.62, 0.42 ) * totalDiffuse / max( diffuse, vec3( 0.05 ) ), d ); diffuseColor.a = mix( diffuseColor.a, 1.0, d ); } }
  #include <opaque_fragment>`,
  );
  L.fragmentShader = s;
}
/** Подставить числа материала; функция одна на всех, поэтому программы у материалов общие. */
function setLook(this: THREE.Material, p: THREE.WebGLProgramParametersWithUniforms) {
  if ((this as any).artLook) p.uniforms.uLook = { value: (this as any).artLook };
}
/** Включить особенности материала; clone() их сохраняет. surf — фактура (на слабых телефонах выключена). */
export function dress<T extends THREE.MeshStandardMaterial>(m: T, k: Look, surf = true): T {
  const d = (m.defines ??= {}),
    v = (x = 0, y = 0, z = 0, w = 0) => new THREE.Vector4(x, y, z, w),
    under = new THREE.Color(k.under ?? 0x9a9c98),
    fk = k.fiberK ?? 0.3;
  (m as any).artLook = [
    v(k.grime, k.scratch, k.wear, k.dust),
    v(k.peel, 1 / (k.peelT ?? 0.32), k.fuzz, k.thin),
    v(k.brush, k.brush || k.scale ? 1 / (k.brushT ?? 0.5) : 0, k.scale, k.uv ? 1 : 0),
    v(k.fiber === 1 ? fk : 0, k.fiber === 2 ? fk : 0, k.fiber === 3 ? fk : 0, surf && k.fiber ? 1 / (k.fiberT ?? 0.4) : 0),
    v(under.r, under.g, under.b, k.glow),
    v(surf && !k.floor && !k.glow && !k.glass ? 1 : 0, k.glass ? 1 : 0),
    v(k.fine ?? 0.75, k.roll ?? 0.5, surf ? k.grain : 0, k.patina),
  ];
  if (k.floor) d.ART_FLOOR = 1;
  m.onBeforeCompile = setLook;
  m.clone = (() => {
    const c = new (m.constructor as new () => T)().copy(m);
    c.defines = { ...m.defines };
    return dress(c, k, surf);
  }) as any;
  return m;
}
