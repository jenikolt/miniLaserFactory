// Набор для сборки миниатюр: геометрия красится по вершинам и склеивается,
// поэтому сотни деталей рисуются за несколько draw call.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const C = {
  ivory: 0xece5d3, vermil: 0xd2452c, green: 0x5f8270, deep: 0x2c4a40, dark: 0x2b2f30, steel: 0xa9b0b3, zinc: 0x7f888b,
  yellow: 0xe9b92f, blue: 0x3d6a8f, wood: 0xb98552, woodD: 0x8a5d38, white: 0xf5f1e6, wall: 0xe8e2d0, rubber: 0x1d2021, copper: 0xc27a4a,
};
export const mats = {
  paint: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.58, metalness: 0.02 }),
  metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.85 }),
  matte: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
};
const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();

export class Kit {
  constructor() { this.b = {}; }
  geo(mat, color, g, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0]) {
    let q = g.index ? g.toNonIndexed() : g;
    for (const n of Object.keys(q.attributes)) if (n !== 'position' && n !== 'normal') q.deleteAttribute(n);
    _q.setFromEuler(_e.set(rx, ry, rz)); q.applyMatrix4(_m.makeRotationFromQuaternion(_q).setPosition(x, y, z));
    const n = q.attributes.position.count, a = new Float32Array(n * 3); _c.set(color);
    for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
    q.setAttribute('color', new THREE.BufferAttribute(a, 3));
    (this.b[mat] ??= []).push(q); return this;
  }
  /** y — нижняя грань (до поворота), поворот вокруг центра. r — скругление. */
  box(mat, color, [w, h, d], [x, y, z], r = 0, rot) {
    const g = r > 0 ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d);
    return this.geo(mat, color, g, [x, y + h / 2, z], rot);
  }
  cyl(mat, color, [rt, rb, h, seg = 20], [x, y, z], rot) { return this.geo(mat, color, new THREE.CylinderGeometry(rt, rb, h, seg), [x, y + h / 2, z], rot); }
  ball(mat, color, r, p, seg = 18) { return this.geo(mat, color, new THREE.SphereGeometry(r, seg, seg * 0.6 | 0), p); }
  ring(mat, color, [R, r, a = Math.PI * 2, seg = 24], p, rot) { return this.geo(mat, color, new THREE.TorusGeometry(R, r, 8, seg, a), p, rot); }
  tube(mat, color, pts, r, seg = 24) { return this.geo(mat, color, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.2), seg, r, 8)); }
  build({ cast = true, receive = true } = {}) {
    const g = new THREE.Group();
    for (const k in this.b) {
      const m = new THREE.Mesh(mergeGeometries(this.b[k]), mats[k]);
      m.castShadow = cast && k !== 'glow'; m.receiveShadow = receive && k !== 'glow'; g.add(m);
    }
    this.b = {}; return g;
  }
}

export function canvasTex(w, h, draw, { srgb = true, repeat } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
export function decal(w, h, tex, [x, y, z], [rx, ry, rz] = [0, 0, 0], opt = {}) {
  const M = opt.basic ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new M({ map: tex, transparent: !!opt.alpha, polygonOffset: true, polygonOffsetFactor: -2, ...(opt.basic ? {} : { roughness: 0.7 }) }));
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.receiveShadow = !opt.basic; return m;
}
/** Невидимая зона касания. */
export function hit(id, [w, h, d], [x, y, z], parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hitMat); m.position.set(x, y, z); m.userData.hit = id; m.visible = false; parent.add(m); return m;
}
const hitMat = new THREE.MeshBasicMaterial(); // не рисуется, нужен только для raycast
export const FONT = '"Sofia Sans Condensed", "Arial Narrow", sans-serif';
