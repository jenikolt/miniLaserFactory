// Тракт: шины, отзвук цеха, предел громкости, голоса с лимитом, место звука относительно камеры.
import type * as THREE from 'three';
import type { V3 } from '../core/layout';
import { rng } from '../core/anim';
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export interface Heard {
  gain: number;
  pan: number;
  lp: number;
}
/** Как слышно точку: чем крупнее план, тем громче; за краем кадра — тише и глуше. Без выделения памяти. */
export function hear(cam: THREE.PerspectiveCamera, x: number, y: number, z: number, o: Heard) {
  const e = cam.matrixWorldInverse.elements,
    p = cam.projectionMatrix.elements,
    cx = e[0] * x + e[4] * y + e[8] * z + e[12],
    cy = e[1] * x + e[5] * y + e[9] * z + e[13],
    cz = e[2] * x + e[6] * y + e[10] * z + e[14],
    depth = Math.max(0.5, Math.abs(cz)),
    // высота кадра в метрах на этой глубине: не зависит от угла объектива
    view = (2 * depth) / (p[5] || 1),
    nx = (cx * p[0]) / depth,
    ny = (cy * p[5]) / depth,
    off = cz > 0 ? 3 : Math.max(0, Math.hypot(nx, ny) - 1);
  o.gain = clamp((3.2 / view) ** 0.45, 0.36, 1.2) / (1 + 0.55 * off);
  o.pan = clamp(nx * 0.55, -0.8, 0.8);
  o.lp = clamp((17000 * Math.min(1, (6 / view) ** 0.45)) / (1 + 0.5 * off), 1400, 17000);
  return o;
}
/** Плавно вести параметр; повтор того же значения ничего не стоит. */
export class Glide {
  private v = NaN;
  constructor(private p: AudioParam) {}
  to(v: number, now: number, tau: number) {
    if (Math.abs(v - this.v) <= Math.abs(this.v) * 0.008 + 1e-5) return;
    if (Number.isNaN(this.v)) this.p.setValueAtTime(v, now);
    else this.p.setTargetAtTime(v, now, tau);
    this.v = v;
  }
}
/** Точка в пространстве: фильтр → громкость → панорама. */
export class Spot {
  readonly in: BiquadFilterNode;
  readonly gain: Glide;
  readonly lp: Glide;
  readonly pan: Glide;
  private nodes: AudioNode[];
  constructor(ac: BaseAudioContext, out: AudioNode) {
    const f = ac.createBiquadFilter(),
      g = ac.createGain(),
      p = ac.createStereoPanner();
    f.type = 'lowpass';
    f.Q.value = 0.4;
    f.connect(g).connect(p).connect(out);
    this.in = f;
    this.gain = new Glide(g.gain);
    this.lp = new Glide(f.frequency);
    this.pan = new Glide(p.pan);
    this.gain.to(0, ac.currentTime, 0);
    this.nodes = [f, g, p];
  }
  free() {
    for (const n of this.nodes) n.disconnect();
  }
}
/** Импульс цеха: ранние отражения от стен и ворот, затем темнеющий хвост. */
function hallImpulse(ac: BaseAudioContext, sec: number) {
  const sr = ac.sampleRate,
    n = Math.round(sec * sr),
    b = ac.createBuffer(2, n, sr);
  for (const c of [0, 1]) {
    const d = b.getChannelData(c),
      r = rng(41 + c * 7);
    let lp = 0,
      e = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n,
        t = i / sr;
      lp += (r() * 2 - 1 - lp) * (0.62 * (1 - k) ** 1.4 + 0.05);
      d[i] = t < 0.012 ? 0 : lp * Math.exp(-6.2 * k) * Math.min(1, (t - 0.012) / 0.03) * (1 - k);
    }
    for (let q = 0; q < 9; q++) {
      const i = Math.round((0.011 + 0.07 * r() ** 1.3) * sr),
        g = (0.9 - q * 0.06) * (r() < 0.5 ? -1 : 1);
      for (let j = 0; j < 24; j++) d[i + j] += g * Math.exp(-j / 6) * 0.6;
    }
    for (let i = 0; i < n; i++) e += d[i] * d[i];
    const g = 1 / Math.sqrt(e);
    for (let i = 0; i < n; i++) d[i] *= g;
  }
  return b;
}
export type Bus = 'ui' | 'near' | 'shop' | 'far';
export interface Voice {
  src: AudioBufferSourceNode;
  g: GainNode;
  nodes: AudioNode[];
  power: number;
  end: number;
}
export class Engine {
  readonly ac: BaseAudioContext;
  readonly bus: Record<Bus, GainNode>;
  /** Радио со своей громкостью. */
  readonly radio: GainNode;
  /** Сколько источников держат петли и радио (для лимита). */
  held = 0;
  private voices = new Set<Voice>();
  private master: GainNode;
  private vol: GainNode;
  private volRadio: GainNode;
  private muffle: Glide;
  private shopLevel: Glide;
  private where: Heard = { gain: 1, pan: 0, lp: 17000 };
  constructor(
    ac: BaseAudioContext,
    private cam: THREE.PerspectiveCamera,
    private max: number,
    mobile: boolean,
  ) {
    this.ac = ac;
    const G = (v = 1) => {
        const g = ac.createGain();
        g.gain.value = v;
        return g;
      },
      sum = G(),
      comp = ac.createDynamicsCompressor(),
      lim = ac.createDynamicsCompressor(),
      soft = ac.createWaveShaper(),
      set = (c: DynamicsCompressorNode, t: number, k: number, r: number, a: number, rel: number) => {
        c.threshold.value = t;
        c.knee.value = k;
        c.ratio.value = r;
        c.attack.value = a;
        c.release.value = rel;
      };
    set(comp, -17, 14, 2.6, 0.006, 0.22);
    set(lim, -5, 3, 16, 0.001, 0.08);
    // последняя страховка: выше 0.8 — плавное скругление, выше 0.98 не бывает
    const curve = new Float32Array(1025);
    for (let i = 0; i < 1025; i++) {
      const x = (i / 512 - 1) * 1,
        m = Math.abs(x);
      curve[i] = Math.sign(x) * (m < 0.7 ? m : 0.7 + 0.28 * Math.tanh((m - 0.7) / 0.28));
    }
    soft.curve = curve;
    this.master = G(0);
    this.vol = G();
    sum.connect(comp).connect(lim).connect(soft).connect(this.vol).connect(this.master).connect(ac.destination);
    const rev = ac.createConvolver(),
      wet = G(1);
    rev.normalize = false;
    rev.buffer = hallImpulse(ac, mobile ? 0.8 : 1.25);
    // цех уходит за стену, когда мы в музейном зале
    const wall = ac.createBiquadFilter(),
      shopOut = G();
    wall.type = 'lowpass';
    wall.Q.value = 0.3;
    this.muffle = new Glide(wall.frequency);
    this.shopLevel = new Glide(shopOut.gain);
    this.muffle.to(18000, ac.currentTime, 0);
    this.shopLevel.to(1, ac.currentTime, 0);
    rev.connect(wet).connect(wall);
    wall.connect(shopOut).connect(sum);
    const shop = G(),
      far = G(),
      near = G(),
      ui = G(),
      sendShop = G(0.34),
      sendFar = G(1),
      dryFar = G(0.35);
    shop.connect(wall);
    shop.connect(sendShop).connect(rev);
    far.connect(dryFar).connect(wall);
    far.connect(sendFar).connect(rev);
    near.connect(sum);
    ui.connect(sum);
    this.bus = { shop, far, near, ui };
    this.radio = G();
    this.volRadio = G();
    this.radio.connect(this.volRadio).connect(wall);
  }
  volume(kind: 'all' | 'radio', v: number) {
    // у радио середина ползунка — «в уровень с фоном цеха»
    const g = clamp(v, 0, 1) ** 1.6;
    if (kind === 'all') this.vol.gain.setTargetAtTime(g, this.ac.currentTime, 0.03);
    else this.volRadio.gain.setTargetAtTime(g * 3.03, this.ac.currentTime, 0.03);
  }
  /** Общий кран: выключение за сотую секунды, без щелчка. */
  open(on: boolean) {
    const g = this.master.gain,
      now = this.ac.currentTime;
    g.setTargetAtTime(on ? 1 : 0, now, on ? 0.06 : 0.012);
  }
  studio(k: number) {
    const now = this.ac.currentTime;
    this.muffle.to(18000 * (420 / 18000) ** k, now, 0.15);
    this.shopLevel.to(1 - 0.72 * k, now, 0.15);
  }
  get count() {
    return this.voices.size;
  }
  /** Звук один раз. gain уже с разбросом; pos нет — по центру. */
  shot(b: AudioBuffer, o: { bus: Bus; gain: number; rate: number; pos?: { x: number; y: number; z: number } | null; at?: number }) {
    const { ac } = this,
      at = Math.max(ac.currentTime, o.at ?? 0),
      w = this.where;
    let level = o.gain;
    if (o.pos) {
      hear(this.cam, o.pos.x, o.pos.y, o.pos.z, w);
      level *= w.gain;
    }
    if (level < 0.004) return null;
    if (this.voices.size + this.held >= this.max) this.steal();
    const src = ac.createBufferSource(),
      g = ac.createGain(),
      nodes: AudioNode[] = [src, g];
    src.buffer = b;
    src.playbackRate.value = o.rate;
    g.gain.value = level;
    let tail: AudioNode = src;
    if (o.pos) {
      const f = ac.createBiquadFilter(),
        p = ac.createStereoPanner();
      f.type = 'lowpass';
      f.Q.value = 0.4;
      f.frequency.value = w.lp;
      p.pan.value = w.pan;
      src.connect(f).connect(p);
      tail = p;
      nodes.push(f, p);
    }
    tail.connect(g).connect(this.bus[o.bus]);
    const v: Voice = { src, g, nodes, power: level, end: at + b.duration / o.rate };
    this.voices.add(v);
    src.onended = () => {
      this.voices.delete(v);
      for (const n of nodes) n.disconnect();
    };
    src.start(at);
    return v;
  }
  /** Место новому: уходит тот, кому осталось меньше всего звучать и кто тише. */
  private steal() {
    const now = this.ac.currentTime;
    let worst: Voice | null = null,
      min = Infinity;
    for (const v of this.voices) {
      const s = v.power * Math.max(0.02, v.end - now);
      if (s < min) {
        min = s;
        worst = v;
      }
    }
    if (worst) this.hush(worst);
  }
  /** Оборвать голос без щелчка. */
  hush(v: Voice) {
    if (!this.voices.delete(v)) return;
    const now = this.ac.currentTime;
    v.g.gain.setTargetAtTime(0, now, 0.006);
    v.src.stop(now + 0.04);
  }
}
export const at3 = (a: V3) => ({ x: a[0], y: a[1], z: a[2] });
