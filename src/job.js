// Лист в работе: заготовка → каркас + детали + выпадающие обрезки + светящийся рез.
import * as THREE from 'three';
import { MATERIALS } from './logic.js';
import { canvasTex } from './kit.js';

let brushed;
export function sheetMaterial(key) {
  brushed ??= canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#d8d8d8'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const v = 170 + Math.random() * 85 | 0; x.fillStyle = `rgba(${v},${v},${v},.35)`; x.fillRect(Math.random() * w - 60, Math.random() * h, 40 + Math.random() * 180, 1); }
  }, { repeat: [1.4, 1.4] });
  const M = MATERIALS[key];
  return new THREE.MeshStandardMaterial({ color: M.color, roughness: M.rough + 0.12, metalness: 0.78, map: brushed, roughnessMap: brushed });
}
export const thick = (t) => 0.01 + t * 0.0042;
const poly = (pts, S = THREE.Shape) => { const s = new S(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const ext = (s, d) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
export function partGeometry(part, d) { const s = poly(part.outline); s.holes = part.holes.map((h) => poly(h, THREE.Path)); return ext(s, d); }
const shadow = (m) => { m.castShadow = m.receiveShadow = true; return m; };

export class Job {
  constructor({ w, h, t, mat }) {
    this.w = w; this.h = h; this.d = thick(t); this.mat = sheetMaterial(mat);
    this.group = new THREE.Group(); this.group.rotation.x = -Math.PI / 2;
    this.blank = shadow(new THREE.Mesh(ext(poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]), this.d), this.mat));
    this.group.add(this.blank); this.parts = [];
  }
  prepare(part, items, plan, burn) {
    const { w, h, d } = this, at = (pts, i) => pts.map(([x, y]) => [x + i.x, y + i.y]);
    const s = poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]);
    s.holes = items.map((i) => poly(at(part.outline, i), THREE.Path));
    this.skeleton = shadow(new THREE.Mesh(ext(s, d), this.mat));
    const g = this.partGeo = partGeometry(part, d);
    this.parts = items.map((it, i) => { const m = shadow(new THREE.Mesh(g, this.mat)); m.position.set(it.x, it.y, 0); m.userData.part = i; return m; });
    this.slugs = part.holes.map((c) => { const m = new THREE.InstancedMesh(ext(poly(c), d), this.mat, items.length); m.receiveShadow = true; m.frustumCulled = false; items.forEach((it, i) => m.setMatrixAt(i, new THREE.Matrix4().makeTranslation(it.x, it.y, 0))); return m; });
    this.group.remove(this.blank); this.blank.geometry.dispose();
    this.kerf = this.#ribbon(plan, burn); this.group.add(this.skeleton, ...this.parts, ...this.slugs, this.kerf);
    this.items = items; this.plan = plan; this.done = 0; this.falling = [];
  }
  #ribbon(plan, burn) {
    const W = 0.034, P = [], S = [], T = [], I = [], z = this.d + 0.0015; this.ranges = this.parts.map(() => []);
    for (const s of plan.segs) {
      if (s.k !== 'cut') continue;
      const p = s.pts, n = p.length, b = P.length / 3, L = s.cum[n - 1];
      for (let i = 0; i < n; i++) {
        const a = p[Math.max(0, i - 1)], c = p[Math.min(n - 1, i + 1)]; let x = c[0] - a[0], y = c[1] - a[1]; const l = Math.hypot(x, y) || 1; x /= l; y /= l;
        const t = s.t0 + (s.t1 - s.t0) * (s.cum[i] / L);
        for (const q of [-1, 1]) { P.push(p[i][0] - y * W * q, p[i][1] + x * W * q, z); S.push(q); T.push(t); }
        if (i) { const k = b + i * 2; I.push(k - 2, k - 1, k, k, k - 1, k + 1); }
      }
      this.ranges[s.part].push([b * 3, P.length]);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 1)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 1)); g.setIndex(I);
    this.u = { uT: { value: -1 }, uBurn: { value: burn }, uCool: { value: 1.6 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, premultipliedAlpha: true, side: THREE.DoubleSide,
      vertexShader: 'attribute float aS,aT; varying float vS,vT; void main(){ vS=aS; vT=aT; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float uT,uBurn,uCool; varying float vS,vT; void main(){ float age=uT-vT; if(age<0.) discard; float s=abs(vS);
        float hot=exp(-age*uCool), core=1.-smoothstep(.1,.2,s), halo=pow(1.-s,2.);
        vec3 h=mix(vec3(1.,.22,.03),vec3(1.,.85,.55),hot)*hot; float a=clamp(core*.88+halo*uBurn*.75,0.,1.);
        vec3 burn=mix(vec3(.03,.028,.03),vec3(.12,.07,.09),halo*uBurn); gl_FragColor=vec4(burn*a+h*(core*1.8+halo*.8),a); }`,
    })); m.frustumCulled = false; m.renderOrder = 2; return m;
  }
  /** Продвигает рез до момента t и возвращает события «вырезано» для звука. */
  advance(t, hintSeg, dt) {
    this.u.uT.value = t; const ev = [];
    while (this.done < this.plan.segs.length && this.plan.segs[this.done].t1 <= t) {
      const s = this.plan.segs[this.done++]; if (s.k !== 'cut' || this.stuck) continue;
      if (s.hole >= 0) this.falling.push({ s, v: 0, z: 0 });
      else { const m = this.parts[s.part]; m.position.z = -0.006; m.rotation.x = (Math.random() - 0.5) * 0.02; m.rotation.y = (Math.random() - 0.5) * 0.02; }
      ev.push(s.hole >= 0 ? 'slug' : 'part');
    }
    const M = Job.m; this.falling = this.falling.filter((f) => {
      f.v += 6 * dt; f.z -= f.v * dt; const it = this.items[f.s.part], m = this.slugs[f.s.hole], end = f.z < -0.5;
      M.makeTranslation(it.x, it.y, end ? -50 : f.z); m.setMatrixAt(f.s.part, M); m.instanceMatrix.needsUpdate = true; return !end;
    });
    return ev;
  }
  static m = new THREE.Matrix4();
  /** Деталь забрали: гасим её отрезок шва, чтобы он не висел в воздухе. */
  release(i) { const a = this.kerf.geometry.attributes.position; for (const [f, t] of this.ranges[i]) a.array.fill(0, f, t); a.needsUpdate = true; }
  dispose() { this.group.removeFromParent(); this.group.traverse((o) => { if (o.geometry && o.geometry !== this.partGeo) o.geometry.dispose(); }); }
}
