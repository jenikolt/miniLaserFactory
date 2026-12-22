// Оператор-фигурка и робот-уборщик.
import * as THREE from 'three';
import { Kit, C, canvasTex, hit } from './kit.js';
import { lerp } from './anim.js';

const blobTex = () => canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 4, 32, 32, 31); g.addColorStop(0, 'rgba(15,28,24,.55)'); g.addColorStop(1, 'rgba(15,28,24,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
let bt; const blob = (s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: (bt ??= blobTex()), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.012; return m; };
const NOSH = { cast: false };

export class Operator {
  constructor(scene) {
    this.g = new THREE.Group(); this.b = new THREE.Group(); this.g.add(blob(1), this.b); scene.add(this.g);
    const k = new Kit(), pants = 0x35577a;
    for (const s of [-1, 1]) { k.cyl('paint', C.dark, [0.085, 0.1, 0.09, 16], [s * 0.1, 0, 0.02]); k.cyl('paint', pants, [0.095, 0.085, 0.36, 16], [s * 0.1, 0.08, 0]); }
    k.cyl('paint', pants, [0.2, 0.22, 0.3, 24], [0, 0.4, 0]); k.cyl('paint', C.yellow, [0.17, 0.205, 0.38, 24], [0, 0.69, 0]); k.box('paint', pants, [0.24, 0.24, 0.03], [0, 0.72, 0.175], 0.012, [-0.09, 0, 0]);
    for (const s of [-0.09, 0.09]) k.box('paint', pants, [0.04, 0.38, 0.4], [s, 0.7, 0], 0.01);
    k.cyl('paint', C.white, [0.196, 0.202, 0.035, 24], [0, 0.735, 0]); this.b.add(k.build(NOSH));
    this.h = new THREE.Group(); this.h.position.y = 1.07; const h = new Kit(); h.ball('paint', 0xe9b98c, 0.17, [0, 0.13, 0], 24);
    { const g = new THREE.SphereGeometry(0.195, 24, 10, 0, 7, 0, 1.45); h.geo('paint', C.vermil, g, [0, 0.16, -0.005], [-0.12, 0, 0]); } h.cyl('paint', C.vermil, [0.21, 0.215, 0.02, 24], [0, 0.17, 0.02], [-0.12, 0, 0]); h.box('paint', C.vermil, [0.05, 0.03, 0.3], [0, 0.335, -0.02], 0.012);
    h.box('paint', C.dark, [0.27, 0.075, 0.06], [0, 0.1, 0.135], 0.025); for (const s of [-0.062, 0.062]) h.box('metal', 0x8fe0c0, [0.09, 0.048, 0.02], [s, 0.113, 0.162], 0.008); h.ball('paint', 0xdd9c74, 0.025, [0, 0.085, 0.175], 10); h.box('paint', 0x6b4427, [0.11, 0.028, 0.02], [0, 0.045, 0.15], 0.009);
    this.h.add(h.build(NOSH)); this.b.add(this.h);
    this.arms = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * 0.2, 1.0, 0); a.add(new Kit().cyl('paint', C.yellow, [0.055, 0.05, 0.3, 14], [0, -0.3, 0]).ball('paint', 0xe9e0c4, 0.062, [0, -0.33, 0], 14).build(NOSH)); a.rotation.z = s * 0.16; this.b.add(a); return a; });
    hit('operator', [0.55, 1.5, 0.55], [0, 0.75, 0], this.g);
    this.p = [2.35, 2.35]; this.path = []; this.face = Math.PI; this.t = 0; this.wave = 0; this.work = 0; this.g.position.set(this.p[0], 0, this.p[1]); this.g.rotation.y = this.face;
  }
  /** Ходит через проход z=2.75, чтобы не идти сквозь оборудование. */
  go(x, z, face = Math.PI) {
    const A = 2.75; if (this.path.length === 0 && Math.hypot(this.p[0] - x, this.p[1] - z) < 0.05) { this.goal = face; return; }
    this.path = Math.abs(this.p[0] - x) < 0.4 ? [[x, z]] : [[this.p[0], A], [x, A], [x, z]]; this.goal = face;
  }
  get walking() { return this.path.length > 0; }
  update(dt) {
    this.t += dt; let w = 0;
    if (this.path.length) {
      const [x, z] = this.path[0], dx = x - this.p[0], dz = z - this.p[1], d = Math.hypot(dx, dz), st = 1.9 * dt;
      if (d <= st) { this.p = [x, z]; this.path.shift(); } else { this.p[0] += dx / d * st; this.p[1] += dz / d * st; this.face = Math.atan2(dx, dz); } w = 1;
    } else if (this.goal != null) this.face = this.goal;
    let da = this.face - this.g.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); this.g.rotation.y += da * Math.min(1, dt * 9);
    this.g.position.set(this.p[0], 0, this.p[1]); const s = Math.sin(this.t * 11);
    this.b.position.y = w ? Math.abs(s) * 0.07 : Math.sin(this.t * 1.8) * 0.004; this.b.rotation.z = lerp(this.b.rotation.z, w ? s * 0.09 : 0, 0.3);
    this.wave = Math.max(0, this.wave - dt); const [l, r] = this.arms, wk = this.work && !w ? 1 : 0;
    l.rotation.x = lerp(l.rotation.x, w ? s * 0.8 : wk ? -1.15 + Math.sin(this.t * 7) * 0.1 : 0, 0.3); r.rotation.x = lerp(r.rotation.x, this.wave ? -2.7 : w ? -s * 0.8 : wk ? -1.15 + Math.cos(this.t * 8) * 0.1 : 0, 0.3); r.rotation.z = 0.16 + (this.wave ? Math.sin(this.t * 14) * 0.35 : 0);
    this.h.rotation.y = w ? 0 : Math.sin(this.t * 0.6) * 0.25; this.h.rotation.x = wk ? 0.14 : 0;
  }
}

export class Sweeper {
  constructor(scene) {
    this.g = new THREE.Group(); scene.add(this.g); this.g.add(blob(0.8)); this.b = new THREE.Group(); this.g.add(this.b);
    const k = new Kit(); k.cyl('paint', C.ivory, [0.24, 0.26, 0.12, 30], [0, 0.03, 0]); k.cyl('paint', C.dark, [0.262, 0.262, 0.03, 30], [0, 0.045, 0]); k.cyl('paint', C.green, [0.11, 0.13, 0.04, 22], [0, 0.15, 0]); for (const s of [-0.07, 0.07]) k.ball('glow', 0x9ff5cf, 0.022, [s, 0.115, 0.232], 10); this.b.add(k.build(NOSH));
    this.br = new Kit(); for (let i = 0; i < 6; i++) this.br.box('paint', C.vermil, [0.012, 0.01, 0.13], [Math.sin(i * 1.05) * 0.06, 0, Math.cos(i * 1.05) * 0.06], 0, [0, i * 1.05, 0]); this.br = this.br.build(NOSH); this.br.position.set(0.17, 0.015, 0.17); this.b.add(this.br);
    this.pts = [[-2.2, 3.7], [5.6, 3.7], [4.72, 2.9], [4.72, -2.4], [5.3, -2.4], [4.72, -2.1], [4.72, 3.0], [0, 3.75]]; this.i = 0; this.g.position.set(0, 0, 3.7); this.spin = 0; this.rest = 0; hit('sweeper', [0.65, 0.35, 0.65], [0, 0.16, 0], this.g);
  }
  poke() { this.spin = 1.4; }
  update(dt) {
    this.br.rotation.y += dt * 12;
    if (this.spin > 0) { this.spin -= dt; this.g.rotation.y += dt * 10; this.b.position.y = Math.abs(Math.sin(this.spin * 9)) * 0.06; return; } this.b.position.y = 0;
    if (this.rest > 0) { this.rest -= dt; return; }
    const [x, z] = this.pts[this.i], p = this.g.position, dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); let a = Math.atan2(dx, dz) - this.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); this.g.rotation.y += Math.sign(a) * Math.min(Math.abs(a), dt * 2.4);
    if (Math.abs(a) < 0.25) { const s = Math.min(d, 0.55 * dt); p.x += dx / d * s; p.z += dz / d * s; } if (d < 0.05) { this.i = (this.i + 1) % this.pts.length; this.rest = Math.random() * 3; }
  }
}
