// Экспонат «Голова ×6» (модель x_head): разрез режущей головы. Узлы разъезжаются вдоль оси, луч живёт по законам оптики, фокус двигает линзу.
import * as THREE from 'three';
import type { Ctx, Process } from '../core/types';
import type { HeadState } from '../game/schema';
import { Kit } from '../world/kit';
import { bake } from '../core/bake';
import { clamp, damp, lerp } from '../core/anim';
import { additive, dim, dimTree, HEAT, LASER, NOISE, OUT, patched, TEMPER, type Dim, type U } from './glsl';
import { exhibit, meshes } from './model';
import { half, shift, type P2 } from './nozzle';
import { glow, streaks } from './fx';
import { updateDims } from './source';

/** Узлы модели сверху вниз: 0 кабель, 1 коллиматор, 2 фокусирующая линза, 3 защитное стекло, 4 датчик, 5 сопло; gap — сдвиг вверх при полном разносе. Высоты — HEAD в tools/blender/a_exh_head.py. */
const NODE: [string, number][] = [
  ['connector', 0.9],
  ['collimator', 0.7],
  ['focus', 0.48],
  ['glass', 0.31],
  ['sensor', 0.16],
  ['nozzle', 0],
];
/** Высота кончика сопла и верх образца листа. */
const LIFT = 0.36,
  PLATE = 0.24,
  /** Метров макета на миллиметр фокуса. */
  MM = 0.021;
/** Отверстие сопла d мм в масштабе модели (1.5 мм → 0.058 м). */
const bore = (d: number) => 0.019 + d * 0.026;
/** Медная часть сопла в разрезе: профиль модели, но с живым отверстием. */
function copper(h: HeadState): P2[][] {
  const r = bore(h.d);
  if (h.kind === 'single')
    return [
      [
        [r, 0],
        [r + 0.054, 0],
        [r + 0.062, 0.006],
        [0.25, 0.225],
        [0.252, 0.25],
        [0.25, 0.5],
        [0.2, 0.5],
        [0.168, 0.37],
        [r + 0.01, 0.1],
        [r, 0.066],
      ],
    ];
  return [
    [
      [r + 0.055, 0],
      [r + 0.095, 0],
      [r + 0.103, 0.006],
      [0.25, 0.225],
      [0.252, 0.25],
      [0.25, 0.5],
      [0.228, 0.5],
      [0.218, 0.37],
      [r + 0.057, 0.06],
    ],
    [
      [r, 0.05],
      [r + 0.022, 0.05],
      [0.185, 0.36],
      [0.2, 0.5],
      [0.172, 0.5],
      [0.15, 0.37],
      [r + 0.008, 0.12],
      [r, 0.09],
    ],
  ];
}
/** Киноварные срезы гайки и изолятора (сами они — из модели). */
const CUTS: P2[][] = [
  [
    [0.253, 0.25],
    [0.312, 0.25],
    [0.32, 0.26],
    [0.32, 0.35],
    [0.312, 0.36],
    [0.253, 0.36],
  ],
  [
    [0.253, 0.365],
    [0.3, 0.365],
    [0.3, 0.495],
    [0.253, 0.495],
  ],
];
type Opts = Parameters<Process['exhibits']['head']>[0];

export class HeadExhibit {
  root = new THREE.Group();
  private body = new THREE.Group();
  private nodes: THREE.Object3D[];
  private shell: THREE.Object3D;
  private lens: THREE.Object3D;
  private lensY: number;
  private shellY: number;
  private rest: number[];
  private dims: Dim[] = Array.from({ length: 7 }, dim);
  private tips = new Map<string, THREE.Group>();
  private tip = '';
  private cut: THREE.MeshStandardMaterial;
  private to: Opts = { explode: 0, part: null, f: 0, head: { glass: 0, off: [0, 0], d: 1.5, kind: 'single' }, beam: true };
  private cur = { ex: 0, f: 0, glass: 0, ox: 0, oz: 0, on: 1, hot: 0 };
  private u: U;
  private hit = glow(0xff7030, 0.3, false);
  private spot = glow(0xffa060, 0.3, false);
  private haze = glow(0xff5030, 0.8);
  private sparks;
  /** Разнос, при котором снята тень. */
  private shade = -1;
  constructor(private ctx: Ctx) {
    const { root, body } = this,
      m = exhibit(ctx, 'x_head');
    this.cut = (ctx.mats.get('vermil') as THREE.MeshStandardMaterial).clone();
    this.cut.side = THREE.DoubleSide;
    root.userData.dynamic = true;
    body.position.y = LIFT;
    body.add(m.root);
    root.add(body);
    this.u = {
      uT: { value: 0 },
      uOn: { value: 1 },
      uGlass: { value: 0 },
      uHotG: { value: 0 },
      uRing: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) },
      uLaser: { value: LASER },
    };
    this.nodes = NODE.map(([n]) => m.node(n));
    this.shell = m.node('shell');
    this.shellY = this.shell.position.y;
    this.lens = m.node('lens');
    this.lensY = this.lens.position.y;
    this.rest = this.nodes.map(n => n.position.y);
    // медь и срезы сопла рисуем сами: отверстие и вид меняются
    const nz = this.nodes[5];
    for (const q of [...meshes(nz, 'copper'), ...meshes(nz, 'vermil')]) q.visible = false;
    this.nodes.forEach((n, i) => dimTree(n, this.dims[i]));
    dimTree(this.shell, this.dims[6]);
    const dirt = new THREE.Mesh(new THREE.CircleGeometry(0.248, 40).rotateX(-Math.PI / 2), this.dirt());
    dirt.position.y = 0.113;
    dirt.renderOrder = 5;
    this.nodes[3].add(dirt);
    // образец листа в разрезе: видно, куда попал фокус; стойка с держателями узлов
    const base = new THREE.Group(),
      st = new Kit(ctx, base);
    st.box('deep', [1.3, 0.05, 1.0], [0, 0, 0], { r: 0.015 });
    st.box('brass', [1.32, 0.012, 1.02], [0, 0.02, 0], { r: 0.004 });
    st.geo(ctx.mats.sheet('steel'), new THREE.BoxGeometry(1.0, 0.14, 0.4), [0, PLATE - 0.07, -0.2]);
    st.geo(this.cut, new THREE.PlaneGeometry(1.0, 0.14), [0, PLATE - 0.07, 0.001], { cast: false });
    st.box('iron', [0.05, 0.06, 0.4], [-0.38, 0.045, -0.2], { r: 0.006 });
    st.box('iron', [0.05, 0.06, 0.4], [0.38, 0.045, -0.2], { r: 0.006 });
    for (const x of [-0.3, 0.3]) st.cyl('chrome', [0.018, 0.018, 3.1, 14], [x, 0.04, -0.66]);
    st.box('dark', [0.72, 0.05, 0.08], [0, 3.12, -0.66], { r: 0.012 });
    root.add(base);
    bake(base);
    this.sparks = streaks({
      n: 50,
      seed: 31,
      uniforms: { uP: { value: new THREE.Vector3() } },
      tail: 0.03,
      body: /* glsl */ `uniform vec3 uP; float life(vec4 s){ return .2+.35*s.x; }
      vec3 at(vec4 s,float c,float a){ vec3 v=vec3(h1(s.x,c)-.5,h1(s.y,c)*.7-.1,h1(s.z,c)-.3)*1.7; return uP+v*a+vec3(0.,-2.2*a*a,0.); }
      vec4 look(vec4 s,float c,float k){ return vec4(heatRamp(1.-k*.6)*(1.-k),.005+.004*s.y); }`,
    });
    body.add(this.beam(), this.hit, this.spot, this.haze, this.sparks.mesh);
  }
  /** Нагар: рыхлые пятна с ореолом, брызги металла, радужные кольца перегретого покрытия. Число и размер — по head.glass; под лучом раскаляются. */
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
          .replace('#include <common>', `#include <common>\nvarying vec2 vD; uniform float uGlass,uHotG,uT;\n${NOISE}${HEAT}${TEMPER}`)
          .replace(
            '#include <color_fragment>',
            /* glsl */ `float g=uGlass, sp=0., so=0., ring=0.; vec3 tint=vec3(0.);
          for(int i=0;i<16;i++){
            float f=float(i), th=f/18., r=.20*sqrt(h1(f,1.)), a=f*2.4; vec2 c=vec2(cos(a),sin(a))*r;
            // первые пятна видны уже при слабом загрязнении, дальше растут
            float R=(.014+.042*h1(f,4.))*smoothstep(th,th+.05,g)*(.4+.6*smoothstep(th,th+.35,g)); if(R<1e-3) continue;
            float D=(length(vD-c)+.012*(vn(vD*90.+f)-.5))/R;
            sp=max(sp,1.-smoothstep(.55,1.,D)); so=max(so,(1.-smoothstep(.8,2.2,D))*(.25+.75*h1(f,5.)));
            float k=step(h1(f,6.),.35)*smoothstep(.45,.8,g)*smoothstep(.85,1.05,D)*(1.-smoothstep(1.2,1.6,D)); if(k>ring){ ring=k; tint=temper(clamp((1.6-D)*1.3,0.,1.)); }
          }
          // застывшие брызги металла
          vec2 q=vD*62., e=fract(q)-.5; float n=h1(floor(q.x),floor(q.y)), dot0=step(1.-.13*g,n)*(1.-smoothstep(.16,.30,length(e+(vec2(fract(n*91.),fract(n*37.))-.5)*.4)));
          float film=g*(.42*smoothstep(.2,.9,vn(vD*16.)*.6+vn(vD*41.)*.5)+.22*exp(-dot(vD,vD)*45.));
          diffuseColor.rgb=mix(mix(diffuseColor.rgb,vec3(.30,.29,.28),dot0*(1.-sp)),tint*.55,ring*(1.-sp));
          diffuseColor.a=clamp(max(max(sp*.94,dot0*.9),max(ring*.5,so*.42*smoothstep(0.,.3,g)))+film,0.,1.);`,
          )
          .replace(
            '#include <emissivemap_fragment>',
            `{ float r=length(vD); totalEmissiveRadiance+=heatRamp(uHotG*(sp*.75+.25)*(1.-smoothstep(.05,.22,r))*(.8+.2*vn(vD*30.+uT*2.)))*(sp*.9+.35*film); }`,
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
          vec3 c=mix(uLaser,vec3(1.,.66,.45),pow(f,3.)*(1.-smoothstep(.02,.12,vR))); gl_FragColor=vec4(c*a*1.35,min(.8,a*.85)); ${OUT} }`,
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
      [sx, sz] = shift(to.head, bore(to.head.d)),
      s = 6;
    c.ex = damp(c.ex, clamp(to.explode, 0, 1), s, dt);
    c.f = damp(c.f, to.f, s, dt);
    c.glass = damp(c.glass, to.head.glass, s, dt);
    c.ox = damp(c.ox, sx, s, dt);
    c.oz = damp(c.oz, sz, s, dt);
    c.on = damp(c.on, +to.beam, 8, dt);
    c.hot = damp(c.hot, to.beam ? to.head.glass : 0, 1.4, dt);
    u.uT.value = (u.uT.value + dt) % 1000;
    u.uGlass.value = c.glass;
    u.uHotG.value = c.hot;
    u.uOn.value = c.on;
    // разнос; вся стойка уменьшается, чтобы поместиться в кадре; корпус отходит назад
    this.root.scale.setScalar(lerp(0.98, 0.78, c.ex));
    this.nodes.forEach((g, i) => (g.position.y = this.rest[i] + NODE[i][1] * c.ex));
    if (Math.abs(c.ex - this.shade) > 0.001) {
      this.shade = c.ex;
      this.ctx.shadowsDirty('exhibit');
    }
    this.lens.position.y = this.lensY + c.f * 0.012;
    this.shell.position.set(0, this.shellY + 0.4 * c.ex, -0.08 * c.ex);
    this.showTip(to.head);
    // ход лучей: торец волокна → коллиматор → линза → перетяжка → лист. x: высота, y: радиус, z/w: сдвиг оси
    const R = u.uRing.value as THREE.Vector4[],
      up = (i: number) => this.nodes[i].position.y - this.rest[i],
      y0 = 1.98 + up(0),
      y1 = 1.645 + up(1),
      y2 = 1.17 + up(2) + c.f * 0.012,
      y3 = 0.8 + up(3),
      yF = PLATE - LIFT + c.f * MM,
      r = 0.175,
      w = 0.011 + c.glass * 0.02,
      at = (y: number) => (y2 - y) / (y2 - yF),
      end = PLATE - LIFT - 0.14;
    R[0].set(y0, 0.014, 0, 0);
    R[1].set(y1, r, 0, 0);
    R[2].set(y2, r, 0, 0);
    R[3].set(y3, lerp(r, w, at(y3)), c.ox * at(y3), c.oz * at(y3));
    R[4].set(yF, w, c.ox, c.oz);
    const low = Math.min(end, yF - 0.02),
      a = at(low);
    R[5].set(low, w + (r - w) * (a - 1) * 1.6, c.ox * a, c.oz * a);
    // смещённый луч задевает сопло
    const hole = bore(to.head.d),
      off = Math.hypot(c.ox, c.oz),
      touch = clamp((off + w + 0.01 - hole) / 0.03, 0, 1) * c.on,
      fl = 0.85 + 0.15 * Math.sin(u.uT.value * 61) * Math.sin(u.uT.value * 37);
    this.hit.position.set((c.ox / (off || 1)) * hole, 0.04, (c.oz / (off || 1)) * hole * 0.6 + 0.02);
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
  private showTip(h: HeadState) {
    const key = h.kind + h.d;
    if (key === this.tip) return;
    this.tip = key;
    let g = this.tips.get(key);
    if (!g) {
      g = new THREE.Group();
      const add = (p: P2[], mat: THREE.Material | null) => {
        const { body, left, right } = half(p, 40);
        if (mat) g!.add(new THREE.Mesh(body, mat));
        for (const q of [left, right]) {
          const e = new THREE.Mesh(q, this.cut);
          e.position.z = 0.0006;
          g!.add(e);
        }
      };
      copper(h).forEach((p, i) => add(p, this.ctx.mats.get(i ? 'brass' : 'copper')));
      CUTS.forEach(p => add(p, null));
      g.position.y = -this.rest[5];
      dimTree(g, this.dims[5]);
      this.tips.set(key, g);
      this.nodes[5].add(g);
    }
    for (const q of this.tips.values()) q.visible = q === g;
  }
}
