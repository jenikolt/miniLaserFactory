// Общие куски шейдеров: шум, цвет раскалённого металла, вывод цвета; приглушение библиотечных материалов.
import * as THREE from 'three';

export const NOISE = /* glsl */ `
float h1(float a,float b){ return fract(sin(a*127.1+b*311.7)*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i.x,i.y),h1(i.x+1.,i.y),f.x),mix(h1(i.x,i.y+1.),h1(i.x+1.,i.y+1.),f.x),f.y); }
float fbm(vec2 p){ return .55*vn(p)+.3*vn(p*2.13+7.3)+.15*vn(p*4.31+3.1); }
`;
/** Цвет нагретого металла: 0 холодный, 0.35 тёмно-красный, 0.65 оранжевый, 1 соломенно-белый. Без пересвета: до 2 — добавит bloom. */
export const HEAT = /* glsl */ `
vec3 heatRamp(float t){
  vec3 c=mix(vec3(0.),vec3(.42,.022,.004),smoothstep(0.,.34,t));
  c=mix(c,vec3(1.15,.17,.018),smoothstep(.3,.6,t));
  c=mix(c,vec3(1.7,.68,.12),smoothstep(.55,.82,t));
  return mix(c,vec3(1.95,1.5,.85),smoothstep(.8,1.,t)); }
`;
/** Цвета побежалости: 0 соломенный (слабый нагрев), 0.5 пурпурный, 1 синий. */
export const TEMPER = /* glsl */ `
vec3 temper(float k){ vec3 a=vec3(.86,.62,.24),b=vec3(.42,.16,.4),c=vec3(.16,.3,.62); return k<.5?mix(a,b,k*2.):mix(b,c,k*2.-1.); }
`;
/** Вывод цвета в линейном пространстве: сам решает, идёт ли кадр прямо на экран или в цель постобработки. */
export const OUT = /* glsl */ `
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;
/** Условные цвета света: накачка 0.98 мкм и луч 1.07 мкм на деле невидимы. */
export const PUMP = new THREE.Color(0.62, 0.1, 0.85);
export const LASER = new THREE.Color(1.0, 0.2, 0.1);

/** Комментарии в шейдер не отправляем: не все драйверы терпят кириллицу. */
export const strip = (s: string) => s.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
export interface U {
  [k: string]: { value: any };
}
/** Слой света. Альфа в шейдере — насколько он закрывает фон: 0 — чистое сложение, больше — насыщеннее на светлом. */
export function additive(uniforms: U, vertexShader: string, fragmentShader: string, side: THREE.Side = THREE.FrontSide) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: strip(vertexShader),
    fragmentShader: strip(fragmentShader),
    side,
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  });
}
/** Обычный материал с вставками в шейдер. Ключ нужен three, чтобы не путать программы. */
export function patched(
  m: THREE.MeshStandardMaterial,
  key: string,
  uniforms: U,
  edit: (s: { vertexShader: string; fragmentShader: string }) => void,
) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms);
    edit(s);
    s.vertexShader = strip(s.vertexShader);
    s.fragmentShader = strip(s.fragmentShader);
  };
  m.customProgramCacheKey = () => key;
  return m;
}
export interface Dim {
  value: THREE.Vector2;
}
/** Уровень узла: x — яркость (1 — обычная), y — подсветка контура. */
export const dim = (): Dim => ({ value: new THREE.Vector2(1, 0) });
const dimmed = new Map<string, THREE.Material>();
let nextDim = 0;
const ids = new WeakMap<Dim, number>();
/** Копия материала, которую можно приглушить или подсветить целым узлом. Прозрачные и светящиеся тоже годятся. */
export function dimmable(m: THREE.Material, u: Dim): THREE.Material {
  if (m.userData.dim) return m;
  if (!ids.has(u)) ids.set(u, nextDim++);
  const key = m.uuid + ids.get(u);
  let c = dimmed.get(key);
  if (c) return c;
  c = m.clone();
  c.name = m.name;
  c.userData.dim = true;
  const own = m.customProgramCacheKey.call(m);
  c.onBeforeCompile = (s, r) => {
    m.onBeforeCompile.call(m, s, r);
    s.uniforms.uDim = u;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uDim;').replace(
      '#include <opaque_fragment>',
      `{ float g=dot(outgoingLight,vec3(.3,.5,.2)); outgoingLight=mix(vec3(g)*vec3(.8,.92,1.),outgoingLight,uDim.x*.7+.3)*(.16+.84*uDim.x);
        #ifdef STANDARD
        outgoingLight+=vec3(1.,.72,.42)*uDim.y*pow(1.-abs(dot(normalize(vViewPosition),normal)),2.5)*.55;
        #endif
        }
        #include <opaque_fragment>`,
    );
  };
  c.customProgramCacheKey = () => own + ':dim';
  dimmed.set(key, c);
  return c;
}
/** Перевести все сетки узла на приглушаемые копии. */
export function dimTree(o: THREE.Object3D, u: Dim) {
  o.traverse(q => {
    const m = q as THREE.Mesh;
    if (!m.isMesh || (m.material as any).isShaderMaterial) return;
    m.material = Array.isArray(m.material) ? m.material.map(x => dimmable(x, u)) : dimmable(m.material, u);
  });
}
