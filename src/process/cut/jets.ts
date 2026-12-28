// Луч, газ, капли и дым зоны реза. Всё считает видеокарта по состоянию CutState.
import * as THREE from 'three';
import { additive, LASER, NOISE, OUT } from '../glsl';
import { puffs, streaks } from '../fx';
import { CUT, type CutState } from './state';

/** Конус луча с перетяжкой в фокусе: сходится от сопла, расходится ниже. */
export function makeBeam(st: CutState) {
  const seg = 28,
    rows = 40,
    P: number[] = [],
    I: number[] = [];
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= seg; i++) {
      P.push((i / seg) * Math.PI * 2, j / rows, 0);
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
      { ...st.u, uLaser: { value: LASER } },
      /* glsl */ `varying vec3 vL,vN,vV; varying float vR; ${NOISE}${CUT}
      void main(){ float y=mix(2.3,TOP-uTh-.34,position.y), h=y-uFoc, r0=.017+.012*uHaze, na=.125; float r=sqrt(r0*r0+na*na*h*h);
        r=min(r,mix(.2,.085,(1.-smoothstep(TIP,1.8,y)))+step(y,TIP)*1.); vR=r;
        vec3 p=vec3(XB+r*sin(position.x),y,r*cos(position.x)); vL=p; vN=vec3(sin(position.x),0.,cos(position.x)); vec4 m=modelViewMatrix*vec4(p,1.); vV=(vec4(-m.xyz,0.)*modelViewMatrix).xyz; gl_Position=projectionMatrix*m; }`,
      /* glsl */ `varying vec3 vL,vN,vV; varying float vR; uniform vec3 uLaser; ${NOISE}${CUT}
      void main(){ float d=(TOP-vL.y)/uTh, f=abs(dot(normalize(vN),normalize(vec3(vV.x,0.,vV.z)))), core=pow(f,1.6);
        float dens=clamp(.045/vR,.25,1.6), a=core*dens*.5;
        if(d>0.){ float xf=frontX(min(d,1.)); a*=smoothstep(xf-.012,xf+.02,vL.x); a*=d<uQ?mix(1.,.45,min(1.,d)):0.; if(d>1.) a*=.32*exp(-(d-1.)*uTh*6.); }
        a*=(1.-smoothstep(2.0,2.3,vL.y))*uRun*(.45+.55*uPow); a*=.94+.06*sin(uTime*70.+vL.y*30.);
        vec3 c=mix(uLaser,vec3(1.,.62,.42),core*(1.-smoothstep(.02,.09,vR))); gl_FragColor=vec4(c*a*1.5,min(.7,a*.6)); ${OUT} }`,
    ),
  );
  m.frustumCulled = false;
  m.renderOrder = 7;
  m.userData.dynamic = true;
  return m;
}
/** Струя газа: 60 % штрихов ныряют в рез вдоль фронта, остальные растекаются по листу. */
export function makeGas(st: CutState) {
  return streaks({
    n: 230,
    seed: 5,
    uniforms: st.u,
    tail: 0.06,
    add: 0.75,
    order: 6,
    body: /* glsl */ `${CUT}
    float life(vec4 s){ return mix(1.05,.62,s.w)/(.75+.5*uBar); }
    float gd(vec4 s){ return TIP+.34; }
    vec3 at(vec4 s,float c,float a){
      float r1=h1(s.x,c),r2=h1(s.z,c+3.),r3=h1(s.y,c+5.), an=r1*6.2832, v=(1.7+.5*r3)*(.75+.5*uBar), p=v*a, L1=gd(s)-TOP;
      float R=.035+.12*sqrt(r2); vec2 q=vec2(cos(an),sin(an)); vec3 o=vec3(XB+uOff.x,0.,uOff.y);
      vec2 w=vec2(sin(uTime*9.+s.x*40.+a*16.),cos(uTime*8.+s.z*50.+a*19.))*uTurb;
      vec3 x=vec3(0.); float k=min(1.,p/L1);
      if(s.w<.62){
        float d=max(0.,(p-L1)/uTh); vec3 e=vec3(XB+uW*(.1+1.3*r2)+uOff.x*.5,0.,(r1-.55)*uW*1.5+uOff.y*.35);
        vec3 b=vec3(o.x+q.x*R,0.,o.z+q.y*R); x=mix(b,e,k*k); x.y=gd(s)-min(p,L1);
        if(d>0.){ float dd=min(d,uQ); x.x+=uLag*lagc(dd/uQ)*1.05+uTurb*.10*d; x.y-=dd*uTh; x.xz+=w*.075*min(1.,d*1.5);
          if(d>uQ){ float t=(d-uQ)*uTh; if(uQ<.96){ t=.55*(1.-exp(-t*1.8)); x.x+=t*(.5+r3); x.y+=t*(1.3+r1); x.z+=t*(r2*.8); } else { x.y-=t; x.x+=(r2-.3+uTurb*(r3-.3))*t*.5+uLag*t*.8; x.z+=(r1-.4)*t*(.4+uTurb); } } }
        else x.xz+=w*.03*k;
      } else { float t=max(0.,p-L1); x=vec3(o.x+q.x*R*(1.+.4*k*k),gd(s)-min(p,L1)+.018,o.z+q.y*R*(1.+.4*k*k));
      x.xz+=q*t*.8+w*.1*min(1.,t*2.); x.y+=uTurb*.16*t*(1.+w.x); }
      return x; }
    vec4 look(vec4 s,float c,float k){
      vec3 col=uGas>.75?vec3(.25,.55,1.):uGas>.25?vec3(.55,.62,.7):vec3(.62,.86,.92);
      float a=smoothstep(0.,.12,k)*(1.-smoothstep(.7,1.,k))*(s.w<.62?.42:.17)*(.55+.45*uBar); return vec4(col*a,step(.01,a)*(.0036+.002*s.x)); }`,
  });
}
/** Капли расплава: вниз из реза; при недорезе — фонтан вверх. */
export function makeDrops(st: CutState) {
  return streaks({
    n: 460,
    seed: 11,
    uniforms: st.u,
    tail: 0.034,
    add: 0.75,
    order: 7,
    body: /* glsl */ `${CUT}
    float life(vec4 s){ return .34+.42*s.x; }
    float blind(){ return 1.-opened(uQ); }
    float up(vec4 s,float c){ return step(h1(s.w,c+11.),blind()*1.02-.01); }
    vec3 at(vec4 s,float c,float a){
      float r1=h1(s.x,c)-.5,r2=h1(s.z,c+3.)-.5,r3=h1(s.y,c+7.), wild=.10+.55*uRough+.35*uHeat+.5*uGas;
      vec3 p=vec3(0.),v=vec3(0.);
      if(up(s,c)>.5){ v=vec3(.25+1.5*r3*r3+.5*r1,1.5+1.9*h1(s.y,c+1.),r2*1.5+.18); p=vec3(frontX(0.)+uW*1.2,TOP-.02,-uW*.3)+v*a+vec3(0.,-4.2*a*a,0.); }
      else { float ex=frontX(1.)+uW*.7; p=vec3(ex+r1*uW*1.1,TOP-uTh+.02,-uW*(.45+r2*.7));
      v=vec3(uLag*1.7+r1*wild*2.,-(1.5+1.4*r3)*(.7+.4*uBar),r2*wild*2.); p+=v*a+vec3(0.,-2.2*a*a,0.);
      if(p.y<FLOOR+.015){ float o=FLOOR+.015-p.y; p.y=FLOOR+.015+min(.10,o*.35)*(.3+r3); p.xz+=normalize(vec2(r1+.05,r2))*o*.5; } }
      return p; }
    vec4 look(vec4 s,float c,float k){
      float dens=mix(.26,.95,uGas)*(.8+.5*uRough+.2*uHeat); if(blind()>.5) dens=1.; float on=step(s.w,dens);
      vec3 col=heatRamp(clamp((uGas>.75?.74:1.)-k*(uGas>.75?.30:.62),0.,1.)); if(uGas<.25) col=mix(col,vec3(1.25,1.3,1.35),.6*(1.-k));
      float big=step(.86,s.z)*(.35+uDross+uHeat+blind()); return vec4(col*(1.-k*k)*uHot,on*(.0042+.0045*s.y+.009*big)); }`,
  });
}
/** Дым и пар: из-под листа к вытяжке, при недорезе и смещении — над листом. */
export function makeSmoke(st: CutState) {
  return puffs({
    n: 26,
    seed: 21,
    uniforms: st.u,
    order: 5,
    body: /* glsl */ `${CUT}
    float life(vec4 s){ return 1.1+.9*s.x; }
    vec3 at(vec4 s,float c,float a){ float r=h1(s.x,c)-.5, up=step(s.z,(1.-opened(uQ))*.8+uTurb*.25);
      return up>.5?vec3(XB+.1+(.35+r*.5)*a,TOP+.05+.35*a,-.05+r*.3*a):vec3(frontX(1.)+uW+(uLag*.8+r*.5)*a,TOP-uTh-.06-.32*a+.09*a*a,-.06-(.10+.25*r)*a); }
    float size(vec4 s,float c,float k){ return (.05+.17*k)*(.7+.6*s.y); }
    vec4 look(vec4 s,float c,float k){ vec3 col=uGas>.75?vec3(.42,.33,.27):vec3(.62,.66,.68); return vec4(col,smoothstep(0.,.2,k)*(1.-k)*(.10+.13*uRough+.10*uGas+.08*uHeat)*uRun); }`,
  });
}
