import * as THREE from 'three';
import type { AreaId, Quality } from './types';
import { chooseLevel } from './quality';
export const FOV = 26;
export function pickQuality(): Quality {
  const mobile = matchMedia('(pointer: coarse)').matches || /iPhone|iPad|Android/.test(navigator.userAgent),
    level = chooseLevel(new URLSearchParams(location.search).get('quality'), saved(), mobile);
  return { mobile, level, shadow: [1024, 2048, 4096][level] };
}
function saved() {
  try {
    return localStorage.getItem('mlf:quality');
  } catch {
    return null;
  }
}
/** Рендерер, камера, корни областей, подстройка разрешения. Свет и постобработка — у художника (src/art). */
export class Stage {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 200);
  groups = new Map<AreaId, THREE.Group>();
  onResize: ((w: number, h: number, pr: number) => void) | null = null;
  scale = 1;
  /** Свободная от интерфейса часть экрана, пиксели: туда смещается середина кадра. */
  free = { x: 0, y: 0, w: 1, h: 1 };
  private slow = 0;
  private fast = 0;
  constructor(
    canvas: HTMLCanvasElement,
    public quality: Quality,
    qa: boolean,
  ) {
    const r = (this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false, // сглаживание — в цели постобработки
      powerPreference: 'high-performance',
      preserveDrawingBuffer: qa,
    }));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.debug.checkShaderErrors = qa;
    r.info.autoReset = false;
    this.scene.background = new THREE.Color(0xc4d0c6);
    this.scene.add(this.camera);
    this.free = { x: 0, y: 0, w: innerWidth, h: innerHeight };
    this.resize();
    addEventListener('resize', () => this.resize());
  }
  group(a: AreaId) {
    let g = this.groups.get(a);
    if (!g) {
      g = new THREE.Group();
      g.name = 'area:' + a;
      this.groups.set(a, g);
      this.scene.add(g);
    }
    return g;
  }
  resize() {
    const w = Math.max(1, innerWidth),
      h = Math.max(1, innerHeight),
      pr = Math.min(devicePixelRatio || 1, [1, 1.5, 2][this.quality.level]) * this.scale;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.frame();
    this.onResize?.(w, h, pr);
  }
  /** Середина кадра — в середине свободной части. */
  frame() {
    const w = Math.max(1, innerWidth),
      h = Math.max(1, innerHeight),
      f = this.free,
      c = this.camera;
    c.aspect = w / h;
    c.setViewOffset(w, h, w / 2 - (f.x + f.w / 2), h / 2 - (f.y + f.h / 2), w, h);
    c.updateProjectionMatrix();
  }
  /** Подстройка разрешения под видеокарту; ms — среднее время кадра при цели 60 к/с. */
  adapt(ms: number, dt: number) {
    if (ms > 26) {
      this.slow += dt;
      this.fast = 0;
    } else if (ms < 18) {
      this.fast += dt;
      this.slow = 0;
    } else this.slow = this.fast = 0;
    if (this.slow > 2 && this.scale > 0.55) {
      this.scale = Math.max(0.55, this.scale - 0.12);
      this.slow = 0;
      this.resize();
    } else if (this.fast > 15 && this.scale < 1) {
      this.scale = Math.min(1, this.scale + 0.08);
      this.fast = 0;
      this.resize();
    }
  }
}
