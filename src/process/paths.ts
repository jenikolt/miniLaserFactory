// Свет в волокне: светящиеся жилы по кривым и бегущие по ним фотоны.
import * as THREE from 'three';
import { rng } from '../core/anim';
import { sweepGeo } from '../world/kit';
import { additive, NOISE, OUT, type U } from './glsl';

const N = 512;
export interface Line {
  curve: THREE.Curve<THREE.Vector3>;
  /** Радиус свечения жилы и вид света (см. шейдер экспоната). */
  r: number;
  kind: number;
  n?: number;
}
/** Точки кривых в текстуре: строка — кривая, N точек через равную длину. */
export function pathTexture(curves: THREE.Curve<THREE.Vector3>[]) {
  const d = new Float32Array(N * curves.length * 4),
    v = new THREE.Vector3();
  curves.forEach((c, j) => {
    for (let i = 0; i < N; i++) {
      c.getPointAt(i / (N - 1), v);
      d.set([v.x, v.y, v.z, c.getLength()], (j * N + i) * 4);
    }
  });
  const t = new THREE.DataTexture(d, N, curves.length, THREE.RGBAFormat, THREE.FloatType);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
}
/** GLSL: точка кривой row на доле s (0..1). */
export const PATH = /* glsl */ `uniform highp sampler2D uPath;
vec3 along(float row,float s){ float f=clamp(s,0.,1.)*${(N - 1).toFixed(1)}; int i=int(floor(f)); vec3 a=texelFetch(uPath,ivec2(i,int(row+.5)),0).xyz,b=texelFetch(uPath,ivec2(min(i+1,${N - 1}),int(row+.5)),0).xyz; return mix(a,b,fract(f)); }`;

/** Все жилы одной сеткой. light — GLSL: vec3 light(float kind,float s) — цвет в точке кривой. */
export function fibers(lines: Line[], uniforms: U, light: string) {
  const pos: number[] = [],
    nor: number[] = [],
    at: number[] = [],
    idx: number[] = [];
  lines.forEach((l, row) => {
    const g = sweepGeo(l.curve.getSpacedPoints(l.n ?? 60), l.r, 8, false),
      o = pos.length / 3,
      len = l.curve.getLength(),
      u = g.attributes.uv;
    pos.push(...(g.attributes.position.array as Float32Array));
    nor.push(...(g.attributes.normal.array as Float32Array));
    for (let i = 0; i < u.count; i++) at.push(l.kind, u.getX(i) / len, row);
    for (const i of g.index!.array) idx.push(i + o);
    g.dispose();
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('info', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(idx);
  const m = new THREE.Mesh(
    g,
    additive(
      uniforms,
      `attribute vec3 info; varying vec3 vI,vN,vV; void main(){ vI=info; vN=normalMatrix*normal; vec4 m=modelViewMatrix*vec4(position,1.); vV=-m.xyz; gl_Position=projectionMatrix*m; }`,
      `varying vec3 vI,vN,vV; ${NOISE}${light}
      void main(){ float f=abs(dot(normalize(vN),normalize(vV))); vec3 c=light(vI.x,vI.y,vI.z); gl_FragColor=vec4(c*(.25+.9*f*f*f),min(.85,.9*f*max(c.r,c.b))); ${OUT} }`,
    ),
  );
  m.renderOrder = 5;
  m.userData.dynamic = true;
  return m;
}
/** Точки света. body — GLSL: void dot4(vec4 s,float i,out vec3 p,out float size,out vec3 col). */
export function photons(n: number, uniforms: U, body: string, seed = 9) {
  const g = new THREE.InstancedBufferGeometry(),
    r = rng(seed);
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute(
    'seed',
    new THREE.InstancedBufferAttribute(
      new Float32Array(n * 4).map(() => r()),
      4,
    ),
  );
  g.instanceCount = n;
  const m = new THREE.Mesh(
    g,
    additive(
      uniforms,
      `attribute vec4 seed; varying vec3 vC; varying vec2 vQ; ${NOISE}${PATH}${body}
      void main(){ vec3 p,c; float s; dot4(seed,float(gl_InstanceID),p,s,c); vC=c; vQ=position.xy; vec4 m=modelViewMatrix*vec4(p,1.); m.xy+=position.xy*s; m.z+=s; gl_Position=s>0.?projectionMatrix*m:vec4(2.,2.,2.,1.); }`,
      `varying vec3 vC; varying vec2 vQ; void main(){ float r=length(vQ), a=exp(-r*r*5.)*(1.-smoothstep(.7,1.,r))+(1.-smoothstep(.2,.38,r))*.8; gl_FragColor=vec4(vC*a,0.); ${OUT} }`,
    ),
  );
  m.frustumCulled = false;
  m.renderOrder = 6;
  m.userData.dynamic = true;
  return m;
}
