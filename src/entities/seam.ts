// Шов: чёрная щель, остывающая кромка и узкая полоса побежалости. Один материал на всю игру — программа собирается однажды.
import * as THREE from 'three';
/** Чем оставлен след: нагар 0..1, перегрев 0..1, окисление 0..1 (кислород — около единицы, азот — ноль). */
export interface Trace {
  burn: number;
  heat: number;
  ox: number;
}
/** Время реза, стоянка после него и сам след: свои у каждого листа. */
export const seamState = () => ({
  uT: { value: -1 },
  uRest: { value: 0 },
  uFrom: { value: 0 },
  uBurn: { value: new THREE.Vector3(0.2, 0.2, 0) },
});
export type SeamState = ReturnType<typeof seamState>;
/** Плёнка окисла толще у горячей кромки: синее → фиолетовое → бронза → солома → чистый металл. Линейные цвета. */
export const TEMPER: [number, number, number][] = [
  [0.5, 0.33, 0.09],
  [0.3, 0.12, 0.05],
  [0.14, 0.06, 0.15],
  [0.06, 0.1, 0.22],
];
/** Ширина полосы, м: азот оставляет ниточку, кислород и перегрев — заметную кайму. */
export const temperWidth = (t: Trace) => 0.0045 + 0.008 * t.heat + 0.003 * t.ox;
/** Половина ширины ленты шва, м. */
export const SEAM_W = 0.034;
const v = (c: number[]) => `vec3(${c.map(x => x.toFixed(3)).join()})`;
let shared: THREE.ShaderMaterial | null = null;
function material() {
  return (shared ??= new THREE.ShaderMaterial({
    name: 'seam',
    uniforms: seamState(),
    transparent: true,
    depthWrite: false,
    premultipliedAlpha: true,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    vertexShader:
      'attribute float aS,aT; varying float vS,vT; void main(){ vS=aS; vT=aT; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float uT,uRest,uFrom; uniform vec3 uBurn; varying float vS,vT; void main(){
      float age=uT-vT; if(age<0.) discard; if(vT<uFrom) age+=uRest;
      float s=abs(vS), hot=exp(-age*1.5), core=1.-smoothstep(.1,.2,s), halo=pow(1.-s,2.);
      vec3 h=mix(vec3(1.,.2,.02),vec3(1.,.8,.45),hot)*hot;
      /* f: 1 у щели, 0 на краю полосы; цвета проступают, когда металл остывает */
      float f=clamp(1.-(s-.14)*${SEAM_W.toFixed(4)}/(.0045+.008*uBurn.y+.003*uBurn.z),0.,1.);
      vec3 film=mix(${v(TEMPER[0])},${v(TEMPER[1])},smoothstep(.2,.5,f));
      film=mix(mix(film,${v(TEMPER[2])},smoothstep(.45,.75,f)),${v(TEMPER[3])},smoothstep(.72,.95,f));
      film=mix(film,vec3(.035,.03,.032),uBurn.z*smoothstep(.35,.85,f)*.8);
      float t=smoothstep(0.,.35,f)*(.3+.4*max(uBurn.y,uBurn.z))*(1.-exp(-age*.9)),
        soot=halo*halo*uBurn.x*(.15+.4*uBurn.z), a=clamp(core*.88,0.,1.), k=1.-(1.-soot)*(1.-t);
      vec3 rim=mix(vec3(.05,.035,.04),film,t/max(t+soot*(1.-t),1e-3));
      vec3 col=mix(rim*k,vec3(.02,.018,.02),a);
      gl_FragColor=vec4(col+h*(core*3.2+halo*.9),a+k*(1.-a));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  }));
}
/** Сетка шва: перед отрисовкой общий материал получает числа своего листа. */
export function seamMesh(g: THREE.BufferGeometry, u: SeamState) {
  const mat = material(),
    m = new THREE.Mesh(g, mat);
  m.frustumCulled = false;
  m.renderOrder = 2;
  m.onBeforeRender = () => {
    const q = mat.uniforms as unknown as SeamState;
    q.uT.value = u.uT.value;
    q.uRest.value = u.uRest.value;
    q.uFrom.value = u.uFrom.value;
    q.uBurn.value.copy(u.uBurn.value);
    mat.uniformsNeedUpdate = true;
  };
  return m;
}
const rolled = new Map<THREE.Material, THREE.Material>();
/** Металл деталей и обрезков, у которых рисунок проката продолжает лист: место в листе — в атрибуте aSheet экземпляра. */
export function rolledMat(src: THREE.Material, level: number): THREE.Material {
  // на слабых устройствах лишняя программа дороже совпадения рисок
  if (!level) return src;
  let m = rolled.get(src);
  if (m) return m;
  m = src.clone();
  const look = m.onBeforeCompile;
  m.onBeforeCompile = function (this: THREE.Material, p, r) {
    look.call(this, p, r);
    p.vertexShader = p.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aSheet;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvUv += aSheet;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvArtP = position + vec3( aSheet, 0.0 );');
  };
  m.customProgramCacheKey = () => 'sheet-part';
  rolled.set(src, m);
  return m;
}
/** Место каждой детали в листе. */
export function onSheet(g: THREE.BufferGeometry, items: readonly { x: number; y: number }[]) {
  g.setAttribute('aSheet', new THREE.InstancedBufferAttribute(new Float32Array(items.flatMap(i => [i.x, i.y])), 2));
  return g;
}
