// Помещение и статичное оборудование. Координаты в метрах, центр цеха — (0,0,0).
import * as THREE from 'three';
import { Kit, C, canvasTex, decal, hit, FONT, mats } from './kit.js';
import { MATERIALS } from './logic.js';
import { sheetMaterial, partGeometry, thick } from './job.js';
import { getPart, PARTS } from './logic.js';

export const POS = { machine: [0, 0, -0.2], stack: [-4.5, 0, -0.2], scrap: [-4.5, 0, 2.75], crate: [3.6, 0.62, 1.5], console: [2.35, 0, 1.45], bench: [5.45, 0, -3.55] };
const RX = 6.6, RZ = 4.2, WH = 4.2;

function floorTex() {
  const S = 150, W = RX * 2 * S, H = RZ * 2 * S;
  return canvasTex(W, H, (x) => {
    const X = (v) => (v + RX) * S, Z = (v) => (v + RZ) * S;
    x.fillStyle = '#a9b3a6'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 2600; i++) { const v = Math.random(); x.fillStyle = v > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(20,40,30,.05)'; const r = 1 + Math.random() * 3; x.fillRect(Math.random() * W, Math.random() * H, r, r); }
    x.strokeStyle = 'rgba(40,60,50,.22)'; x.lineWidth = 2;
    for (let a = -4.4; a < RX; a += 2.2) { x.beginPath(); x.moveTo(X(a), 0); x.lineTo(X(a), H); x.stroke(); }
    for (let a = -2.1; a < RZ; a += 2.1) { x.beginPath(); x.moveTo(0, Z(a)); x.lineTo(W, Z(a)); x.stroke(); }
    // потёртости и пятна
    for (let i = 0; i < 26; i++) { x.save(); x.translate(Math.random() * W, Z(2 + Math.random() * 2)); x.rotate((Math.random() - 0.5) * 0.5); x.strokeStyle = 'rgba(50,55,50,.10)'; x.lineWidth = 2 + Math.random() * 4; x.beginPath(); x.arc(0, 0, 60 + Math.random() * 160, 0, 0.9); x.stroke(); x.restore(); }
    // дорожка для людей
    x.fillStyle = 'rgba(95,130,112,.55)'; x.fillRect(X(-2.75), Z(2.25), S * 9.35, S * 1.05);
    x.fillStyle = '#e9b92f'; x.fillRect(X(-2.75), Z(2.2), S * 9.35, 9); x.fillRect(X(-2.75), Z(3.3), S * 9.35, 9);
    // зебра у станка
    const zebra = (a, b, w, h) => { x.save(); x.beginPath(); x.rect(X(a), Z(b), w * S, h * S); x.clip(); x.fillStyle = '#e9b92f'; x.fillRect(X(a), Z(b), w * S, h * S); x.fillStyle = '#2b2f30'; for (let i = -h * S; i < w * S + h * S; i += 34) { x.beginPath(); x.moveTo(X(a) + i, Z(b)); x.lineTo(X(a) + i + 17, Z(b)); x.lineTo(X(a) + i + 17 - h * S, Z(b + h)); x.lineTo(X(a) + i - h * S, Z(b + h)); x.fill(); } x.restore(); };
    zebra(-2.25, 1.28, 4.0, 0.1); zebra(-2.25, -1.62, 0.1, 2.9); zebra(2.76, -3.9, 0.08, 5.9); zebra(4.36, -3.9, 0.08, 5.9);
    const zone = (a, b, w, h, t) => { x.strokeStyle = '#f5f1e6'; x.lineWidth = 7; x.strokeRect(X(a), Z(b), w * S, h * S); x.fillStyle = '#f5f1e6'; x.font = `700 34px ${FONT}`; x.fillText(t, X(a) + 14, Z(b + h) - 14); };
    zone(-6.1, -1.25, 3.2, 2.3, 'МЕТАЛЛ'); zone(-6.1, 1.85, 3.2, 1.85, 'ЛОМ');
    // мягкие контактные тени (shadowBlur работает и в iOS Safari, ctx.filter — нет)
    const ao = (a, b, w, h, r = 34, o = 0.55) => { x.save(); x.shadowColor = `rgba(18,30,26,${o})`; x.shadowBlur = r; x.shadowOffsetX = 9000; x.fillStyle = '#000'; x.fillRect(X(a) - 9000, Z(b), w * S, h * S); x.restore(); };
    ao(-1.9, -1.25, 3.8, 2.1); ao(-6, -0.95, 3, 1.5); ao(-6, 2.1, 3, 1.3); ao(3.05, -4.2, 1.1, 6.3, 30, 0.4); ao(2.05, 1.2, 0.6, 0.5, 22);
    ao(4.6, -4.2, 1.8, 0.95); ao(-6.4, -4.1, 1.5, 1.4); ao(-3.7, -4.1, 1.5, 0.6); ao(-2, -4.1, 1.3, 0.7); ao(-0.4, -4.1, 2.9, 0.9);
    ao(-RX - 0.1, -RZ - 0.3, 13.4, 0.35, 60); ao(-RX - 0.4, -RZ, 0.42, 8.4, 60); ao(5.0, 0.7, 1.3, 1.1, 26);
  });
}

const poster = (w, h, draw) => canvasTex(w, h, draw);

export function buildWorld(scene) {
  const W = { root: new THREE.Group(), hits: new THREE.Group(), anim: [] }; scene.add(W.root, W.hits);
  const k = new Kit(), add = (o) => (W.root.add(o), o);

  /* --- коробка диорамы --- */
  k.box('paint', C.woodD, [RX * 2 + 1.1, 0.42, RZ * 2 + 1.1], [0, -0.62, 0], 0.1);
  k.box('paint', C.wood, [RX * 2 + 0.9, 0.08, RZ * 2 + 0.9], [0, -0.2, 0], 0.03);
  k.box('matte', 0x8b9488, [RX * 2 + 0.3, 0.119, RZ * 2 + 0.3], [0, -0.12, 0]);
  const wallL = (y, h, c) => k.box('matte', c, [0.22, h, RZ * 2 + 0.22], [-RX - 0.11, y, -0.11]);
  const G = 3.6, GW = 0.72, GH = 1.75; // ворота конвейера
  const wallB = (y, h, c, gate) => { if (!gate) return k.box('matte', c, [RX * 2, h, 0.22], [0, y, -RZ - 0.11]); const l = G - GW + RX, r = RX - G - GW; k.box('matte', c, [l, h, 0.22], [-RX + l / 2, y, -RZ - 0.11]); k.box('matte', c, [r, h, 0.22], [RX - r / 2, y, -RZ - 0.11]); };
  wallL(0, 1.35, C.green); wallL(1.35, WH - 1.35, C.wall); wallB(0, 1.35, C.green, 1); wallB(1.35, GH - 1.35, C.wall, 1); wallB(GH, WH - GH, C.wall);
  k.box('paint', C.vermil, [0.03, 0.06, RZ * 2], [-RX + 0.012, 1.33, 0]);
  { const l = G - GW + RX, r = RX - G - GW; k.box('paint', C.vermil, [l, 0.06, 0.03], [-RX + l / 2, 1.33, -RZ + 0.012]); k.box('paint', C.vermil, [r, 0.06, 0.03], [RX - r / 2, 1.33, -RZ + 0.012]); }
  k.box('paint', C.deep, [0.34, 0.12, RZ * 2 + 0.34], [-RX - 0.11, WH, -0.11], 0.02); k.box('paint', C.deep, [RX * 2 + 0.1, 0.12, 0.34], [0.05, WH, -RZ - 0.11], 0.02);
  k.box('paint', C.deep, [0.1, 0.14, RZ * 2], [-RX + 0.05, 0, 0]);
  k.box('paint', C.dark, [0.12, GH, 0.3], [G - GW - 0.02, 0, -RZ - 0.08], 0.02); k.box('paint', C.dark, [0.12, GH, 0.3], [G + GW + 0.02, 0, -RZ - 0.08], 0.02); k.box('paint', C.yellow, [GW * 2 + 0.3, 0.16, 0.32], [G, GH - 0.04, -RZ - 0.07], 0.02);

  /* --- окна --- */
  W.glass = new THREE.MeshBasicMaterial({ color: 0xffffff, map: canvasTex(8, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bcdcea'); g.addColorStop(0.7, '#eef4ea'); g.addColorStop(1, '#d9e4d8'); x.fillStyle = g; x.fillRect(0, 0, w, h); }) });
  const win = (x, y, z, w, h, ry) => {
    const p = add(new THREE.Mesh(new THREE.PlaneGeometry(w, h), W.glass)); p.position.set(x, y + h / 2, z); p.rotation.y = ry;
    const s = Math.sin(ry), c = Math.cos(ry), bar = (u, v, bw, bh, d = 0.08) => k.box('paint', C.white, ry ? [d, bh, bw] : [bw, bh, d], [x + c * u + s * 0.02, v, z - s * u + c * 0.02], 0.01);
    const n = Math.round(w / 0.62); for (let i = 0; i <= n; i++) bar(-w / 2 + (w * i) / n, y - 0.03, i % n ? 0.045 : 0.09, h + 0.06);
    for (let i = 0; i <= 3; i++) bar(0, y + (h * i) / 3 - (i % 3 ? 0.02 : 0.045), w + 0.1, i % 3 ? 0.04 : 0.09);
    bar(0, y - 0.12, w + 0.25, 0.06, 0.26);
  };
  win(-RX + 0.02, 1.75, 0.95, 2.5, 1.9, Math.PI / 2); win(-RX + 0.02, 1.75, -2.2, 2.5, 1.9, Math.PI / 2);
  win(-3.6, 1.95, -RZ + 0.02, 1.9, 1.05, 0); win(5.45, 2.95, -RZ + 0.02, 1.7, 0.9, 0);

  /* --- рельс крана --- */
  k.box('paint', C.yellow, [8.9, 0.2, 0.1], [-2.05, 3.28, -RZ + 0.2], 0.01); k.box('paint', C.yellow, [8.9, 0.04, 0.24], [-2.05, 3.28, -RZ + 0.2]); k.box('paint', C.yellow, [8.9, 0.04, 0.24], [-2.05, 3.46, -RZ + 0.2]);
  for (let x = -6.2; x <= 2.3; x += 1.7) k.box('paint', C.dark, [0.12, 0.36, 0.18], [x, 3.2, -RZ + 0.09]);

  /* --- светильники --- */
  W.lamps = [];
  for (const x of [-4.9, -1.4, 1.7, 5.2]) {
    k.tube('paint', C.deep, [[x, 3.78, -RZ], [x, 3.98, -RZ + 0.35], [x, 3.95, -RZ + 0.75], [x, 3.82, -RZ + 0.8]], 0.022, 14);
    k.cyl('paint', C.deep, [0.05, 0.24, 0.16, 24], [x, 3.68, -RZ + 0.8]);
    const b = add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfff1cf }))); b.position.set(x, 3.67, -RZ + 0.8); W.lamps.push(b);
  }

  /* --- вытяжка с воздуховодом --- */
  k.box('paint', C.blue, [1.15, 1.5, 1.05], [-5.75, 0.12, -3.45], 0.05); k.box('paint', C.dark, [1.1, 0.12, 1.0], [-5.75, 0, -3.45]);
  for (let i = 0; i < 6; i++) k.box('paint', 0x2f5573, [0.8, 0.035, 0.02], [-5.75, 0.35 + i * 0.08, -2.92]);
  k.cyl('metal', C.steel, [0.2, 0.2, 1.1, 20], [-5.75, 1.6, -3.45]); k.cyl('metal', C.zinc, [0.23, 0.23, 0.05, 20], [-5.75, 1.95, -3.45]); k.cyl('metal', C.zinc, [0.23, 0.23, 0.05, 20], [-5.75, 2.45, -3.45]);
  k.tube('metal', C.steel, [[-5.75, 2.7, -3.45], [-5.7, 2.95, -3.5], [-5.4, 3.02, -3.6], [-1.5, 3.02, -3.6], [-1.1, 2.95, -3.55], [-1.05, 2.6, -3.4], [-1.05, 1.2, -2.6], [-1.05, 0.7, -1.7], [-1.05, 0.65, -1.2]], 0.13, 60);

  /* --- шкаф питания, источник, чиллер --- */
  k.box('paint', C.ivory, [1.15, 2.0, 0.55], [-1.35 - 0.1, 0.08, -3.8], 0.03); k.box('paint', C.dark, [1.1, 0.08, 0.5], [-1.45, 0, -3.8]);
  k.box('paint', 0xd9d1bc, [0.5, 1.7, 0.02], [-1.72, 0.22, -3.52], 0.008); k.box('paint', 0xd9d1bc, [0.5, 1.7, 0.02], [-1.18, 0.22, -3.52], 0.008);
  k.box('paint', C.yellow, [0.26, 0.34, 0.03], [-1.18, 1.18, -3.505], 0.01);
  k.box('paint', C.vermil, [1.2, 1.25, 0.8], [0.3, 0.1, -3.65], 0.05); k.box('paint', C.dark, [1.1, 0.1, 0.7], [0.3, 0, -3.65]); k.box('paint', C.ivory, [1.21, 0.2, 0.81], [0.3, 0.98, -3.65], 0.03);
  k.box('paint', C.white, [1.1, 1.45, 0.8], [1.75, 0.1, -3.65], 0.05); k.box('paint', C.dark, [1.0, 0.1, 0.7], [1.75, 0, -3.65]); k.cyl('paint', C.dark, [0.4, 0.4, 0.03, 32], [1.75, 0.82, -3.245], [Math.PI / 2, 0, 0]);
  k.tube('paint', C.blue, [[1.4, 0.3, -3.25], [1.35, 0.06, -2.9], [1.2, 0.05, -2.0], [1.1, 0.3, -1.25]], 0.035, 24); k.tube('paint', C.vermil, [[1.55, 0.3, -3.25], [1.5, 0.06, -2.9], [1.35, 0.05, -2.0], [1.3, 0.3, -1.25]], 0.035, 24);
  k.tube('paint', C.yellow, [[0.3, 0.4, -3.25], [0.3, 0.06, -2.9], [0.1, 0.05, -1.9], [0.1, 0.4, -1.25]], 0.03, 24); k.tube('paint', C.rubber, [[-1.4, 0.15, -3.5], [-1.2, 0.04, -3.0], [-0.4, 0.04, -2.2], [-0.4, 0.3, -1.25]], 0.035, 24);

  /* --- баллоны --- */
  const gas = [[0x3f74b5, -3.45], [0x2b2f30, -3.02], [C.green, -2.59]];
  gas.forEach(([c, x]) => { k.cyl('paint', c, [0.16, 0.16, 1.2, 24], [x, 0, -3.9]); k.ball('paint', c, 0.16, [x, 1.2, -3.9], 20); k.cyl('metal', C.copper, [0.035, 0.04, 0.16, 12], [x, 1.33, -3.9]); k.ring('metal', C.steel, [0.06, 0.012], [x, 1.5, -3.9], [Math.PI / 2, 0, 0]); k.cyl('paint', C.white, [0.055, 0.055, 0.03, 18], [x + 0.02, 1.39, -3.8], [Math.PI / 2, 0, 0]); });
  k.box('metal', C.zinc, [1.35, 0.05, 0.03], [-3.02, 0.85, -3.72]); k.box('paint', C.dark, [1.4, 0.04, 0.5], [-3.02, 0, -3.88]);
  W.gasLights = gas.map(([, x]) => { const m = add(new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0x3a4a3a }))); m.position.set(x, 1.62, -3.9); return m; });

  /* --- этажерка листов --- */
  const [sx, , sz] = POS.stack;
  for (const a of [-1.42, 1.42]) for (const b of [-0.76, 0.76]) k.box('paint', C.blue, [0.09, 0.62, 0.09], [sx + a, 0, sz + b], 0.01);
  for (const y of [0.1, 0.34, 0.58]) { k.box('paint', C.blue, [2.92, 0.05, 0.06], [sx, y, sz - 0.76]); k.box('paint', C.blue, [2.92, 0.05, 0.06], [sx, y, sz + 0.76]); for (let i = -1; i <= 1; i++) k.box('paint', C.blue, [0.06, 0.05, 1.5], [sx + i * 1.1, y, sz]); }
  ['brass', 'alu'].forEach((m, i) => { for (let j = 0; j < 3; j++) k.box('metal', MATERIALS[m].color, [2.6, 0.022, 1.4], [sx + (j % 2) * 0.015, 0.15 + i * 0.24 + j * 0.03, sz + 0.01 * j]); });
  W.stack = add(new THREE.Group()); W.stack.position.set(sx, 0.63, sz);
  W.setStack = (mat, t) => {
    W.stack.children.forEach((m) => m.geometry.dispose()); W.stack.clear(); const d = thick(t), mt = sheetMaterial(mat); W.stackTop = 0.63 + 5 * (d + 0.006);
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, d, 1.4), mt); m.position.set(i === 5 ? 0 : Math.sin(i * 9) * 0.02, d / 2 + i * (d + 0.006), i === 5 ? 0 : Math.cos(i * 7) * 0.02); m.castShadow = m.receiveShadow = true; W.stack.add(m); }
  };

  /* --- контейнер лома --- */
  { const [x, , z] = POS.scrap; k.box('paint', C.vermil, [3.0, 0.08, 1.45], [x, 0.12, z]); for (const s of [-1, 1]) { k.box('paint', C.vermil, [3.0, 0.42, 0.06], [x, 0.12, z + s * 0.72], 0.01); k.box('paint', C.vermil, [0.06, 0.42, 1.45], [x + s * 1.5, 0.12, z], 0.01); for (let i = -2; i <= 2; i++) k.box('paint', 0xb53a24, [0.06, 0.4, 0.05], [x + i * 0.6, 0.13, z + s * 0.76]); for (const q of [-1, 1]) k.cyl('paint', C.rubber, [0.07, 0.07, 0.06, 14], [x + s * 1.3, 0.04, z + q * 0.6], [Math.PI / 2, 0, 0]); }
    for (let i = 0; i < 26; i++) k.box('metal', [C.steel, C.zinc, 0xc9d0d4, 0xd9a441][i % 4], [0.1 + Math.random() * 0.4, 0.012, 0.05 + Math.random() * 0.12], [x + (Math.random() - 0.5) * 2.5, 0.2 + Math.random() * 0.1, z + (Math.random() - 0.5) * 1.1], 0, [Math.random() - 0.5, Math.random() * 3, Math.random() * 0.5]); }

  /* --- рольганг --- */
  { const x = 3.6; for (const s of [-1, 1]) { k.box('paint', C.deep, [0.07, 0.14, 6.4], [x + s * 0.55, 0.46, -1.0], 0.01); for (const z of [1.9, 0.4, -1.1, -2.6, -3.9]) { k.box('paint', C.deep, [0.07, 0.46, 0.07], [x + s * 0.55, 0, z]); k.box('paint', C.dark, [0.13, 0.02, 0.13], [x + s * 0.55, 0, z]); } }
    for (let z = 2.08; z > -4.2; z -= 0.17) k.cyl('metal', C.steel, [0.05, 0.05, 1.04, 12], [x, 0.03, z], [0, 0, Math.PI / 2]); k.box('paint', C.vermil, [1.17, 0.2, 0.06], [x, 0.44, 2.2], 0.01); }
  // роликам нужен подъём: они лежат осью на высоте 0.55 (см. cyl: y — низ до поворота)
  W.curtain = add(new THREE.Group()); W.curtain.position.set(3.6, 1.68, -4.12);
  const stripM = new THREE.MeshStandardMaterial({ color: 0xe8c96a, transparent: true, opacity: 0.55, roughness: 0.3, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const g = new THREE.PlaneGeometry(0.17, 1.12); g.translate(0, -0.56, 0); const m = new THREE.Mesh(g, stripM); m.position.x = -0.6 + i * 0.15; W.curtain.add(m); }

  /* --- верстак --- */
  { const [x, , z] = POS.bench; k.box('paint', C.wood, [1.8, 0.09, 0.8], [x, 0.82, z], 0.02); k.box('paint', C.green, [0.55, 0.8, 0.7], [x + 0.55, 0.02, z], 0.02); for (let i = 0; i < 4; i++) { k.box('paint', 0x6f9582, [0.47, 0.16, 0.02], [x + 0.55, 0.06 + i * 0.19, z + 0.355], 0.006); k.box('metal', C.steel, [0.16, 0.02, 0.03], [x + 0.55, 0.15 + i * 0.19, z + 0.375]); }
    for (const q of [-0.3, 0.3]) k.box('paint', C.deep, [0.07, 0.82, 0.07], [x - 0.82, 0, z + q]);
    // тиски
    k.box('paint', C.blue, [0.2, 0.09, 0.24], [x - 0.62, 0.91, z + 0.2], 0.02); k.box('paint', C.blue, [0.2, 0.14, 0.07], [x - 0.62, 0.98, z + 0.12], 0.015); k.box('paint', C.blue, [0.2, 0.14, 0.07], [x - 0.62, 0.98, z + 0.29], 0.015); k.cyl('metal', C.steel, [0.014, 0.014, 0.26, 8], [x - 0.62, 0.92, z + 0.42], [0, 0, Math.PI / 2]);
    // микроскоп
    k.box('paint', C.ivory, [0.2, 0.03, 0.26], [x - 0.12, 0.91, z + 0.05], 0.01); k.box('paint', C.ivory, [0.06, 0.34, 0.07], [x - 0.12, 0.92, z - 0.05], 0.015); k.cyl('paint', C.dark, [0.04, 0.03, 0.2, 14], [x - 0.12, 1.06, z + 0.06]); k.cyl('metal', C.steel, [0.028, 0.028, 0.1, 12], [x - 0.12, 1.25, z + 0.09], [0.6, 0, 0]);
    // кружка
    k.cyl('paint', C.vermil, [0.055, 0.05, 0.11, 18], [x + 0.2, 0.91, z + 0.22]); k.cyl('matte', 0x3b2416, [0.046, 0.046, 0.004, 16], [x + 0.2, 1.017, z + 0.22]); k.ring('paint', C.vermil, [0.034, 0.009], [x + 0.265, 0.965, z + 0.22]);
    // радио
    k.box('paint', C.woodD, [0.42, 0.24, 0.17], [x + 0.62, 0.91, z - 0.15], 0.03); k.box('matte', 0xd9c79a, [0.22, 0.17, 0.01], [x + 0.54, 0.945, z - 0.06]); k.cyl('paint', C.ivory, [0.035, 0.035, 0.02, 16], [x + 0.74, 1.02, z - 0.055], [Math.PI / 2, 0, 0]); k.cyl('metal', C.steel, [0.005, 0.005, 0.4, 6], [x + 0.76, 1.12, z - 0.18], [0, 0, -0.35]);
    // щит с инструментом
    k.box('matte', 0xc9a877, [1.75, 0.75, 0.03], [x, 1.3, -RZ + 0.03]); for (let i = 0; i < 5; i++) { k.box('metal', C.steel, [0.035, 0.3 - i * 0.03, 0.02], [x - 0.72 + i * 0.11, 1.5 + i * 0.03, -RZ + 0.06]); k.cyl('metal', C.steel, [0.035, 0.035, 0.02, 6], [x - 0.72 + i * 0.11, 1.8, -RZ + 0.06], [Math.PI / 2, 0, 0]); }
    k.box('paint', C.woodD, [0.03, 0.34, 0.03], [x - 0.05, 1.42, -RZ + 0.07]); k.box('metal', C.zinc, [0.18, 0.07, 0.06], [x - 0.05, 1.76, -RZ + 0.07], 0.01); for (let i = 0; i < 3; i++) { k.cyl('paint', [C.vermil, C.yellow, C.blue][i], [0.022, 0.018, 0.13, 10], [x + 0.15 + i * 0.1, 1.74, -RZ + 0.07]); k.cyl('metal', C.steel, [0.007, 0.007, 0.2, 6], [x + 0.15 + i * 0.1, 1.54, -RZ + 0.07]); }
    k.ring('paint', C.yellow, [0.11, 0.014], [x + 0.62, 1.68, -RZ + 0.08]); 
    // полка наград
    k.box('paint', C.wood, [1.8, 0.05, 0.34], [x, 2.28, -RZ + 0.17], 0.01); for (const q of [-0.75, 0.75]) k.box('paint', C.deep, [0.04, 0.2, 0.24], [x + q, 2.09, -RZ + 0.12]);
  }

  /* --- паллета с коробками, цветок, огнетушитель, часы --- */
  k.box('paint', C.wood, [1.2, 0.05, 1.0], [5.65, 0.1, 1.25]); for (const q of [-0.5, 0, 0.5]) k.box('paint', C.woodD, [0.12, 0.1, 1.0], [5.65 + q, 0, 1.25]);
  [[-0.28, 0, -0.22, 0.5], [0.28, 0, -0.2, 0.52], [-0.26, 0, 0.27, 0.46], [0.3, 0, 0.28, 0.44], [-0.1, 0.38, -0.12, 0.5]].forEach(([a, y, b, s], i) => { k.box('matte', [0xc49a6c, 0xb98d5e, 0xcfa679][i % 3], [s, 0.37, s * 0.9], [5.65 + a, 0.15 + y, 1.25 + b], 0.01, [0, (i - 2) * 0.05, 0]); k.box('matte', 0xe6d3a8, [s * 1.005, 0.372, 0.06], [5.65 + a, 0.15 + y, 1.25 + b], 0, [0, (i - 2) * 0.05, 0]); });
  k.cyl('paint', C.vermil, [0.2, 0.15, 0.32, 20], [6.1, 0, -1.2]); k.cyl('matte', 0x3f2d20, [0.18, 0.18, 0.02, 18], [6.1, 0.31, -1.2]);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.12 + (i % 3) * 0.07, h = 0.75 + (i % 4) * 0.16; k.tube('matte', 0x4c7a4c, [[6.1, 0.3, -1.2], [6.1 + Math.cos(a) * r * 0.6, 0.3 + h * 0.6, -1.2 + Math.sin(a) * r * 0.6], [6.1 + Math.cos(a) * r * 2, 0.3 + h, -1.2 + Math.sin(a) * r * 2]], 0.012, 8); const g = new THREE.SphereGeometry(0.15, 10, 6); g.scale(1, 0.12, 0.55); k.geo('matte', i % 2 ? 0x5b9158 : 0x3f7a4b, g, [6.1 + Math.cos(a) * r * 2.3, 0.3 + h, -1.2 + Math.sin(a) * r * 2.3], [0, -a, -0.5]); }
  k.cyl('paint', C.vermil, [0.085, 0.085, 0.42, 18], [2.55, 0.62, -4.06]); k.ball('paint', C.vermil, 0.085, [2.55, 1.04, -4.06], 14); k.cyl('paint', C.dark, [0.02, 0.03, 0.12, 10], [2.55, 1.1, -4.06]); k.tube('paint', C.rubber, [[2.55, 1.18, -4.04], [2.68, 1.15, -4.02], [2.68, 0.85, -4.02]], 0.014, 12);
  k.cyl('paint', C.dark, [0.33, 0.33, 0.07, 36], [0.95, 2.42, -RZ + 0.03], [Math.PI / 2, 0, 0]); k.cyl('paint', C.white, [0.29, 0.29, 0.08, 36], [0.95, 2.42, -RZ + 0.035], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; k.box('paint', C.dark, [i % 3 ? 0.012 : 0.022, 0.045, 0.01], [0.95 + Math.sin(a) * 0.245, 2.455 - 0.0225 + Math.cos(a) * 0.245, -RZ + 0.08], 0, [0, 0, -a]); }
  // пожарный щиток света
  k.box('paint', C.white, [0.2, 0.28, 0.05], [2.2, 1.5, -RZ + 0.03], 0.015); W.switch = add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.05), new THREE.MeshStandardMaterial({ color: C.vermil }))); W.switch.position.set(2.2, 1.64, -RZ + 0.08); W.switch.rotation.x = -0.4;

  const st = k.build(); add(st); st.traverse((o) => { o.matrixAutoUpdate = false; });

  /* --- пол, плакаты --- */
  const fl = add(new THREE.Mesh(new THREE.PlaneGeometry(RX * 2, RZ * 2), new THREE.MeshStandardMaterial({ map: floorTex(), roughness: 0.55, metalness: 0.05 }))); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.001; fl.receiveShadow = true;
  add(decal(5.2, 0.3, poster(1040, 60, (x, w, h) => { x.fillStyle = '#e4d3a6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6b4427'; x.lineWidth = 3; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = '#4a2f1b'; x.font = `800 34px ${FONT}`; x.textAlign = 'center'; x.fillText('МИНИ-ЦЕХ ЛАЗЕРНОЙ РЕЗКИ  ·  МАСШТАБ 1:24', w / 2, 42); }), [0, -0.41, RZ + 0.555]));
  add(decal(0.78, 1.05, poster(312, 420, (x, w, h) => { x.fillStyle = '#d2452c'; x.fillRect(0, 0, w, h); x.fillStyle = '#f5f1e6'; x.beginPath(); x.ellipse(w / 2, 150, 104, 60, 0, 0, 7); x.fill(); x.fillStyle = '#2c4a40'; x.beginPath(); x.arc(w / 2, 150, 42, 0, 7); x.fill(); x.fillStyle = '#e9b92f'; x.beginPath(); x.moveTo(0, 60); x.lineTo(w, 226); x.lineTo(w, 248); x.lineTo(0, 78); x.fill(); x.fillStyle = '#f5f1e6'; x.textAlign = 'center'; x.font = `800 58px ${FONT}`; x.fillText('НЕ СМОТРИ', w / 2, 312); x.fillText('НА ЛУЧ', w / 2, 368); x.font = `600 22px ${FONT}`; x.fillText('надень очки', w / 2, 402); }), [-0.35, 2.4, -RZ + 0.012]));
  add(decal(0.6, 0.8, poster(240, 320, (x, w, h) => { x.fillStyle = '#e9e0c4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2c4a40'; x.lineWidth = 9; x.beginPath(); x.arc(120, 120, 64, 0, 7); x.stroke(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; x.lineWidth = 18; x.beginPath(); x.moveTo(120 + Math.cos(a) * 66, 120 + Math.sin(a) * 66); x.lineTo(120 + Math.cos(a) * 84, 120 + Math.sin(a) * 84); x.stroke(); } x.fillStyle = '#d2452c'; x.beginPath(); x.arc(120, 120, 20, 0, 7); x.fill(); x.fillStyle = '#2c4a40'; x.textAlign = 'center'; x.font = `800 34px ${FONT}`; x.fillText('ТОЧНОСТЬ', 120, 256); x.font = `600 21px ${FONT}`; x.fillText('до десятой доли', 120, 288); }), [-2.05, 2.35, -RZ + 0.012]));
  add(decal(1.0, 0.24, poster(400, 96, (x, w, h) => { x.fillStyle = '#2b2f30'; x.fillRect(0, 0, w, h); x.fillStyle = '#e9b92f'; x.font = `800 60px ${FONT}`; x.textAlign = 'center'; x.fillText('ОТГРУЗКА', w / 2, 70); }), [3.6, 2.05, -RZ + 0.012]));
  add(decal(0.2, 0.2, poster(64, 64, (x) => { x.fillStyle = '#e9b92f'; x.beginPath(); x.moveTo(32, 4); x.lineTo(62, 58); x.lineTo(2, 58); x.fill(); x.fillStyle = '#222'; x.beginPath(); x.moveTo(35, 16); x.lineTo(22, 40); x.lineTo(31, 40); x.lineTo(28, 54); x.lineTo(43, 32); x.lineTo(34, 32); x.fill(); }), [-1.72, 1.6, -3.505], undefined, { alpha: true }));

  /* --- подвижные мелочи --- */
  const handle = new Kit().box('paint', C.vermil, [0.07, 0.2, 0.06], [0, -0.03, 0], 0.015).cyl('paint', C.dark, [0.05, 0.05, 0.05, 16], [0, -0.025, -0.02], [Math.PI / 2, 0, 0]).build(); handle.position.set(-1.18, 1.36, -3.46); handle.rotation.z = Math.PI / 2; W.breaker = add(handle);
  const fk = new Kit(); for (let i = 0; i < 5; i++) fk.box('paint', C.steel, [0.13, 0.33, 0.015], [Math.sin(i * 1.2566) * -0.19, Math.cos(i * 1.2566) * 0.19 - 0.165, 0], 0, [0.35, 0, i * 1.2566]); fk.cyl('paint', C.vermil, [0.06, 0.06, 0.05, 16], [0, -0.025, 0], [Math.PI / 2, 0, 0]); W.fan = add(fk.build({ cast: false })); W.fan.position.set(1.75, 0.835, -3.2);
  const gk = new Kit(); for (let i = 1; i < 4; i++) gk.ring('metal', C.steel, [0.1 * i + 0.06, 0.007], [0, 0, 0]); gk.box('metal', C.steel, [0.78, 0.014, 0.014], [0, -0.007, 0]).box('metal', C.steel, [0.014, 0.78, 0.014], [0, -0.39, 0]); add(gk.build({ cast: false })).position.set(1.75, 0.835, -3.15);
  const hand = (l, w, c) => { const g = new THREE.BoxGeometry(w, l, 0.008); g.translate(0, l / 2 - 0.02, 0); const m = add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c }))); m.position.set(0.95, 2.455, -RZ + 0.095); return m; };
  W.hands = [hand(0.16, 0.022, 0x2b2f30), hand(0.23, 0.014, 0x2b2f30), hand(0.24, 0.007, 0xd2452c)]; W.hands[1].position.z += 0.008; W.hands[2].position.z += 0.014;

  /* --- награды --- */
  W.trophies = add(new THREE.Group()); const [bx] = POS.bench;
  W.trophyPos = (i) => new THREE.Vector3(bx - 0.75 + i * 0.3, 2.42, -RZ + 0.17);
  W.addTrophy = (id, mat, i) => { if (!PARTS[id]) return; const m = new THREE.Mesh(partGeometry(getPart(id), 0.02), sheetMaterial(mat)); m.scale.setScalar(0.6); m.position.copy(W.trophyPos(i)); m.rotation.x = -0.15; m.castShadow = true; m.userData.slot = i; W.trophies.add(m); };

  /* --- зоны касания --- */
  hit('breaker', [1.2, 2.1, 0.6], [-1.45, 1.05, -3.8], W.hits); hit('gas', [1.4, 1.75, 0.5], [-3.02, 0.87, -3.9], W.hits); hit('stack', [3, 0.9, 1.6], [sx, 0.45, sz], W.hits); hit('scrap', [3.1, 0.6, 1.5], [POS.scrap[0], 0.3, POS.scrap[2]], W.hits);
  hit('radio', [0.5, 0.4, 0.3], [bx + 0.62, 1.05, -3.68], W.hits); hit('mug', [0.24, 0.24, 0.24], [bx + 0.21, 1.0, -3.33], W.hits); hit('scope', [0.3, 0.5, 0.4], [bx - 0.12, 1.12, -3.5], W.hits); hit('light', [0.4, 0.5, 0.2], [2.2, 1.64, -4.1], W.hits);
  hit('chiller', [1.1, 1.5, 0.9], [1.75, 0.8, -3.65], W.hits); hit('ext', [0.3, 0.8, 0.3], [2.55, 0.95, -4.02], W.hits); hit('gate', [1.5, 1.7, 0.3], [3.6, 1.2, -4.15], W.hits); hit('plant', [0.7, 1.5, 0.7], [6.1, 0.75, -1.2], W.hits); hit('poster', [0.8, 1.1, 0.1], [-0.35, 2.4, -4.15], W.hits); hit('shelf', [1.8, 0.45, 0.4], [bx, 2.45, -4.0], W.hits); hit('clock', [0.7, 0.7, 0.1], [0.95, 2.45, -4.1], W.hits);
  return W;
}
