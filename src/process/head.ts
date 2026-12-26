// Экспонат «Голова ×6»: разрез режущей головы. Узлы разъезжаются вдоль оси, луч живёт по законам оптики, фокус двигает линзу.
import * as THREE from 'three';
import type { Ctx, Process } from '../core/types';
import type { HeadState } from '../game/schema';
import { Kit } from '../world/kit';
import { bake } from '../core/bake';
import { clamp, damp, lerp } from '../core/anim';
import { additive, dim, dimTree, HEAT, LASER, NOISE, OUT, patched, type Dim, type U } from './glsl';
import { half, nozzleSet, type P2 } from './nozzle';
import { glow, streaks } from './fx';
import { updateDims } from './source';

/** Узлы сверху вниз: 0 кабель, 1 коллиматор, 2 фокусирующая линза, 3 защитное стекло, 4 датчик, 5 сопло. y — низ узла в собранном виде, gap — сдвиг при разносе. */
const NODE = [
  { y: 2.32, gap: 1.02 },
  { y: 1.78, gap: 0.76 },
  { y: 1.3, gap: 0.5 },
  { y: 1.06, gap: 0.3 },
  { y: 0.86, gap: 0.14 },
  { y: 0.36, gap: 0 },
];
/** Верх образца листа и толщина. */
const PLATE = 0.2,
  /** Метров макета на миллиметр фокуса. */
  MM = 0.021;
type Opts = Parameters<Process['exhibits']['head']>[0];

/** Линза: r — радиус, a и b — выпуклости вверх и вниз. */
function lens(r: number, a: number, b: number, edge: number) {
  const p: THREE.Vector2[] = [];
  for (let i = 0; i <= 10; i++) p.push(new THREE.Vector2((r * i) / 10, -edge / 2 - b * (1 - (i / 10) ** 2)));
  for (let i = 10; i >= 0; i--) p.push(new THREE.Vector2((r * i) / 10, edge / 2 + a * (1 - (i / 10) ** 2)));
  return new THREE.LatheGeometry(p, 40);
}
export class HeadExhibit {
  root = new THREE.Group();
  private body = new THREE.Group();
  private nodes: THREE.Group[];
  private dims: Dim[] = Array.from({ length: 6 }, dim);
  private lens = new THREE.Group();
  private nozzles;
  private to: Opts = { explode: 0, part: null, f: 0, head: { glass: 0, off: [0, 0], d: 1.5, kind: 'single' }, beam: true };
  private cur = { ex: 0, f: 0, glass: 0, ox: 0, oz: 0, on: 1, hot: 0 };
  private u: U;
  private hit = glow(0xff7030, 0.3, false);
  private spot = glow(0xffa060, 0.3, false);
  private haze = glow(0xff5030, 0.8);
  private sparks;
  constructor(ctx: Ctx) {
    const { root, body } = this,
      cut = (ctx.mats.get('vermil') as THREE.MeshStandardMaterial).clone();
    cut.side = THREE.DoubleSide;
    root.userData.dynamic = true;
    root.add(body);
    this.u = {
      uT: { value: 0 },
      uOn: { value: 1 },
      uGlass: { value: 0 },
      uHotG: { value: 0 },
      uRing: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) },
      uLaser: { value: LASER },
      uWx: { value: new THREE.Vector4() },
    };
    this.nodes = NODE.map(() => {
      const g = new THREE.Group();
      g.userData.dynamic = true;
      body.add(g);
      return g;
    });
    const kits = this.nodes.map(g => new Kit(ctx, g)),
      /** Половина тела вращения с киноварными срезами. */
      sec = (i: number, mat: Parameters<Kit['mat']>[0], prof: P2[], seg = 32) => {
        const { body, left, right } = half(prof, seg);
        for (const g of [left, right]) for (const a of [g.attributes.position]) for (let q = 0; q < a.count; q++) a.setZ(q, 0.0005);
        kits[i].geo(mat, body);
        kits[i].geo(cut, left, [0, 0, 0], { cast: false });
        kits[i].geo(cut, right, [0, 0, 0], { cast: false });
      },
      tube = (r: number, R: number, h: number, f = 0.02): P2[] => [
        [r, 0],
        [R - f, 0],
        [R, f],
        [R, h - f],
        [R - f, h],
        [r, h],
      ];
    // 0: разъём кабеля — наконечник из кварца, торец волокна внизу
    sec(0, 'chrome', tube(0.075, 0.16, 0.34));
    sec(0, 'brass', [
      [0.16, 0.06],
      [0.215, 0.07],
      [0.215, 0.15],
      [0.16, 0.16],
    ]);
    sec(0, 'cableYellow', [
      [0.05, 0.34],
      [0.12, 0.34],
      [0.1, 0.62],
      [0.05, 0.62],
    ]);
    kits[0].cyl('glassLens', [0.055, 0.055, 0.18, 24], [0, 0.02, 0]);
    // 1: коллиматор
    sec(1, 'ivory', [
      [0.27, 0],
      [0.36, 0],
      [0.38, 0.02],
      [0.38, 0.44],
      [0.34, 0.5],
      [0.17, 0.54],
      [0.11, 0.54],
      [0.11, 0.47],
      [0.27, 0.4],
    ]);
    sec(1, 'dark', [
      [0.215, 0.13],
      [0.27, 0.13],
      [0.27, 0.18],
      [0.215, 0.18],
    ]);
    sec(1, 'dark', [
      [0.215, 0.27],
      [0.27, 0.27],
      [0.27, 0.32],
      [0.215, 0.32],
    ]);
    kits[1].geo('glassLens', lens(0.225, 0.045, 0.012, 0.03), [0, 0.225, 0], { cast: false });
    sec(1, 'steel', [
      [0.38, 0.2],
      [0.41, 0.2],
      [0.41, 0.26],
      [0.38, 0.26],
    ]);
    // 2: фокусирующая секция: линза едет на каретке с винтом
    sec(2, 'ivory', tube(0.3, 0.38, 0.46));
    this.lens.userData.dynamic = true;
    this.nodes[2].add(this.lens);
    const L = new Kit(ctx, this.lens);
    for (const y of [-0.05, 0.03]) {
      const q = half([
        [0.215, y],
        [0.285, y],
        [0.285, y + 0.022],
        [0.215, y + 0.022],
      ]);
      L.geo('brass', q.body);
      L.geo(cut, q.left, [0, 0, 0], { cast: false });
      L.geo(cut, q.right, [0, 0, 0], { cast: false });
    }
    L.geo('glassLens', lens(0.222, 0.05, 0.05, 0.03), [0, 0, 0], { cast: false });
    L.box('brass', [0.09, 0.07, 0.07], [0.32, -0.035, -0.05], { r: 0.01 });
    kits[2].cyl('steel', [0.016, 0.016, 0.44, 10], [0.345, 0.01, -0.05]);
    for (let i = 0; i < 18; i++)
      kits[2].ring('steel', 0.017, 0.004, [0.345, 0.03 + i * 0.023, -0.05], { rot: [Math.PI / 2, 0, 0], cast: false, seg: 10 });
    kits[2].box('dark', [0.16, 0.16, 0.16], [0.46, 0.15, -0.12], { r: 0.02 });
    // 3: кассета защитного стекла
    sec(3, 'grey', tube(0.27, 0.38, 0.2, 0.015));
    kits[3].box('vermil', [0.05, 0.1, 0.34], [0.42, 0.05, -0.17], { r: 0.015 });
    kits[3].box('dark', [0.05, 0.05, 0.2], [0.465, 0.075, -0.17], { r: 0.015 });
    sec(3, 'rubber', [
      [0.25, 0.078],
      [0.275, 0.078],
      [0.275, 0.122],
      [0.25, 0.122],
    ]);
    kits[3].cyl('glassLens', [0.262, 0.262, 0.022, 40], [0, 0.089, 0], { cast: false });
    const dirt = new THREE.Mesh(new THREE.CircleGeometry(0.255, 40).rotateX(-Math.PI / 2), this.dirt());
    dirt.position.y = 0.114;
    dirt.renderOrder = 5;
    this.nodes[3].add(dirt);
    // 4: датчик высоты: изолятор и ёмкостное кольцо
    sec(4, 'steel', [
      [0.2, 0.11],
      [0.33, 0.11],
      [0.38, 0.13],
      [0.38, 0.17],
      [0.36, 0.2],
      [0.24, 0.2],
    ]);
    sec(4, 'plasticWhite', [
      [0.2, 0.06],
      [0.31, 0.06],
      [0.31, 0.11],
      [0.2, 0.11],
    ]);
    sec(4, 'copper', [
      [0.2, 0],
      [0.29, 0],
      [0.31, 0.02],
      [0.31, 0.06],
      [0.2, 0.06],
    ]);
    kits[4].hose(
      'cable',
      [
        [0.3, 0.05, -0.1],
        [0.43, 0.06, -0.14],
        [0.5, 0.2, -0.18],
        [0.45, 0.34, -0.2],
      ],
      0.014,
    );
    // 5: сопло
    this.nozzles = nozzleSet(ctx);
    this.nozzles.root.scale.setScalar(0.84);
    this.nodes[5].add(this.nozzles.root);
    for (const h of [1, 1.5, 2, 3] as const)
      for (const kind of ['single', 'double'] as const) this.nozzles.show({ glass: 0, off: [0, 0], d: h, kind });
    // образец листа в разрезе: видно, куда попал фокус
    const st = new Kit(ctx, root);
    st.box('deep', [1.5, 0.05, 1.1], [0, 0, 0], { r: 0.015 });
    st.box('brass', [1.52, 0.012, 1.12], [0, 0.02, 0], { r: 0.004 });
    st.geo(ctx.mats.sheet('steel'), new THREE.BoxGeometry(1.1, 0.14, 0.4), [0, PLATE - 0.07, -0.2]);
    st.geo(cut, new THREE.PlaneGeometry(1.1, 0.14), [0, PLATE - 0.07, 0.001], { cast: false });
    // стойка, на которой держатся узлы
    st.cyl('steel', [0.022, 0.022, 3.05, 14], [-0.2, 0.05, -0.62]);
    st.cyl('steel', [0.022, 0.022, 3.05, 14], [0.2, 0.05, -0.62]);
    for (const [i, h] of [0.2, 0.25, 0.23, 0.1, 0.15, 0.4].entries())
      kits[i].box('dark', [0.5, 0.045, i > 3 ? 0.36 : 0.3], [0, h - 0.02, i > 3 ? -0.45 : -0.5], { r: 0.012 });
    this.nodes.forEach((g, i) => {
      if (i === 2) {
        bake(this.lens);
        dimTree(this.lens, this.dims[2]);
      }
      bake(g);
      dimTree(g, this.dims[i]);
    });
    this.sparks = streaks({
      n: 50,
      seed: 31,
      uniforms: { uP: { value: new THREE.Vector3() } },
      tail: 0.03,
      body: /* glsl */ `uniform vec3 uP; float life(vec4 s){ return .2+.35*s.x; }
      vec3 at(vec4 s,float c,float a){ vec3 v=vec3(h1(s.x,c)-.5,h1(s.y,c)*.7-.1,h1(s.z,c)-.3)*1.7; return uP+v*a+vec3(0.,-2.2*a*a,0.); }
      vec4 look(vec4 s,float c,float k){ return vec4(heatRamp(1.-k*.6)*(1.-k),.005+.004*s.y); }`,
    });
    root.add(this.beam(), this.hit, this.spot, this.haze, this.sparks.mesh);
  }
  /** Пятна грязи: тёмные, под лучом раскаляются. */
  private dirt() {
    return patched(
      new THREE.MeshStandardMaterial({ color: 0x1b1410, roughness: 0.8, transparent: true, depthWrite: false }),
      'mlf-dirt',
      this.u,
      s => {
        s.vertexShader = s.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vD;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=position.xz;');
        s.fragmentShader = s.fragmentShader
          .replace('#include <common>', `#include <common>\nvarying vec2 vD; uniform float uGlass,uHotG,uT;\n${NOISE}${HEAT}`)
          .replace(
            '#include <color_fragment>',
            `float g=uGlass, sp=0.; for(int i=0;i<16;i++){ float f=float(i), r=.21*sqrt(h1(f,1.)), a=f*2.4; vec2 c=vec2(cos(a),sin(a))*r; float R=(.012+.05*h1(f,4.))*smoothstep(f/17.,f/17.+.25,g); sp=max(sp,smoothstep(R,R*.55,length(vD-c)+.012*(vn(vD*90.+f)-.5))); }
          float film=g*.42*smoothstep(.2,.9,vn(vD*16.)*.6+vn(vD*41.)*.5); diffuseColor.a=clamp(sp*.94+film,0.,1.);`,
          )
          .replace(
            '#include <emissivemap_fragment>',
            `{ float r=length(vD); totalEmissiveRadiance+=heatRamp(uHotG*(sp*.75+.25)*smoothstep(.24,.05,r)*(.8+.2*vn(vD*30.+uT*2.)))*(sp*.9+.35*film); }`,
          );
      },
    );
  }
  private beam() {
    const seg = 32,
      sub = 6,
      rows = 5 * sub,
      P: number[] = [],
      I: number[] = [];
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= seg; i++) {
        P.push((i / seg) * Math.PI * 2, j / sub, 0);
        if (i && j) {
          const k = j * (seg + 1) + i;
          I.push(k - seg - 2, k - seg - 1, k, k - seg - 2, k, k - 1);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    const m = new THREE.Mesh(
      g,
      additive(
        this.u,
        /* glsl */ `uniform vec4 uRing[6]; varying vec3 vN,vV; varying float vR,vJ;
        void main(){ int i=int(min(4.,floor(position.y))); vec4 a=mix(uRing[i],uRing[i+1],position.y-float(i)); vJ=position.y; vR=a.y; vec3 n=vec3(sin(position.x),0.,cos(position.x));
          vec4 m=modelViewMatrix*vec4(a.z+n.x*a.y,a.x,a.w+n.z*a.y,1.); vV=(vec4(-m.xyz,0.)*modelViewMatrix).xyz; vN=n; gl_Position=projectionMatrix*m; }`,
        /* glsl */ `uniform float uOn,uGlass,uT; uniform vec3 uLaser; varying vec3 vN,vV; varying float vR,vJ;
        void main(){ float f=abs(dot(normalize(vN),normalize(vec3(vV.x,0.,vV.z)))), dens=clamp(.10/vR,.42,1.7);
          float a=(pow(f,1.4)*.5+.10*pow(1.-f,3.))*dens*uOn; float under=step(3.,vJ); a*=1.-under*uGlass*.45; a*=.95+.05*sin(vJ*26.-uT*14.); if(vJ>4.) a*=1.-.75*(vJ-4.);
          vec3 c=mix(uLaser,vec3(1.,.66,.45),pow(f,3.)*smoothstep(.12,.02,vR)); gl_FragColor=vec4(c*a*1.35,1.); ${OUT} }`,
      ),
    );
    m.frustumCulled = false;
    m.renderOrder = 7;
    return m;
  }
  set(o: Opts) {
    this.to = { ...o, head: { ...o.head } as HeadState };
  }
  update(dt: number) {
    const { cur: c, to, u } = this,
      s = 6;
    c.ex = damp(c.ex, clamp(to.explode, 0, 1), s, dt);
    c.f = damp(c.f, to.f, s, dt);
    c.glass = damp(c.glass, to.head.glass, s, dt);
    c.ox = damp(c.ox, clamp(to.head.off[0] * 0.16, -0.12, 0.12), s, dt);
    c.oz = damp(c.oz, clamp(to.head.off[1] * 0.16, -0.12, 0.12), s, dt);
    c.on = damp(c.on, +to.beam, 8, dt);
    c.hot = damp(c.hot, to.beam ? to.head.glass : 0, 1.4, dt);
    u.uT.value = (u.uT.value + dt) % 1000;
    u.uGlass.value = c.glass;
    u.uHotG.value = c.hot;
    u.uOn.value = c.on;
    // разнос; вся стойка чуть уменьшается, чтобы поместиться в кадре
    this.root.scale.setScalar(lerp(1.04, 0.8, c.ex));
    this.nodes.forEach((g, i) => (g.position.y = NODE[i].y + NODE[i].gap * c.ex));
    const yL = 0.24 + c.f * 0.022;
    this.lens.position.y = yL;
    this.nozzles.show(to.head);
    // ход лучей: торец волокна → коллиматор → линза → перетяжка → лист. x: высота, y: радиус, z/w: сдвиг оси
    const R = u.uRing.value as THREE.Vector4[],
      y0 = this.nodes[0].position.y + 0.02,
      y1 = this.nodes[1].position.y + 0.225,
      y2 = this.nodes[2].position.y + yL,
      y3 = this.nodes[3].position.y + 0.1,
      yF = PLATE + c.f * MM,
      r = 0.175,
      w = 0.012 + c.glass * 0.02,
      at = (y: number) => (y2 - y) / (y2 - yF),
      end = PLATE - 0.14;
    R[0].set(y0, 0.012, 0, 0);
    R[1].set(y1, r, 0, 0);
    R[2].set(y2, r, 0, 0);
    R[3].set(y3, lerp(r, w, at(y3)), c.ox * at(y3), c.oz * at(y3));
    R[4].set(yF, w, c.ox, c.oz);
    const low = Math.min(end, yF - 0.02),
      a = at(low);
    R[5].set(low, w + (r - w) * (a - 1) * 1.6, c.ox * a, c.oz * a);
    // смещённый луч задевает сопло
    const bore = (0.03 + to.head.d * 0.026) * 0.84,
      nz = this.nodes[5].position.y,
      off = Math.hypot(c.ox, c.oz),
      touch = clamp((off + 0.03 - bore * 0.8) / 0.035, 0, 1) * c.on,
      fl = 0.85 + 0.15 * Math.sin(u.uT.value * 61) * Math.sin(u.uT.value * 37);
    this.hit.position.set((c.ox / (off || 1)) * bore, nz + 0.05, (c.oz / (off || 1)) * bore * 0.6 + 0.02);
    this.hit.material.opacity = touch * fl;
    this.hit.scale.setScalar(0.26 + 0.12 * touch);
    this.sparks.u.uP.value.copy(this.hit.position);
    this.sparks.u.uT.value += dt;
    this.sparks.set(touch > 0.3);
    this.spot.position.set(c.ox, yF, c.oz + 0.01);
    this.spot.material.opacity = c.on * 0.8 * fl * (1 - c.glass * 0.5);
    this.spot.scale.setScalar(0.17 + c.glass * 0.14);
    this.haze.position.set(0, y3 - 0.06, 0.05);
    this.haze.material.opacity = c.hot * 0.5;
    updateDims(this.dims, to.part, dt);
  }
}
