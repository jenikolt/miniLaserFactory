// Станок «ЛУЧ-7»: корпус, портал, режущая голова, кожух, пульт, ящик и кран.
import * as THREE from 'three';
import { Kit, C, canvasTex, decal, hit, FONT } from './kit.js';
import { glow } from './fx.js';
import { POS } from './world.js';
import { bbox } from './logic.js';

export const BED = { x: -0.12, y: 0.88 };         // центр листа на столе, локально к станку
export const PARK = [1.55, 0];                    // парковка головы в координатах листа

export function buildMachine(scene) {
  const M = { root: new THREE.Group() }; M.root.position.set(...POS.machine); scene.add(M.root);
  const k = new Kit(), L = 1.86, D = 1.02;
  k.box('paint', C.dark, [L * 2 - 0.1, 0.12, D * 2 - 0.1], [0, 0, 0]);
  k.box('paint', C.ivory, [L * 2, 0.84, 0.16], [0, 0.1, D - 0.08], 0.035); k.box('paint', C.ivory, [L * 2, 0.84, 0.16], [0, 0.1, -D + 0.08], 0.035);
  k.box('paint', C.ivory, [0.24, 0.84, D * 2 - 0.02], [-L + 0.12, 0.1, 0], 0.035); k.box('paint', C.ivory, [0.24, 0.84, D * 2 - 0.02], [L - 0.12, 0.1, 0], 0.035);
  k.box('paint', C.vermil, [L * 2 + 0.01, 0.1, 0.17], [0, 0.72, D - 0.08], 0.01); k.box('paint', C.vermil, [0.25, 0.1, D * 2], [L - 0.12, 0.72, 0], 0.01); k.box('paint', C.vermil, [0.25, 0.1, D * 2], [-L + 0.12, 0.72, 0], 0.01);
  k.box('matte', 0x2a2422, [L * 2 - 0.4, 0.05, D * 2 - 0.3], [0, 0.3, 0]);
  // выдвижные ящики для обрезков, решётка, ножки
  for (const x of [-1.15, -0.25, 0.65]) { k.box('paint', 0xdcd4bf, [0.82, 0.4, 0.03], [x, 0.2, D + 0.002], 0.012); k.box('metal', C.steel, [0.3, 0.025, 0.04], [x, 0.5, D + 0.025], 0.008); }
  for (let i = 0; i < 7; i++) k.box('paint', C.dark, [0.42, 0.022, 0.02], [1.42, 0.24 + i * 0.055, D + 0.0]);
  for (const x of [-1.6, 1.6]) for (const z of [-0.8, 0.8]) k.cyl('metal', C.zinc, [0.07, 0.09, 0.05, 16], [x, 0, z]);
  // гребёнки стола
  for (let x = -1.52; x <= 1.5; x += 0.13) k.box('metal', 0x6d6f6c, [0.014, 0.3, D * 2 - 0.34], [x, 0.575, 0]);
  // направляющие
  for (const s of [-1, 1]) { k.box('metal', C.steel, [L * 2 - 0.2, 0.035, 0.05], [0, 0.94, s * (D - 0.08)]); k.box('paint', C.dark, [0.06, 0.09, 0.12], [-L + 0.13, 0.94, s * (D - 0.08)], 0.01); k.box('paint', C.dark, [0.06, 0.09, 0.12], [L - 0.13, 0.94, s * (D - 0.08)], 0.01); }
  for (let i = 0; i < 26; i++) k.box('paint', C.rubber, [0.1, 0.05, 0.09], [-1.55 + i * 0.12, 0.945, -D + 0.24], 0.012);
  k.cyl('metal', C.zinc, [0.03, 0.03, 0.75, 12], [L + 0.1, 0.55, -D + 0.15]); k.box('paint', C.dark, [0.14, 0.05, 0.1], [L + 0.04, 0.6, -D + 0.15]);
  M.root.add(k.build());
  const logo = canvasTex(512, 128, (x, w, h) => { x.fillStyle = '#ece5d3'; x.fillRect(0, 0, w, h); x.fillStyle = '#d2452c'; x.font = `800 108px ${FONT}`; x.fillText('ЛУЧ-7', 14, 100); x.fillRect(284, 24, 6, 80); x.fillStyle = '#2c4a40'; x.font = `600 38px ${FONT}`; x.fillText('волоконный', 308, 58); x.fillText('6 кВт', 308, 98); });
  // фирменная табличка стоит на правом борту
  M.root.add(decal(0.86, 0.215, logo, [L + 0.006, 0.42, 0.25], [0, Math.PI / 2, 0]));

  /* --- светофор --- */
  M.tower = [0xd2452c, 0xe9b92f, 0x57b36a].map((c, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.1, 18), new THREE.MeshBasicMaterial({ color: c })); m.position.set(L + 0.1, 1.56 - i * 0.105, -D + 0.15); m.userData.c = new THREE.Color(c); M.root.add(m); return m; });
  M.setTower = (i) => M.tower.forEach((m, j) => m.material.color.copy(m.userData.c).multiplyScalar(i === j ? 1.25 : 0.22));

  /* --- портал --- */
  const g = new Kit(); g.box('paint', C.vermil, [0.2, 0.2, D * 2 - 0.2], [0.13, 1.14, 0], 0.03); g.box('paint', C.ivory, [0.205, 0.06, 1.2], [0.13, 1.21, 0]);
  for (const s of [-1, 1]) { g.box('paint', C.dark, [0.32, 0.17, 0.12], [0.1, 0.985, s * (D - 0.08)], 0.025); g.cyl('metal', C.zinc, [0.05, 0.05, 0.14, 14], [0.16, 1.32, s * (D - 0.12)]); }
  g.box('metal', C.steel, [0.02, 0.025, D * 2 - 0.3], [0.025, 1.28, 0]); g.box('metal', C.steel, [0.02, 0.025, D * 2 - 0.3], [0.025, 1.17, 0]);
  M.gantry = g.build(); M.root.add(M.gantry);
  /* --- голова --- */
  M.head = new THREE.Group(); M.gantry.add(M.head);
  M.head.add(new Kit().box('paint', C.ivory, [0.08, 0.2, 0.2], [0.0, 1.13, 0], 0.02).build());
  const q = new Kit(); q.box('paint', C.deep, [0.13, 0.2, 0.14], [-0.055, 0.16, 0], 0.025); q.cyl('metal', C.steel, [0.045, 0.045, 0.1, 18], [-0.055, 0.07, 0]); q.cyl('metal', C.copper, [0.04, 0.012, 0.055, 18], [-0.055, 0.018, 0]); q.cyl('paint', C.yellow, [0.02, 0.02, 0.05, 10], [-0.055, 0.35, 0]); q.box('paint', C.vermil, [0.012, 0.05, 0.08], [-0.124, 0.24, 0]);
  M.tool = q.build(); M.head.add(M.tool); // z-ось: y 0 = кончик сопла
  // оптоволокно от головы к порталу
  const cab = new Kit(); cab.tube('paint', C.yellow, [[-0.055, 1.33, 0], [-0.04, 1.47, 0.02], [0.05, 1.49, 0.1], [0.1, 1.36, 0.16]], 0.014, 16); M.head.add(cab.build());
  M.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 1, 6), new THREE.MeshBasicMaterial({ color: 0xfff0d0, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); M.head.add(M.beam);
  M.flare = glow(0xffb060, 0.5); M.core = glow(0xffffff, 0.14); M.head.add(M.flare, M.core);
  M.light = new THREE.PointLight(0xffa050, 0, 5, 1.6); M.head.add(M.light);
  M.moveTo = (x, y) => { M.gantry.position.x = BED.x + x + 0.055; M.head.position.z = -y; M.hx = x; M.hy = y; };
  M.lift = (h) => { M.tool.position.y = BED.y + h; };
  M.laser = (on, top = 0.02, flick = 1) => {
    M.beam.visible = M.flare.visible = M.core.visible = on; M.light.intensity = on ? 3.2 * flick : 0; if (!on) return;
    const y0 = BED.y + top, y1 = M.tool.position.y + 0.02; M.beam.scale.y = Math.max(0.01, y1 - y0); M.beam.position.set(-0.055, (y0 + y1) / 2, 0); M.flare.position.set(-0.055, y0 + 0.012, 0); M.core.position.copy(M.flare.position); M.flare.scale.setScalar(0.4 + 0.22 * flick); M.core.scale.setScalar(0.1 + 0.06 * flick); M.light.position.set(-0.14, y0 + 0.1, 0.06);
  };
  M.nozzle = (v) => v.set(M.gantry.position.x - 0.055, 0, M.head.position.z).add(M.root.position);
  M.moveTo(...PARK); M.lift(0.12); M.laser(false);

  /* --- кожух --- */
  M.hood = new THREE.Group(); M.hood.position.set(0, 0.95, -D + 0.02);
  const h = new Kit(), HH = 0.66, FY = 0.3, HD = D * 2 - 0.02, bar = (a, b, d) => h.box('paint', C.deep, a, b, 0.015, d);
  for (const s of [-1, 1]) { const x = s * (L - 0.03); bar([0.06, HH, 0.06], [x, 0, 0.03]); bar([0.06, 0.05, HD], [x, 0, HD / 2]); bar([0.06, 0.06, 1.4], [x, HH - 0.03, 0.7]); bar([0.06, FY, 0.06], [x, 0, HD - 0.03]); const l = Math.hypot(HD - 1.4, HH - FY); bar([0.06, 0.06, l], [x, (HH + FY) / 2 - 0.03, (HD + 1.4) / 2], [Math.atan2(HH - FY, HD - 1.4), 0, 0]); }
  bar([L * 2, 0.07, 0.06], [0, HH - 0.035, 0.03]); bar([L * 2, 0.06, 0.06], [0, HH - 0.03, 1.4]); bar([L * 2, 0.06, 0.06], [0, FY - 0.03, HD - 0.03]); bar([L * 2, 0.06, 0.06], [0, 0, HD - 0.03]); bar([0.04, 0.045, 1.4], [0, HH - 0.02, 0.7]);
  h.box('metal', C.steel, [0.9, 0.035, 0.05], [0, 0.1, HD + 0.05], 0.015); for (const s of [-0.42, 0.42]) h.box('metal', C.steel, [0.035, 0.035, 0.08], [s, 0.1, HD + 0.02]);
  M.hood.add(h.build({ receive: false }));
  const gl = new THREE.MeshStandardMaterial({ color: 0xe8842c, transparent: true, opacity: 0.17, roughness: 0.08, metalness: 0, side: THREE.DoubleSide, depthWrite: false });
  const pane = (w, d, p, r) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), gl); m.position.set(...p); m.rotation.set(...r); m.renderOrder = 5; M.hood.add(m); };
  pane(L * 2 - 0.1, 1.36, [0, HH, 0.7], [-Math.PI / 2, 0, 0]); { const l = Math.hypot(HD - 1.4, HH - FY); pane(L * 2 - 0.1, l, [0, (HH + FY) / 2, (HD + 1.4) / 2], [-Math.atan2(HD - 1.4, HH - FY), 0, 0]); } pane(L * 2 - 0.1, FY, [0, FY / 2, HD - 0.03], [0, 0, 0]);
  { const s = new THREE.Shape([[0, 0], [HD, 0], [HD, FY], [1.4, HH], [0, HH]].map((p) => new THREE.Vector2(...p))), sg = new THREE.ShapeGeometry(s); for (const q of [-1, 1]) { const m = new THREE.Mesh(sg, gl); m.rotation.y = -Math.PI / 2; m.position.x = q * (L - 0.03); m.renderOrder = 5; M.hood.add(m); } }
  M.root.add(M.hood); M.setHood = (v) => { M.hood.rotation.x = -1.3 * v; M.hoodOpen = v; }; M.setHood(0);

  /* --- пульт --- */
  const P = M.panel = new THREE.Group(); P.position.set(...POS.console); P.rotation.y = 0.12; scene.add(P);
  const c = new Kit(); c.box('paint', C.dark, [0.5, 0.05, 0.42], [0, 0, 0], 0.02); c.box('paint', C.ivory, [0.2, 0.9, 0.16], [0, 0.04, -0.04], 0.04); c.box('paint', C.ivory, [0.86, 0.12, 0.4], [0, 0.92, 0.04], 0.03, [0.3, 0, 0]); c.box('paint', C.deep, [0.86, 0.6, 0.09], [0, 1.1, -0.2], 0.03, [-0.22, 0, 0]);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) c.box('paint', 0xd6cdb6, [0.042, 0.02, 0.042], [-0.32 + i * 0.05, 1.045 - j * 0.0165, 0.02 + j * 0.052], 0, [0.3, 0, 0]);
  c.box('paint', C.yellow, [0.13, 0.03, 0.13], [0.3, 1.027, 0.07], 0.01, [0.3, 0, 0]); P.add(c.build());
  M.estop = new Kit().cyl('paint', C.vermil, [0.048, 0.04, 0.05, 20], [0, 0, 0]).build(); M.estop.position.set(0.3, 1.05, 0.08); M.estop.rotation.x = 0.3; P.add(M.estop);
  M.cv = document.createElement('canvas'); M.cv.width = 384; M.cv.height = 256; M.cx = M.cv.getContext('2d'); M.tex = new THREE.CanvasTexture(M.cv); M.tex.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.5), new THREE.MeshBasicMaterial({ map: M.tex })); scr.position.set(0, 1.4, -0.152); scr.rotation.x = -0.22; P.add(scr);

  /* --- ящик --- */
  M.newCrate = () => {
    const w = new Kit(), S = 0.52; w.box('paint', C.woodD, [S * 2, 0.04, S * 2], [0, 0, 0]); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { w.box('paint', i % 2 ? 0xc08d5c : C.wood, [S * 2, 0.115, 0.03], [0, 0.03 + i * 0.13, s * S], 0.006); w.box('paint', i % 2 ? 0xc08d5c : C.wood, [0.03, 0.115, S * 2], [s * S, 0.03 + i * 0.13, 0], 0.006); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) w.box('paint', C.woodD, [0.07, 0.42, 0.07], [a * (S - 0.03), 0, b * (S - 0.03)], 0.008);
    const g = w.build(); g.position.set(...POS.crate); g.userData.n = 0; g.userData.top = 0.045; hit('crate', [1.1, 0.5, 1.1], [0, 0.25, 0], g);
    g.add(decal(0.5, 0.2, canvasTex(200, 80, (x) => { x.fillStyle = '#c08d5c'; x.fillRect(0, 0, 200, 80); x.fillStyle = '#4a2f1b'; x.font = `800 44px ${FONT}`; x.textAlign = 'center'; x.fillText('ГОТОВО', 100, 56); }), [0, 0.215, S + 0.017])); scene.add(g); return g;
  };

  /* --- кран --- */
  const J = M.crane = { x: -2.6, z: 0.6, y: 2.5 }; J.g = new THREE.Group(); scene.add(J.g);
  const j = new Kit(); j.box('paint', C.yellow, [0.16, 0.2, 7.3], [0, 3.3, -0.35], 0.02); j.box('paint', C.dark, [0.6, 0.34, 0.16], [0, 3.22, -3.86], 0.03); j.tube('metal', C.zinc, [[0, 4.02, -3.95], [0, 3.52, 1.2]], 0.02, 4); j.box('paint', C.yellow, [0.1, 0.8, 0.1], [0, 3.3, -3.95]); for (let i = 0; i < 6; i++) j.box('paint', C.dark, [0.163, 0.2, 0.09], [0, 3.301, 3.2 - i * 0.2]);
  J.g.add(j.build({ receive: false })); J.t = new THREE.Group(); J.g.add(J.t); J.t.add(new Kit().box('paint', C.vermil, [0.32, 0.2, 0.36], [0, 3.12, 0], 0.03).cyl('metal', C.zinc, [0.07, 0.07, 0.4, 16], [0, 3.02, 0], [Math.PI / 2, 0, 0]).build());
  J.l = new THREE.Group(); J.t.add(J.l);
  const l = new Kit(); l.box('paint', C.yellow, [2.0, 0.07, 0.08], [0, 0.12, 0], 0.01); for (const x of [-0.85, 0, 0.85]) { l.box('paint', C.yellow, [0.07, 0.06, 0.95], [x, 0.11, 0], 0.01); for (const z of [-0.42, 0.42]) { l.cyl('metal', C.steel, [0.014, 0.014, 0.08, 8], [x, 0.04, z]); l.cyl('paint', C.rubber, [0.035, 0.075, 0.045, 18], [x, 0, z]); } } l.box('paint', C.blue, [0.3, 0.13, 0.2], [0.35, 0.17, 0], 0.03); l.ring('metal', C.steel, [0.05, 0.014], [0, 0.3, 0]); l.box('metal', C.steel, [0.03, 0.12, 0.03], [0, 0.17, 0]); J.l.add(l.build({ receive: false }));
  J.c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 6), new THREE.MeshBasicMaterial({ color: 0x2b2f30 })); J.t.add(J.c);
  J.set = (x, y, z) => { J.x = x; J.y = y; J.z = z; J.g.position.x = x; J.t.position.z = z; J.l.position.y = y; const a = y + 0.34, b = 3.12; J.c.scale.y = b - a; J.c.position.y = (a + b) / 2; }; J.set(J.x, J.y, J.z);

  hit('machine', [3.7, 1.0, 2.0], [0, 0.5, 0], M.root); hit('hood', [3.7, 0.6, 1.9], [0, 0.33, 1.0], M.hood); hit('estop', [0.18, 0.16, 0.18], [0.3, 1.08, 0.08], P); hit('console', [0.9, 1.7, 0.5], [0, 0.85, -0.05], P);
  M.root.updateMatrixWorld(true); return M;
}

/** Экран пульта. Рисуется не чаще 6 раз в секунду. */
export function drawScreen(M, s) {
  const x = M.cx, W = 384, H = 256; x.fillStyle = s.on ? '#12302a' : '#0b1211'; x.fillRect(0, 0, W, H); if (!s.on) { M.tex.needsUpdate = true; return; }
  x.fillStyle = '#e9b92f'; x.font = `700 26px ${FONT}`; x.fillText(s.title, 14, 30); x.fillStyle = '#9fc4b2'; x.font = `600 20px ${FONT}`; x.textAlign = 'right'; x.fillText(s.right || '', W - 14, 30); x.textAlign = 'left';
  if (s.part) {
    const S = 134, ox = W / 2, oy = 134, sh = s.sheet; x.strokeStyle = '#3f6e5f'; x.lineWidth = 2; x.strokeRect(ox - sh.w * S / 2, oy - sh.h * S / 2, sh.w * S, sh.h * S);
    s.items.forEach((it, i) => { x.beginPath(); for (const c of [s.part.outline, ...s.part.holes]) { c.forEach(([a, b], n) => x[n ? 'lineTo' : 'moveTo'](ox + (a + it.x) * S, oy - (b + it.y) * S)); x.closePath(); } if (i < s.done) { x.fillStyle = '#57b36a'; x.fill('evenodd'); } else { x.strokeStyle = i === s.done && s.k != null ? '#e9b92f' : '#7fae9c'; x.lineWidth = 1.5; x.stroke(); } });
    if (s.head) { x.fillStyle = '#ff6a45'; x.beginPath(); x.arc(ox + s.head[0] * S, oy - s.head[1] * S, 5, 0, 7); x.fill(); }
  } else if (s.lines) { x.font = `600 27px ${FONT}`; s.lines.forEach((t, i) => { x.fillStyle = i ? '#cfe3d8' : '#fff'; x.fillText(t, 14, 84 + i * 36); }); }
  if (s.k != null) { x.fillStyle = '#1f4a40'; x.fillRect(14, H - 20, W - 28, 9); x.fillStyle = '#e9b92f'; x.fillRect(14, H - 20, (W - 28) * s.k, 9); }
  M.tex.needsUpdate = true;
}
