// Рез в цехе: сноп искр под листом, брызги над ним, вспышка прожига, дым в вытяжку, раскалённый след. Пишет ctx.env.arc.
import * as THREE from 'three';
import type { Ctx, Process } from '../core/types';
import { clamp, damp } from '../core/anim';
import { glow, puffs, streaks } from './fx';
import { additive, HEAT, NOISE, OUT, TEMPER, type U } from './glsl';

type Opts = Parameters<Process['cutting']>[0];
const TRAIL = 72,
  /** Шаг точек следа, м: одинаковый на любой скорости, иначе медленный рез светит ярче. */
  STEP = 0.008,
  /** Сколько секунд остывает след. */
  COOL = 2.4,
  /** Дно ванны ниже верха листа, м. */
  TUB = 0.42;
/** Всё светящееся рисуется после стекла кожуха (оно в общем слое 0): искры видны и сквозь него. */
const ORDER = 8;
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
    uOx: { value: 0 },
    /** Яркость: днём сцена светлая, искрам нужно больше. */
    uGain: { value: 1 },
  };
  private under;
  private over;
  private smoke;
  private star: THREE.Mesh;
  private su: U = { uC: { value: new THREE.Vector3() }, uS: { value: 0.3 }, uK: { value: 0 }, uT: { value: 0 }, uGas: this.u.uGas };
  private pool: THREE.Mesh;
  private pu: U = { uP: this.u.uP, uD: this.u.uD, uK: { value: 0 }, uGas: this.u.uGas };
  private halo = glow(0xffa050, 0.7, false);
  private trail: THREE.Mesh;
  private pts = Array.from({ length: TRAIL }, () => new THREE.Vector4(0, -99, 0, 9));
  private head = 0;
  private uHead = { value: 0 };
  private last = new THREE.Vector3(0, -99, 0);
  /** Последняя точка следа. */
  private mark = new THREE.Vector2(0, -99);
  /** Луч был погашен: следующий след — новый. */
  private lift = true;
  private to = { gas: 0, rough: 0, blind: 0, heat: 0, ox: 0 };
  private on = false;
  private pierce = false;
  private flash = 0;
  private k = 0;
  private t = 0;
  private sleep = true;
  /** Сколько цех был скрыт: на столько старше станет след. */
  private away = 0;
  constructor(private ctx: Ctx) {
    const common = /* glsl */ `uniform vec3 uP; uniform float uD,uGas,uRough,uBlind,uPierce,uHeat,uGain; uniform vec2 uDir;
      vec3 tone(float k,float r){ vec3 o=mix(vec3(1.9,.74,.07),vec3(1.35,.20,.01),smoothstep(.1,.8,k)), n=mix(vec3(2.7,2.6,2.4),vec3(2.4,1.25,.45),smoothstep(.25,1.,k)); return mix(n,o,uGas)*(.6+.6*r)*uGain; }`;
    // основной поток: вниз в ванну; часть капель скачет по дну и вылетает из-под края листа — их видно сбоку
    this.under = streaks({
      n: ctx.quality.level ? 420 : 200,
      seed: 3,
      uniforms: this.u,
      tail: 0.034,
      add: 0.9,
      order: ORDER,
      body: /* glsl */ `${common}
      float hop(vec4 s){ return step(.5,s.z); }
      float life(vec4 s){ return mix(.24+.3*s.x,.55+.6*s.x,hop(s)); }
      vec3 at(vec4 s,float c,float a){ float r1=h1(s.x,c)-.5,r2=h1(s.z,c+3.)-.5,r3=h1(s.y,c+7.),w=.5+1.5*uRough+1.2*uGas+.6*uHeat;
        w=mix(w,4.4+1.2*uGas,hop(s)); vec3 v=vec3(r1*w-uDir.x*(.25+uRough*1.3),-(1.9+1.5*r3),r2*w-uDir.y*(.25+uRough*1.3)), p=v*a+vec3(0.,-uD-2.5*a*a,0.); float f=-${TUB.toFixed(2)}-uD;
        if(p.y<f){ float o=f-p.y, b=fract(o*(.9+.5*r3)); p.y=f+.01+4.*b*(1.-b)*(.05+.13*r3)*exp(-o*.7); p.xz+=normalize(vec2(r1+.03,r2))*min(o,.6)*.3; } return uP+p; }
      vec4 look(vec4 s,float c,float k){ float dens=(.42+.58*uGas)*(1.-.7*uBlind); return vec4(tone(k*.8,s.y)*(1.-k*k*mix(1.,k*k,hop(s))),step(s.w,dens)*mix(.0045,.0085,uGas)*(.7+.8*s.y)); }`,
    });
    // веер над листом: низкие дуги вокруг сопла с отскоком; прожиг и недорез бьют фонтаном
    this.over = streaks({
      n: ctx.quality.level ? 380 : 170,
      seed: 4,
      uniforms: this.u,
      tail: 0.042,
      add: 0.9,
      order: ORDER,
      body: /* glsl */ `${common}
      float life(vec4 s){ return (.2+.46*s.x*s.x)*(1.+.7*max(uBlind,uPierce)); }
      vec3 at(vec4 s,float c,float a){ float r1=h1(s.x,c),r2=h1(s.z,c+3.),r3=h1(s.y,c+9.),f=max(uBlind,uPierce),an=r1*6.2832,sp=.6+2.9*r2*r2;
        vec3 v=vec3(cos(an)*sp,(.25+1.25*r3*r3)+f*(1.2+2.*r3),sin(an)*sp)*(.85+.35*f); v.xz-=uDir*uBlind*(.5+1.1*r3); vec3 p=v*a; p.y-=4.4*a*a; p.y=abs(p.y)*(p.y<0.?.4:1.)+.004; return uP+p; }
      vec4 look(vec4 s,float c,float k){ float dens=clamp(.48+.4*uRough+.5*uGas+uBlind+uPierce,0.,1.); return vec4(tone(k*.9,s.y)*(1.-k*k),step(s.w,dens)*mix(.0036,.0056,uGas)*(.7+.8*s.y)); }`,
    });
    this.smoke = puffs({
      n: 34,
      seed: 8,
      uniforms: this.u,
      order: ORDER - 2,
      body: /* glsl */ `${common}
      float life(vec4 s){ return 1.+.9*s.x; }
      float top(vec4 s){ return step(s.z,.22+.5*max(uBlind,uPierce)); }
      vec3 at(vec4 s,float c,float a){ float r1=h1(s.x,c)-.5,r2=h1(s.y,c+2.)-.5;
        return top(s)>.5?uP+vec3(r1*.3*a,.03+.34*a-.16*a*a,r2*.2*a-.28*a*a):uP+vec3(r1*.8*a,-uD-.05-.5*a+.16*a*a,r2*.5*a-.35*a*a); }
      float size(vec4 s,float c,float k){ return (.05+.17*k)*(.7+.6*s.y)*(1.+.4*max(uBlind,uPierce)); }
      vec4 look(vec4 s,float c,float k){ return vec4(mix(vec3(.74,.77,.78),vec3(.55,.45,.38),uGas),smoothstep(0.,.18,k)*(1.-k)*(.13+.12*uRough+.12*uBlind+.06*uGas)); }`,
    });
    this.star = this.makeStar();
    this.pool = this.makePool();
    this.trail = this.makeTrail();
    this.halo.renderOrder = ORDER;
    this.root.userData.dynamic = true;
    this.root.add(this.under.mesh, this.over.mesh, this.smoke.mesh, this.trail, this.pool, this.halo, this.star);
    this.root.visible = false;
  }
  private layer(g: THREE.BufferGeometry, m: THREE.Material, order: number) {
    const q = new THREE.Mesh(g, m);
    q.frustumCulled = false;
    q.renderOrder = order;
    return q;
  }
  /** Ослепительное ядро с короткими дрожащими лучами, лицом к камере; рисуется поверх всего, как блик в глазу. */
  private makeStar() {
    const m = additive(
      this.su,
      `uniform vec3 uC; uniform float uS; varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 m=viewMatrix*vec4(uC,1.); m.xy+=vQ*uS; gl_Position=projectionMatrix*m; }`,
      `uniform float uK,uT,uGas; varying vec2 vQ; ${NOISE}
      float ray(float a,float n,float w,float ph){ float c=abs(sin(a*n*.5+ph)); return (1.-smoothstep(0.,w,c)); }
      void main(){ float r=length(vQ), a=atan(vQ.y,vQ.x), t=floor(uT*24.);
        float core=exp(-r*r*150.)*7.+exp(-r*r*34.)*1.5, l1=.62+.38*h1(floor(a*1.27),t), l2=.4+.5*h1(floor(a*2.1),t+7.);
        float rays=ray(a,4.,.05+.012/max(r,.04),.35)*exp(-r*3.6/l1)*1.3+ray(a,7.,.05+.010/max(r,.04),1.1+t*.7)*exp(-r*6.5/l2)*.9;
        float v=(core+rays*(1.-smoothstep(.6,1.,r)))*uK; vec3 c=mix(vec3(1.,.96,.9),vec3(1.,.82,.5),clamp(r*2.2+uGas*.25,0.,1.)); gl_FragColor=vec4(c*v,0.); ${OUT} }`,
    );
    m.depthTest = false;
    return this.layer(new THREE.PlaneGeometry(1, 1), m, ORDER + 1);
  }
  /** Зарево под листом: горит в прорезанных отверстиях и щелях у края. */
  private makePool() {
    return this.layer(
      new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2),
      additive(
        this.pu,
        `uniform vec3 uP; uniform float uD; varying vec2 vQ; void main(){ vQ=position.xz; gl_Position=projectionMatrix*viewMatrix*vec4(uP+vec3(position.x*.95,-uD-.05,position.z*.95),1.); }`,
        `uniform float uK,uGas; varying vec2 vQ; void main(){ float r=length(vQ), a=(exp(-r*r*26.)*2.6+exp(-r*r*4.5)*.75)*(1.-smoothstep(.7,1.,r))*uK; gl_FragColor=vec4(mix(vec3(1.,.80,.55),vec3(1.,.46,.12),uGas)*a,0.); ${OUT} }`,
        THREE.DoubleSide,
      ),
      ORDER - 1,
    );
  }
  /** Остывающий след: лента по точкам шва. Сначала светится шов, по мере остывания вдоль него проступает побежалость:
   * у шва синяя, дальше пурпурная и соломенная. Ширина и сила — от перегрева и окисления; дальше след держит шов на листе. */
  private makeTrail() {
    const q = new THREE.InstancedBufferGeometry();
    q.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3));
    q.setIndex([0, 2, 1, 0, 3, 2]);
    q.instanceCount = TRAIL;
    const { uGain, uHeat, uOx } = this.u;
    return this.layer(
      q,
      additive(
        { uPts: { value: this.pts }, uHead: this.uHead, uGain, uHeat, uOx },
        /* glsl */ `uniform vec4 uPts[${TRAIL}]; uniform float uHead,uHeat; varying vec2 vQ; varying float vF;
        vec4 pt(int i){ return uPts[(i+${TRAIL})%${TRAIL}]; }
        bool near(vec2 a,vec2 b){ float l=distance(a,b); return l>1e-5&&l<${(STEP * 2).toFixed(3)}; }
        void main(){ int i=gl_InstanceID, h=int(uHead+.5); vec4 b=pt(i-1), p=pt(i), e=position.z>0.?p:b; vec2 d=p.xz-b.xz; bool line=near(p.xz,b.xz);
          // соседние отрезки сходятся по общей касательной: на углах нет ни щелей, ни нахлёста
          if(position.z>0.){ vec2 c=pt(i+1).xz; if(i!=h&&near(c,p.xz)) d=c-b.xz; } else { vec2 c=pt(i-2).xz; if(near(c,b.xz)) d=p.xz-c; }
          float n=length(d), r=mod(uHead-float(i)+${TRAIL}.,${TRAIL}.)+(position.z>0.?0.:1.); d=n>1e-5?d/n:vec2(1.,0.); vF=1.-smoothstep(.75,1.,r/${TRAIL - 1}.);
          vQ=vec2(position.x*max(.010+.012*exp(-e.w*3.),.010+.011*uHeat),e.w); line=line&&p.w<${COOL.toFixed(1)}&&r<${TRAIL}.5;
          gl_Position=line?projectionMatrix*viewMatrix*vec4(e.x-d.y*vQ.x,e.y,e.z+d.x*vQ.x,1.):vec4(2.,2.,2.,1.); }`,
        /* glsl */ `uniform float uGain,uHeat,uOx; varying vec2 vQ; varying float vF; ${HEAT}${TEMPER}
        void main(){ float x=abs(vQ.x), k=min(1.,vQ.y/${COOL.toFixed(1)}), a=1.-smoothstep(.15,1.,x/(.010+.012*exp(-vQ.y*3.)));
          vec3 hot=heatRamp(1.-k*(1.-.3*uHeat))*a*uGain*1.5*(1.-smoothstep(.8,1.,k)); float ha=a*(1.-k);
          float e=1.-x/(.010+.011*uHeat), film=clamp(.75*uHeat+.35*uOx,0.,.7)*smoothstep(0.,.45,e)*smoothstep(.12,.45,k)*(1.-smoothstep(.75,1.,k));
          gl_FragColor=vec4(temper(clamp(e*1.2-.1,0.,1.))*(.6*uGain-.1)*film*(1.-ha)+hot,max(film,ha))*vF; ${OUT} }`,
        THREE.DoubleSide,
      ),
      ORDER - 1,
    );
  }
  private push(x: number, y: number, z: number, age: number) {
    this.uHead.value = this.head = (this.head + 1) % TRAIL;
    this.pts[this.head].set(x, y + 0.002, z, age);
    this.mark.set(x, z);
  }
  set(o: Opts) {
    this.on = o.on && !!o.pos;
    if (o.pierce && this.on && !this.pierce) this.flash = 1;
    this.pierce = !!o.pierce && this.on;
    if (!this.on) return;
    this.sleep = false;
    const p = this.u.uP.value as THREE.Vector3,
      r = o.result,
      g = o.gas ?? 'n2';
    p.copy(o.pos!);
    if (o.d) this.u.uD.value = clamp(o.d, 0.002, 0.1);
    this.to.gas = g === 'o2' ? 1 : g === 'air' ? 0.35 : 0;
    this.to.rough = r ? clamp(r.lag * 0.7 + r.dross * 0.5, 0, 1) : 0.1;
    this.to.blind = r && !r.through ? 1 : 0;
    this.to.heat = r?.heat ?? 0;
    this.to.ox = r?.ox ?? 0;
  }
  /** Цех скрыт: считать нечего, но время идёт. */
  skip(dt: number) {
    if (!this.sleep) this.away += dt;
  }
  update(dt: number) {
    if (this.sleep) return;
    const gone = this.away;
    this.away = 0;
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
    u.uOx.value = damp(u.uOx.value, this.to.ox, s, dt);
    u.uPierce.value = damp(u.uPierce.value, +(this.on && this.pierce), 14, dt);
    // направление хода и след
    const dx = p.x - this.last.x,
      dz = p.z - this.last.z,
      go = Math.hypot(dx, dz);
    for (const q of this.pts) q.w += dt + gone;
    if (!this.on) this.lift = true;
    else {
      const m = this.mark;
      // луч зажёгся в новом месте: след начинается заново и не тянется через переезд
      if (this.lift || go >= 0.12) {
        this.lift = false;
        this.push(p.x, p.y, p.z, 0);
      } else if (go > 1e-4) {
        dir.x = damp(dir.x, dx / go, 10, dt);
        dir.y = damp(dir.y, dz / go, 10, dt);
        const far = Math.hypot(p.x - m.x, p.z - m.y),
          n = Math.floor(far / STEP),
          ax = m.x,
          az = m.y;
        for (let i = 1; i <= n; i++) {
          const f = (i * STEP) / far;
          this.push(ax + (p.x - ax) * f, p.y, az + (p.z - az) * f, dt * (1 - i / n));
        }
      }
      this.last.copy(p);
    }
    for (const f of [this.under, this.over, this.smoke]) {
      f.u.uT.value += dt + gone;
      f.set(this.on);
    }
    this.flash = Math.max(0, this.flash - dt * 3.2);
    const fl = 0.86 + 0.14 * Math.sin(this.t * 83) * Math.sin(this.t * 57 + 1),
      pw = Math.max((u.uPierce.value as number) * 0.45, this.flash),
      k = this.k * fl,
      day = 1 - ctx.env.night;
    u.uGain.value = 0.85 + 0.55 * day;
    this.su.uC.value.set(p.x, p.y + 0.012, p.z);
    this.su.uT.value = this.t % 100;
    this.su.uK.value = k * (0.75 + 0.35 * day + 0.5 * pw);
    this.su.uS.value = 0.21 + 0.22 * pw;
    this.halo.position.copy(this.su.uC.value);
    this.halo.scale.setScalar(0.7 + 1.1 * pw);
    this.halo.material.opacity = Math.min(1, k * (0.3 + 0.45 * pw));
    this.pu.uK.value = k * (0.8 + 0.5 * day) * (1 - 0.8 * (u.uBlind.value as number));
    const arc = ctx.env.arc;
    arc.pos.set(p.x, p.y + 0.12, p.z);
    arc.k = k * (0.9 + 0.55 * pw);
    if (!this.on && this.k < 0.01) {
      this.k = arc.k = 0;
      if (!this.pts.some(q => q.w < COOL)) {
        this.sleep = true;
        this.root.visible = false;
      }
    }
  }
  get busy() {
    return !this.sleep;
  }
}
