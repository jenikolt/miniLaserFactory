// Эффекты считаются в вершинных шейдерах: CPU только меняет uniform'ы.
import * as THREE from 'three';

function quads(n) {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const s = new Float32Array(n * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random();
  g.setAttribute('seed', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = n; return g;
}
const HASH = 'float h(float a,float b){return fract(sin(a*127.1+b*311.7)*43758.5453);}';

export class Sparks {
  constructor(n = 230) {
    this.u = { uT: { value: 0 }, uA: { value: -10 }, uB: { value: -9 }, uP: { value: new THREE.Vector3() }, uE: { value: 1 }, uFall: { value: 0 } };
    this.mesh = new THREE.Mesh(quads(n), new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, premultipliedAlpha: true, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 seed; uniform float uT,uA,uB,uE,uFall; uniform vec3 uP; varying float vK; varying vec2 vQ; ${HASH}
      vec3 pos(vec3 v,float a){ vec3 p=vec3(v.x*a, v.y*a-4.4*a*a, v.z*a); if(uFall<.5) p.y=abs(p.y)*(p.y<0.?.35:1.); return uP+p; }
      void main(){ float life=.22+.5*seed.x*seed.x, f=uT/life+seed.y*7., cy=floor(f), age=fract(f)*life, b=uT-age;
        float r1=h(seed.z,cy),r2=h(seed.w,cy+3.),r3=h(seed.x,cy+9.), an=r1*6.2832, sp=(.35+1.9*r2*r2)*uE;
        vec3 v=vec3(cos(an)*sp,(.3+1.7*r3)*uE*(uFall>.5?-.6:1.),sin(an)*sp);
        vK=age/life; vQ=position.xy; float on=step(uA,b)*step(b,uB);
        vec4 a=projectionMatrix*viewMatrix*vec4(pos(v,age),1.), c=projectionMatrix*viewMatrix*vec4(pos(v,max(0.,age-.028)),1.);
        vec2 d=a.xy/a.w-c.xy/c.w; float l=length(d); d=l>1e-5?d/l:vec2(0.,1.); vec2 nn=vec2(-d.y,d.x);
        float w=(.011+.009*seed.w)*on*projectionMatrix[1][1]/a.w;
        a.xy=mix(c.xy/c.w,a.xy/a.w,position.y*.5+.5)*a.w+(nn*position.x*w+d*position.y*w)*a.w; gl_Position=on>.5?a:vec4(2.,2.,2.,1.); }`,
      fragmentShader: `varying float vK; varying vec2 vQ; void main(){ float e=1.-abs(vQ.x); vec3 c=mix(vec3(1.,.93,.7),vec3(1.,.36,.06),vK); float a=min(1.,e*1.6)*(1.-vK*vK); gl_FragColor=vec4(c*a*1.15,a*.7); }`,
    }));
    this.mesh.frustumCulled = false; this.on = false;
  }
  set(on) { if (on === this.on) return; this.on = on; if (on) { this.u.uA.value = this.u.uT.value; this.u.uB.value = 1e9; } else this.u.uB.value = this.u.uT.value; }
}

/** Клубы: дым, пар, облачко огнетушителя. */
export class Puffs {
  constructor({ n = 12, color = 0xffffff, size = 0.12, rise = 0.5, spread = 0.1, life = 1.6, alpha = 0.3, drift = [0, 0, 0] }) {
    this.u = { uT: { value: 0 }, uA: { value: -10 }, uB: { value: -9 }, uP: { value: new THREE.Vector3() }, uC: { value: new THREE.Color(color) }, uS: { value: new THREE.Vector4(size, rise, spread, life) }, uD: { value: new THREE.Vector3(...drift) }, uAl: { value: alpha } };
    this.mesh = new THREE.Mesh(quads(n), new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false,
      vertexShader: `attribute vec4 seed; uniform float uT,uA,uB; uniform vec3 uP,uD; uniform vec4 uS; varying float vK; varying vec2 vQ; ${HASH}
      void main(){ float life=uS.w*(.7+.6*seed.x), f=uT/life+seed.y*5., cy=floor(f), k=fract(f), age=k*life, b=uT-age, on=step(uA,b)*step(b,uB);
        vec3 p=uP+vec3(h(seed.x,cy)-.5,0.,h(seed.z,cy)-.5)*uS.z*(1.+k*2.)+vec3(0.,uS.y*age,0.)+uD*age*age;
        vK=k; vQ=position.xy; vec4 m=viewMatrix*vec4(p,1.); m.xy+=position.xy*uS.x*(.4+k)*on; gl_Position=projectionMatrix*m; }`,
      fragmentShader: `uniform vec3 uC; uniform float uAl; varying float vK; varying vec2 vQ; void main(){ float a=smoothstep(1.,.1,length(vQ))*uAl*smoothstep(0.,.15,vK)*(1.-vK); gl_FragColor=vec4(uC,a); }`,
    }));
    this.mesh.frustumCulled = false; this.on = false;
  }
  set(on) { if (on === this.on) return; this.on = on; if (on) { this.u.uA.value = this.u.uT.value; this.u.uB.value = 1e9; } else this.u.uB.value = this.u.uT.value; }
}

let glowTex;
export function glow(color, size) {
  if (!glowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.65)'); g.addColorStop(0.45, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); glowTex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true })); s.scale.setScalar(size); return s;
}
