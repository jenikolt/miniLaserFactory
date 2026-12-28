// Частицы на видеокарте: искры-штрихи, клубы, блики. CPU меняет только uniform'ы.
import * as THREE from 'three';
import { rng } from '../core/anim';
import { NOISE, HEAT, OUT, strip, type U } from './glsl';

function quads(n: number, seed: number) {
  const g = new THREE.InstancedBufferGeometry(),
    r = rng(seed),
    s = new Float32Array(n * 4).map(() => r());
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('seed', new THREE.InstancedBufferAttribute(s, 4));
  g.instanceCount = n;
  return g;
}
/** Поток частиц, который можно включать и выключать: родившиеся доживают свой век. */
export class Flow {
  mesh: THREE.Mesh;
  on = false;
  constructor(
    public u: U,
    geo: THREE.BufferGeometry,
    mat: THREE.ShaderMaterial,
    order: number,
  ) {
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = order;
    this.mesh.userData.dynamic = true;
  }
  set(on: boolean) {
    if (on === this.on) return;
    this.on = on;
    if (on) {
      this.u.uA.value = this.u.uT.value;
      this.u.uB.value = 1e9;
    } else this.u.uB.value = this.u.uT.value;
  }
  /** Поток идёт давно: не ждать разгона (первый кадр экспоната). */
  warm() {
    this.on = true;
    this.u.uA.value = -1e3;
    this.u.uB.value = 1e9;
  }
}
const gate = (): U => ({ uT: { value: 0 }, uA: { value: -10 }, uB: { value: -9 } });

export interface StreakSpec {
  n: number;
  seed: number;
  uniforms: U;
  /** Хвост штриха, секунды полёта. */
  tail: number;
  /** GLSL: float life(vec4 s); vec3 at(vec4 s,float c,float a) — место через a секунд; vec4 look(vec4 s,float c,float k) — цвет и полуширина, м. */
  body: string;
  /** Доля прибавления к фону: 1 — чистый свет, 0 — непрозрачная частица. */
  add?: number;
  order?: number;
}
export function streaks(o: StreakSpec) {
  const u: U = { ...gate(), ...o.uniforms };
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: /* glsl */ `attribute vec4 seed; uniform float uT,uA,uB; varying vec4 vC; varying vec2 vQ;
    ${NOISE}${HEAT}
    ${strip(o.body)}
    void main(){
      float L=life(seed), f=uT/L+seed.y*7., cy=floor(f), k=fract(f), age=k*L, born=uT-age;
      vec4 l=look(seed,cy,k); float on=step(uA,born)*step(born,uB)*step(1e-5,l.a);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(at(seed,cy,age),1.), c=projectionMatrix*modelViewMatrix*vec4(at(seed,cy,max(0.,age-${o.tail.toFixed(4)})),1.);
      float asp=projectionMatrix[1][1]/projectionMatrix[0][0];
      vec2 d=(a.xy/a.w-c.xy/c.w)*vec2(asp,1.); float n=length(d); d=n>1e-5?d/n:vec2(0.,1.);
      float w=max(.0016,l.a*projectionMatrix[1][1]/a.w);
      vec2 o=(vec2(-d.y,d.x)*position.x+d*position.y)*w*(position.y>0.?1.:.3)/vec2(asp,1.);
      vec4 p=position.y>0.?a:c; p.xy+=o*p.w; vQ=position.xy; vC=vec4(l.rgb,1.);
      gl_Position=on>.5?p:vec4(2.,2.,2.,1.); }`,
    fragmentShader: /* glsl */ `varying vec4 vC; varying vec2 vQ;
    void main(){ float e=1.-abs(vQ.x), a=min(1.,e*1.7)*(.35+.65*(vQ.y*.5+.5))*(1.-smoothstep(.8,1.,abs(vQ.y)));
      gl_FragColor=vec4(vC.rgb*a,a*${(1 - (o.add ?? 0.6)).toFixed(3)}*min(1.,max(vC.r,max(vC.g,vC.b))*2.)); ${OUT} }`,
  });
  return new Flow(u, quads(o.n, o.seed), mat, o.order ?? 6);
}
export interface PuffSpec {
  n: number;
  seed: number;
  uniforms: U;
  /** GLSL: life, at — как у искр; vec4 look(s,c,k) — цвет и плотность; float size(s,c,k) — радиус, м. */
  body: string;
  order?: number;
}
export function puffs(o: PuffSpec) {
  const u: U = { ...gate(), ...o.uniforms };
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `attribute vec4 seed; uniform float uT,uA,uB; varying vec4 vC; varying vec2 vQ; varying float vS;
    ${NOISE}
    ${strip(o.body)}
    void main(){
      float L=life(seed), f=uT/L+seed.y*5., cy=floor(f), k=fract(f), age=k*L, born=uT-age, on=step(uA,born)*step(born,uB);
      vC=look(seed,cy,k); vS=seed.z*17.+cy; float r=(seed.w-.5)*2.4*k+seed.w*6.; vQ=position.xy;
      vec4 m=modelViewMatrix*vec4(at(seed,cy,age),1.); m.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*size(seed,cy,k)*on; gl_Position=projectionMatrix*m; }`,
    fragmentShader: /* glsl */ `varying vec4 vC; varying vec2 vQ; varying float vS; ${NOISE}
    void main(){ float a=(1.-smoothstep(.15,1.,length(vQ)))*(.45+.8*fbm(vQ*1.7+vS)); gl_FragColor=vec4(vC.rgb,vC.a*a); ${OUT} }`,
  });
  return new Flow(u, quads(o.n, o.seed), mat, o.order ?? 5);
}
let tex: THREE.CanvasTexture | undefined;
/** Мягкий блик лицом к камере. */
export function glow(color: THREE.ColorRepresentation, size: number, depthTest = true) {
  if (!tex) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d')!,
      g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [k, a] of [
      [0, 1],
      [0.12, 0.7],
      [0.3, 0.25],
      [0.6, 0.06],
      [1, 0],
    ])
      g.addColorStop(k, `rgba(255,255,255,${a})`);
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    tex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, color, blending: THREE.AdditiveBlending, depthWrite: false, depthTest, transparent: true }),
  );
  s.scale.setScalar(size);
  s.renderOrder = 8;
  s.userData.dynamic = true;
  return s;
}
