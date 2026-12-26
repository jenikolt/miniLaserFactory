// Рез в цехе: сноп искр под листом, брызги над ним, вспышка прожига, дым в вытяжку, раскалённый след. Пишет ctx.env.arc.
import * as THREE from 'three';
import type { Ctx, Process } from '../core/types';
import type { GasId } from '../game/schema';
import { clamp, damp } from '../core/anim';
import { glow, puffs, streaks } from './fx';
import { additive, HEAT, OUT, type U } from './glsl';

type Opts = Parameters<Process['cutting']>[0] & { gas?: GasId };
const TRAIL = 40,
  /** Дно ванны ниже верха листа, м. */
  TUB = 0.5;
export class ShopCut {
  root = new THREE.Group();
  private u: U = {
    uP: { value: new THREE.Vector3() },
    uD: { value: 0.02 },
    uDir: { value: new THREE.Vector2() },
    uGas: { value: 0 },
    uRough: { value: 0 },
    uBlind: { value: 0 },
    uPierce: { value: 0 },
    uHeat: { value: 0 },
  };
  private under;
  private over;
  private smoke;
  private core = glow(0xfff0d0, 0.1, false);
  private halo = glow(0xffa860, 0.7, false);
  private below = glow(0xff8030, 0.9);
  private trail: THREE.InstancedMesh | THREE.Mesh;
  private pts = Array.from({ length: TRAIL }, () => new THREE.Vector4(0, -99, 0, 9));
  private head = 0;
  private last = new THREE.Vector3(0, -99, 0);
  private to = { gas: 0, rough: 0, blind: 0, heat: 0 };
  private on = false;
  private pierce = false;
  private k = 0;
  private t = 0;
  private sleep = true;
  constructor(private ctx: Ctx) {
    const common = 'uniform vec3 uP; uniform float uD,uGas,uRough,uBlind,uPierce,uHeat; uniform vec2 uDir;';
    // основной поток: вниз в ванну, при отставании — назад от хода головы, о дно разбивается веером
    this.under = streaks({
      n: ctx.quality.level ? 300 : 160,
      seed: 3,
      uniforms: this.u,
      tail: 0.026,
      add: 0.75,
      order: 6,
      body: /* glsl */ `${common}
      float life(vec4 s){ return .26+.4*s.x; }
      vec3 at(vec4 s,float c,float a){ float r1=h1(s.x,c)-.5,r2=h1(s.z,c+3.)-.5,r3=h1(s.y,c+7.),w=.35+1.5*uRough+1.1*uGas+.6*uHeat;
        vec3 v=vec3(r1*w-uDir.x*(.25+uRough*1.3),-(1.7+1.5*r3),r2*w-uDir.y*(.25+uRough*1.3)), p=v*a+vec3(0.,-uD-2.5*a*a,0.); float f=-${TUB.toFixed(2)}-uD;
        if(p.y<f){ float o=f-p.y; p.y=f+min(.12,o*.4)*(.3+r3)+.01; p.xz+=normalize(vec2(r1+.03,r2))*o*.7; } return uP+p; }
      vec4 look(vec4 s,float c,float k){ float dens=(.45+.55*uGas)*(1.-.75*uBlind);
        vec3 col=heatRamp(clamp(mix(1.,.86,uGas)-k*.6,0.,1.)); col=mix(col,vec3(1.35,1.32,1.25),(1.-uGas)*.5*(1.-k)); return vec4(col*(1.-k*k),step(s.w,dens)*(.0045+.004*s.y+.006*uGas*step(.8,s.z))); }`,
    });
    // над листом: стелются по металлу; прожиг и недорез бьют вверх
    this.over = streaks({
      n: ctx.quality.level ? 220 : 120,
      seed: 4,
      uniforms: this.u,
      tail: 0.028,
      add: 0.75,
      order: 7,
      body: /* glsl */ `${common}
      float life(vec4 s){ return .2+.5*s.x*s.x*(1.+.5*max(uBlind,uPierce)); }
      vec3 at(vec4 s,float c,float a){ float r1=h1(s.x,c),r2=h1(s.z,c+3.),r3=h1(s.y,c+9.),f=max(uBlind,uPierce),an=r1*6.2832,sp=.3+1.7*r2*r2;
        vec3 v=vec3(cos(an)*sp,(.10+.7*r3*r3)+f*(1.1+1.9*r3),sin(an)*sp)*(.8+.35*f); v.xz-=uDir*uBlind*(.5+1.1*r3); vec3 p=v*a; p.y-=4.4*a*a; p.y=abs(p.y)*(p.y<0.?.32:1.)+.004; return uP+p; }
      vec4 look(vec4 s,float c,float k){ float dens=clamp(.10+.35*uRough+.18*uGas+uBlind+uPierce,0.,1.);
        vec3 col=heatRamp(clamp(mix(1.,.88,uGas)-k*.6,0.,1.)); return vec4(col*(1.-k*k),step(s.w,dens)*(.0042+.0045*s.y)); }`,
    });
    this.smoke = puffs({
      n: 34,
      seed: 8,
      uniforms: this.u,
      order: 5,
      body: /* glsl */ `${common}
      float life(vec4 s){ return 1.+.9*s.x; }
      float top(vec4 s){ return step(s.z,.22+.5*max(uBlind,uPierce)); }
      vec3 at(vec4 s,float c,float a){ float r1=h1(s.x,c)-.5,r2=h1(s.y,c+2.)-.5;
        if(top(s)>.5) return uP+vec3(r1*.3*a,.03+.34*a-.16*a*a,r2*.2*a-.28*a*a);
        return uP+vec3(r1*.8*a,-uD-.05-.5*a+.16*a*a,r2*.5*a-.35*a*a); }
      float size(vec4 s,float c,float k){ return (.05+.17*k)*(.7+.6*s.y)*(1.+.4*max(uBlind,uPierce)); }
      vec4 look(vec4 s,float c,float k){ return vec4(mix(vec3(.74,.77,.78),vec3(.55,.45,.38),uGas),smoothstep(0.,.18,k)*(1.-k)*(.13+.12*uRough+.12*uBlind+.06*uGas)); }`,
    });
    const q = new THREE.InstancedBufferGeometry();
    q.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3));
    q.setIndex([0, 2, 1, 0, 3, 2]);
    q.instanceCount = TRAIL;
    this.trail = new THREE.Mesh(
      q,
      additive(
        { uPts: { value: this.pts } },
        `uniform vec4 uPts[${TRAIL}]; varying vec2 vQ; varying float vK; void main(){ vec4 p=uPts[gl_InstanceID]; vK=p.w; vQ=position.xz; vec3 q=p.xyz+position*(.011+.006*exp(-p.w*4.)); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); if(p.w>1.6) gl_Position=vec4(2.,2.,2.,1.); }`,
        `varying vec2 vQ; varying float vK; ${HEAT} void main(){ float a=smoothstep(1.,.2,length(vQ)); gl_FragColor=vec4(heatRamp(clamp(.95-vK*.62,0.,1.))*a*.55,1.); ${OUT} }`,
        THREE.DoubleSide,
      ),
    );
    this.trail.frustumCulled = false;
    this.trail.renderOrder = 4;
    this.root.userData.dynamic = true;
    this.root.add(this.under.mesh, this.over.mesh, this.smoke.mesh, this.trail, this.below, this.halo, this.core);
    this.root.visible = false;
  }
  /** gas — подсказка снаружи: газ последнего режима. */
  set(o: Opts, gas: GasId) {
    this.on = o.on && !!o.pos;
    this.pierce = !!o.pierce;
    if (!this.on) return;
    this.sleep = false;
    const p = this.u.uP.value as THREE.Vector3,
      r = o.result,
      g = o.gas ?? gas;
    p.copy(o.pos!);
    if (o.d) this.u.uD.value = clamp(o.d, 0.002, 0.1);
    this.to.gas = g === 'o2' ? 1 : g === 'air' ? 0.35 : 0;
    this.to.rough = r ? clamp(r.lag * 0.7 + r.dross * 0.5, 0, 1) : 0.1;
    this.to.blind = r && !r.through ? 1 : 0;
    this.to.heat = r?.heat ?? 0;
  }
  update(dt: number) {
    if (this.sleep) return;
    this.t += dt;
    const { u, ctx } = this,
      p = u.uP.value as THREE.Vector3,
      dir = u.uDir.value as THREE.Vector2;
    this.root.visible = true;
    this.k = damp(this.k, this.on ? 1 : 0, this.on ? 30 : 9, dt);
    const s = 8;
    u.uGas.value = damp(u.uGas.value, this.to.gas, s, dt);
    u.uRough.value = damp(u.uRough.value, this.to.rough, s, dt);
    u.uBlind.value = damp(u.uBlind.value, this.to.blind, s, dt);
    u.uHeat.value = damp(u.uHeat.value, this.to.heat, s, dt);
    u.uPierce.value = damp(u.uPierce.value, +(this.on && this.pierce), 14, dt);
    // направление хода и след
    const dx = p.x - this.last.x,
      dz = p.z - this.last.z,
      go = Math.hypot(dx, dz);
    for (const q of this.pts) q.w += dt;
    if (this.on) {
      if (go > 1e-4 && go < 0.08) {
        dir.x = damp(dir.x, dx / go, 10, dt);
        dir.y = damp(dir.y, dz / go, 10, dt);
        for (let i = 0, n = Math.min(6, Math.ceil(go / 0.009)); i < n; i++) {
          const f = (i + 1) / n;
          this.pts[(this.head = (this.head + 1) % TRAIL)].set(this.last.x + dx * f, p.y + 0.002, this.last.z + dz * f, 0);
        }
      }
      this.last.copy(p);
    }
    for (const f of [this.under, this.over, this.smoke]) {
      f.u.uT.value += dt;
      f.set(this.on);
    }
    const fl = 0.86 + 0.14 * Math.sin(this.t * 83) * Math.sin(this.t * 57 + 1),
      pw = u.uPierce.value as number,
      k = this.k * fl;
    this.core.position.set(p.x, p.y + 0.012, p.z);
    this.halo.position.copy(this.core.position);
    this.below.position.set(p.x, p.y - u.uD.value - 0.16, p.z);
    this.core.scale.setScalar(0.11 + 0.09 * pw);
    this.halo.scale.setScalar(0.55 + 0.75 * pw);
    this.core.material.opacity = Math.min(1, k * 1.2);
    this.halo.material.opacity = k * (0.32 + 0.2 * pw);
    this.below.material.opacity = k * 0.5;
    const arc = ctx.env.arc;
    arc.pos.set(p.x, p.y + 0.12, p.z);
    arc.k = k * (0.9 + 0.55 * pw);
    if (!this.on && this.k < 0.01) {
      this.k = arc.k = 0;
      if (!this.pts.some(q => q.w < 2)) {
        this.sleep = true;
        this.root.visible = false;
      }
    }
  }
  get busy() {
    return !this.sleep;
  }
}
