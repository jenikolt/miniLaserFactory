// Металл в зоне реза: одна сетка, форму считает вершинный шейдер по состоянию, вид кромки — фрагментный.
import * as THREE from 'three';
import { rng } from '../../core/anim';
import { additive, HEAT, NOISE, OUT, patched } from '../glsl';
import { CUT, XB, XR, type CutState } from './state';

/** Участки сетки: 0 разрез целого листа, 1 фронт, 2 кромка, 3 разрез под непрорезанным дном, 4 дно канавки, 5 верх, 6 низ, 7 левый торец, 8 правый торец. */
function grid() {
  const P: number[] = [],
    I: number[] = [];
  const patch = (part: number, us: number[], vs: number[]) => {
    const o = P.length / 3,
      w = us.length;
    for (const v of vs) for (const u of us) P.push(u, v, part);
    for (let j = 0; j < vs.length - 1; j++)
      for (let i = 0; i < w - 1; i++) {
        const a = o + j * w + i;
        I.push(a, a + w, a + 1, a + 1, a + w, a + w + 1);
      }
  };
  const lin = (n: number, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n),
    fine = [0, 0.02, 0.045, 0.075, 0.11, 0.16, ...lin(22, 0.22, 1)],
    round = [...lin(8), ...lin(12, 1, 2).slice(1), ...lin(90, 2, 3).slice(1)];
  patch(0, lin(8), fine);
  patch(1, lin(12), fine);
  patch(2, lin(110), fine);
  patch(3, lin(40), lin(3));
  patch(4, lin(60), lin(5));
  patch(5, round, lin(3));
  patch(6, round, lin(2));
  patch(7, [0, 1], lin(2));
  patch(8, [0, 1], fine);
  const g = new THREE.BufferGeometry(),
    a = new THREE.Float32BufferAttribute(P, 3);
  g.setAttribute('position', a);
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length), 3));
  g.setIndex(I);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, -0.3), 1.6);
  return g;
}
const SHAPE = /* glsl */ `
/** Контур реза в плане на глубине d: u 0..1 — до фронта, 1..2 — дуга фронта, 2..3 — кромка. */
vec2 contour(float u,float d){
  float xf=frontX(d); vec2 o=vec2(mix(XL,xf,min(u,1.)),0.); vec4 p=vec4(0.),q=vec4(0.);
  if(u>1.&&u<=2.){ float a=(u-1.)*1.5708; hist(xf,p,q); o=vec2(xf+uW*(1.-cos(a)),-halfW(p,q,d,xf-uX)*sin(a)); }
  else if(u>2.){ float x=mix(xf+uW,XR,u-2.); hist(x,p,q); float w=halfW(p,q,d,x-uX); if(d>q.b+.004) w*=opened(q.b); o=vec2(x,-w); }
  return o; }
float qAt(float x){ vec4 p=vec4(0.),q=vec4(0.); hist(x,p,q); return q.b; }
vec3 surf(vec3 g){
  float u=g.x,v=g.y; int part=int(g.z+.5); vec3 r=vec3(XL,TOP-v*uTh,mix(ZB,0.,u)); vec2 c=vec2(0.);
  if(part==0){ c=contour(u,v); r=vec3(c.x,TOP-v*uTh,0.); }
  else if(part==1){ float d=v*uQ; c=contour(1.+u,d); r=vec3(c.x,TOP-d*uTh,c.y); }
  else if(part==2){ float d=v*qAt(mix(XB+uW,XR,u)); c=contour(2.+u,d); r=vec3(c.x,TOP-d*uTh,c.y); }
  else if(part==3||part==4){ float x=mix(frontX(1.),XR,u); vec4 p=vec4(0.),q=vec4(0.); hist(x,p,q); float w=halfW(p,q,min(1.,q.b),x-uX), o=opened(q.b), bump=(1.-o)*(.035*vn(vec2((x-uX)*16.,1.))+.02*vn(vec2((x-uX)*47.,4.)));
    r=part==3?vec3(x,TOP-mix(q.b-bump,1.,v)*uTh,-w*o):vec3(x,TOP-(q.b-bump*(1.-.5*v))*uTh,mix(-w*o,-w,v)); }
  else if(part==5){ c=contour(u,0.); r=vec3(c.x,TOP,mix(c.y,ZB,v)); }
  else if(part==6){ c=contour(u,1.); r=vec3(c.x,TOP-uTh,mix(c.y,ZB,v)); }
  else if(part==8){ c=contour(3.,v); r=vec3(XR,TOP-v*uTh,mix(c.y,ZB,u)); }
  return r; }
`;
export function makeBlock(st: CutState) {
  const mat = patched(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.36, metalness: 0.62 }), 'mlf-cut-block', st.u, s => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vL; varying float vP;\n${NOISE}${CUT}${SHAPE}`)
      .replace(
        '#include <beginnormal_vertex>',
        /* glsl */ `vec3 S=surf(position); int part=int(position.z+.5); vec3 objectNormal=vec3(0.,0.,1.);
        if(part==1){ float d=position.y*uQ, a=position.x*1.5708, sl=(frontX(d+.01)-frontX(d))/(.01*uTh); objectNormal=normalize(vec3(cos(a),sl*cos(a),sin(a)+.001)); }
        else if(part==2){ vec3 A=surf(position+vec3(0.,.012,0.)),B=surf(position-vec3(0.,.012,0.)),C=surf(position+vec3(.006,0.,0.)),D=surf(position-vec3(.006,0.,0.)); vec3 n=cross(C-D,B-A); objectNormal=length(n)>1e-9?normalize(n):vec3(0.,0.,1.); if(objectNormal.z<0.) objectNormal=-objectNormal; }
        else if(part==4||part==5) objectNormal=vec3(0.,1.,0.);
        else if(part==6) objectNormal=vec3(0.,-1.,0.);
        else if(part==7) objectNormal=vec3(-1.,0.,0.);
        else if(part==8) objectNormal=vec3(1.,0.,0.);`,
      )
      .replace('#include <begin_vertex>', 'vec3 transformed=S; vL=S; vP=position.z;');
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying vec3 vL; varying float vP;\n${NOISE}${HEAT}${CUT}
      vec3 temper(float k){ vec3 a=vec3(.86,.62,.24),b=vec3(.42,.16,.4),c=vec3(.16,.3,.62); return k<.5?mix(a,b,k*2.):mix(b,c,k*2.-1.); }`,
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `int part=int(vP+.5); float mx=vL.x-uX, d=clamp((TOP-vL.y)/uTh,0.,1.); vec4 A=vec4(0.),B=vec4(0.); hist(vL.x,A,B);
        vec3 col=uCol; float rough=.36, metal=.62; vec2 bump=vec2(0.); vec3 hot=vec3(0.); float T=0.;
        float grain=vn(vec2(mx*7.,vL.y*210.+vL.z*190.));
        if(part==0||part==3||part==7||part==8){
          // разрез: светлая шлифовка и штриховка, как на чертеже
          float ph=(mx*(part>6?0.:1.)+vL.z*(part>6?1.:0.)+vL.y)*11.; float ln=abs(fract(ph)-.5)*2., aw=fwidth(ph)*2.;
          col=mix(col*.80,col*1.04,smoothstep(.10-aw,.10+aw,ln)); rough=.5; metal=.4;
          float q=part==3?uQ:1.;
          float dx=part==3?length(vec2(max(0.,vL.x-frontX(1.)-.3),max(0.,d-B.b)*uTh*1.4)):max(0.,frontX(d)-vL.x)+max(0.,d-uQ)*uTh;
          if(part<7) T=.80*exp(-dx/(.035+.06*uHeat+.02*uLag))+.16*exp(-dx/.16);
          if(part==3) T*=exp(-max(0.,vL.x-XB-uLag)/.45);
          float hz=exp(-dx/(.07+.12*uHeat)); if(part==0) col=mix(col,col*temper(clamp(1.2-dx*7.,0.,1.))*1.5,.45*hz*uHeat);
        } else if(part==5||part==6){
          float zz=vL.z*38.; col*=.90+.16*vn(vec2(mx*3.,vL.z*260.)); rough=.46; metal=.25;
          float w=B.g*.25*1.12, cut=step(XB,vL.x), e=max(0.,-vL.z-w-A.g*.08), er=vL.x<XB?length(vec2(vL.x-XB,vL.z))-w:e;
          float band=.02+.34*A.g+.05*A.a; float k=er/band; if(vL.x>XB-.3) col=mix(col,col*temper(clamp(1.-k,0.,1.))*1.7,smoothstep(1.,.35,k)*clamp(A.g*1.6+A.a*.35,0.,1.)*(vL.x<XB?smoothstep(XB-.3,XB-.05,vL.x)*.6:1.));
          T=.55*exp(-max(0.,er)/(.025+.09*uHeat))*exp(-max(0.,vL.x-XB)/(.10+.45*uHeat));
          // брызги, приварившиеся к верху
          float sp=step(1.-.10*A.g-.12*(1.-opened(B.b)),h1(floor(mx*34.),floor(vL.z*34.)))*smoothstep(.34,.05,e)*step(XB,vL.x); vec2 c=fract(vec2(mx,vL.z)*34.)-.5; sp*=smoothstep(.42,.25,length(c)); col=mix(col,vec3(.16,.13,.12),sp); bump+=c*sp*2.;
        } else if(part==2){
          float lag=A.r*.6, X=mx-lag*lagc(d/max(.05,B.b));
          // штрихи: сверху частые и ровные, книзу крупнее; наклон — отставание, глубина — рваность
          float coarse=smoothstep(.25,.8,d+B.a*.3), f1=62., f2=30.;
          float j=vn(vec2(X*9.,d*2.))*1.4*B.a;
          float s1=sin(X*f1*2.+j*3.), s2=sin(X*f2+j*6.+vn(vec2(X*5.,1.))*4.);
          float amp=.10+.42*B.a+.12*A.r; float hgt=mix(s1*.55,s2,coarse);
          bump.x=mix(cos(X*f1*2.+j*3.)*.8,cos(X*f2+j*6.+vn(vec2(X*5.,1.))*4.),coarse)*amp*1.7; bump.y=-bump.x*lag*1.6*d;
          col*=1.02-.30*amp*(1.-hgt); rough=.30+.35*B.a+.2*A.a; metal=.6-.25*A.a;
          // окалина и цвета побежалости
          float cl=fbm(vec2(mx*4.,d*3.)); col=mix(col,vec3(.085,.09,.105)+.05*cl,A.a*(.62+.3*cl));
          col=mix(col,col*temper(clamp(.15+d*.9+.35*(cl-.5),0.,1.))*1.75,clamp(A.g*.85,0.,.8));
          float pit=smoothstep(.62,.8,fbm(vec2(mx*13.,d*5.)))*A.g; col*=1.-.65*pit; bump.y+=pit*.8; rough+=.25*pit;
          float melt=(1.-opened(B.b)); col=mix(col,vec3(.17,.14,.13),melt*(.35+.5*smoothstep(.3,1.,d/B.b))*(.6+.6*cl)); bump+=melt*(vec2(vn(vec2(mx*40.,d*9.)),vn(vec2(mx*33.,d*13.)))-.5)*1.6;
          float e=vL.x-frontX(d)-uW; T=.86*exp(-max(0.,e)/(.045+.40*uHeat+.10*uDross*d))+.2*exp(-max(0.,e)/.3)*(.4+d); T*=.88+.24*fbm(vec2(mx*18.,d*7.+uTime*.9));
        } else if(part==4){ col=vec3(.16,.13,.12); rough=.45; bump=(vec2(vn(vec2(mx*30.,vL.z*30.)),vn(vec2(mx*34.,vL.z*26.+5.)))-.5)*2.; T=mix(.92,.0,smoothstep(0.,.9,vL.x-frontX(1.)))*(.8+.4*fbm(vec2(mx*14.-uTime*1.5,vL.z*20.))); }
        if(part==1){
          // плёнка расплава: волны стекают вниз
          float fl=(d*uTh)*9.-uTime*(2.2+1.6*uRun), a=vL.z*60.; float w1=fbm(vec2(a*.5+2.,fl)), w2=vn(vec2(a*1.3,fl*2.1+3.));
          float edge=.16*smoothstep(0.,.6,d/uQ); T=.74+.30*w1+.10*w2-edge*.6-.10*(1.-uPow); bump=vec2(w2-.5,(w1-.5)*2.)*1.4; col=vec3(.2,.15,.13); rough=.22;
          T+=.12*(1.-smoothstep(.0,.22,abs(vL.y-uFoc)));
        }
        T*=uHot; hot=heatRamp(clamp(T,0.,1.))*(part==1?1.:.92);
        if(uGas>.75) hot*=vec3(1.,.9,.72); else if(uGas<.25) hot*=vec3(1.,1.04,1.18);
        // остывшая плёнка на фронте
        diffuseColor.rgb=col*mix(1.,.35,smoothstep(.35,.8,T));`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rough+(grain-.5)*.12,.08,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metal;')
      .replace(
        '#include <normal_fragment_maps>',
        `{ vec3 ax=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz), ay=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz), az=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz);
          normal=normalize(normal-(part==4||part==5?ax*bump.x+az*bump.y:ax*bump.x+ay*bump.y)); }`,
      )
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=hot;');
  });
  mat.side = THREE.DoubleSide;
  const m = new THREE.Mesh(grid(), mat);
  m.receiveShadow = true;
  m.userData.dynamic = true;
  return m;
}
/** Грат: застывшие капли под нижней кромкой, едут вместе с металлом. */
export function makeDross(st: CutState) {
  const n = 170,
    g = new THREE.InstancedBufferGeometry(),
    b = new THREE.IcosahedronGeometry(1, 2),
    r = rng(77);
  g.setAttribute('position', b.attributes.position);
  g.setAttribute('normal', b.attributes.position);
  g.setAttribute(
    'seed',
    new THREE.InstancedBufferAttribute(
      new Float32Array(n * 4).map(() => r()),
      4,
    ),
  );
  g.instanceCount = n;
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 2);
  const mat = patched(new THREE.MeshStandardMaterial({ color: 0x3b3735, roughness: 0.5, metalness: 0.45 }), 'mlf-cut-dross', st.u, s => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 seed; varying float vT;\n${NOISE}${CUT}`)
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `float x=XB+mod(seed.x*1.56+uX,1.56); vec4 A=vec4(0.),B=vec4(0.); hist(x,A,B); float xf=frontX(1.)+uW;
        float grow=smoothstep(xf-.02,xf+.16,x)*smoothstep(XR,XR-.05,x), big=step(.72,seed.y);
        float side=fract(seed.x*97.)<.5?1.:-1., D=sideDross(A.b,B.r,side); if(side<0.) D*=smoothstep(.1,.35,abs(B.r*2.-1.));
        float sz=D*(.016+.045*seed.z*seed.z+.03*big)*grow*opened(B.b); sz*=step(seed.w*.55,D+.02);
        float w=halfW(A,B,1.,x-uX); vec3 sc=vec3(.85+.4*seed.w,1.1+1.5*big*D+.5*seed.y,.95)*sz;
        vec3 transformed=position*sc*(.72+.5*vn(position.xy*1.7+seed.xy*31.)+.14*vn(position.zy*3.7+seed.zw*17.)); transformed.xz*=1.-.45*smoothstep(0.,-1.,position.y)*big;
        transformed+=vec3(x,TOP-uTh-sc.y*.55,side*(-w-.004+sc.z*.25));
        vT=uHot*exp(-max(0.,x-xf)/.22);`,
      );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying float vT;\n${HEAT}`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=heatRamp(vT);');
  });
  const m = new THREE.Mesh(g, mat);
  m.userData.dynamic = true;
  return m;
}
/** Снятая ближняя половина: появляется контуром, когда луч уведён и две стороны реза разные. */
export function makeGhost(st: CutState) {
  const g = new THREE.PlaneGeometry(1, 1, 40, 1).translate(0.5, -0.5, 0);
  const m = new THREE.Mesh(
    g,
    additive(
      st.u,
      `varying vec2 vQ; varying float vK; ${NOISE}${CUT}
      void main(){ float d=-position.y, xf=frontX(d)+uW, x=mix(xf,XR,position.x); vec4 A=vec4(0.),B=vec4(0.); hist(x,A,B); vK=smoothstep(.1,.35,abs(B.r*2.-1.))*opened(B.b); vQ=vec2((x-xf),d*uTh);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(x,TOP-d*uTh,halfW(A,vec4(1.-B.r,B.gba),d,x-uX),1.); }`,
      `varying vec2 vQ; varying float vK; uniform float uTh; void main(){ float e=min(min(vQ.y,uTh-vQ.y),${(XR - XB).toFixed(2)}-vQ.x); e=min(e,vQ.x);
        float a=(smoothstep(.014,.006,e)*.5+.035)*vK; gl_FragColor=vec4(vec3(.75,.9,.95)*a,a*.3); ${OUT} }`,
      THREE.DoubleSide,
    ),
  );
  m.frustumCulled = false;
  m.renderOrder = 4;
  m.userData.dynamic = true;
  return m;
}
