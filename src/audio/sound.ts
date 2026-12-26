// Звук цеха целиком: реализация ctx.audio, события игры, фон и редкие далёкие звуки.
import type { AudioApi, Ctx, LoopName, SoundName } from '../core/types';
import { AT, GATE, HALL, type V3 } from '../core/layout';
import { Bank, SHOTS } from './bank';
import { Engine, at3, type Bus } from './engine';
import { Loops } from './loops';
import { Radio } from './radio';
import { db } from './dsp';
/** Интерфейс звучит без зала. */
const UI_SOUNDS = new Set<string>([
  'click',
  'tick',
  'open',
  'back',
  'good',
  'bad',
  'win',
  'stamp',
  'cash',
  'card',
  'paper',
  'key',
  'pencil',
  'whoosh',
]);
/** Разброс скорости: музыкальные и сигнальные звуки почти не плывут. */
const STEADY = new Set<string>(['good', 'bad', 'win', 'beep', 'alarm', 'phone', 'cash', 'open', 'back']);
/** Не чаще, с: одинаковые звуки в один миг сливаются в один. */
const GAP: Record<string, number> = {
  alarm: 1.2,
  phone: 1.5,
  truck: 2,
  gate: 1,
  crash: 0.4,
  scrap: 0.3,
  win: 0.8,
  tick: 0.025,
  slug: 0.04,
};
interface Echo {
  name: SoundName;
  gain: number;
  /** Сколько ещё ждать. */
  t: number;
  /** Если игра сама сыграла один из них — молчим. */
  veto: string[];
}
const SMALL_UI = ['click', 'tick', 'open', 'back', 'card', 'paper', 'good', 'bad', 'win', 'key', 'stamp', 'pencil', 'cash'];
/** Откуда слышны далёкие звуки. */
const FAR: V3[] = [
  [HALL.x0 - 2, 1.5, -3],
  [GATE.x, 1, GATE.z - 6],
  [HALL.x0 - 1, 2, 5],
  [3, 3, HALL.z0 - 3],
];
const BIRDS: V3[] = [
  [HALL.x0 - 0.5, 2.6, -2],
  [HALL.x0 - 0.5, 2.6, 3],
  [-4, 2.8, HALL.z0 - 0.5],
  [GATE.x + 1, 2.2, GATE.z - 3],
];
const span = (a: number, b: number) => a + Math.random() * (b - a);
export class Sound implements AudioApi {
  readonly bank = new Bank();
  readonly loops = new Loops();
  private tuner = new Radio(this.bank);
  private engine: Engine | null = null;
  private live: AudioContext | null = null;
  private muted = false;
  private vol = { all: 1, radio: 0.5 };
  private time = 0;
  /** Сколько ещё дать громкости угаснуть, прежде чем остановить контекст. */
  private fade = 0;
  private asked = -9;
  private at = new Map<string, number>();
  private echoes: Echo[] = [];
  private next = { far: 6, bird: 3, cricket: 1.5, jet: 9 };
  constructor(private ctx: Ctx) {
    const { events } = ctx;
    events.on('pose', e => {
      if (e.from !== e.to) this.echo('whoosh', 0.42, ['whoosh']);
    });
    events.on('step', () => this.echo('paper', 0.6, ['paper', 'card', 'good', 'win', 'stamp', 'open']));
    events.on('ui', e => {
      if (e.kind === 'click') this.echo('click', 1, SMALL_UI, 0.03);
      else this.echo(e.kind === 'open' ? 'open' : 'back', 1, SMALL_UI, 0.03);
    });
    events.on('shop', e => {
      if (e.what === 'part') this.echo('clank', 0.3, ['partDrop', 'slug', 'clank', 'knock', 'good']);
      else if (e.what === 'done') this.echo('win', 1, ['win', 'good', 'cash'], 0.12);
      else if (e.what === 'incident') this.echo('alarm', 0.8, ['alarm', 'bad', 'crash'], 0.1);
      // светильники зажигаются один за другим
      else for (let i = 0; i < 4; i++) this.echo('relay', 0.55 - i * 0.08, [], 0.18 + i * 0.16 + span(0, 0.06));
    });
  }
  // ——— ctx.audio
  unlock() {
    if (!this.engine) {
      const A = window.AudioContext ?? (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!A) return;
      // «ambient»: не прерывает музыку игрока и слушается бокового выключателя телефона
      const session = (navigator as { audioSession?: { type: string } }).audioSession;
      if (session)
        try {
          session.type = 'ambient';
        } catch {
          /* старый Safari */
        }
      this.live = new A({ latencyHint: 'interactive' });
      this.attach(this.live);
      document.addEventListener('visibilitychange', () => this.sync());
      // после звонка или сна контекст оживает только по касанию
      for (const n of ['pointerup', 'keydown'] as const) addEventListener(n, () => this.sync(), { passive: true });
    }
    this.sync();
  }
  /** Подключить контекст; для проверки — офлайновый. */
  attach(ac: BaseAudioContext) {
    const { mobile } = this.ctx.quality;
    this.engine = new Engine(ac, this.ctx.camera, mobile ? 18 : 24, mobile);
    this.engine.volume('all', this.vol.all);
    this.engine.volume('radio', this.vol.radio);
    this.engine.open(!this.muted);
  }
  /** Контекст работает, только когда вкладка видна и звук включён. */
  private sync() {
    const ac = this.live;
    if (!ac) return;
    const want = !document.hidden && (!this.muted || this.fade > 0);
    if (want && ac.state !== 'running') {
      this.asked = performance.now();
      ac.resume().catch(() => {});
    } else if (!want && ac.state === 'running') ac.suspend().catch(() => {});
  }
  /** Слышно ли сейчас: иначе звуки не копим. */
  private get awake() {
    if (!this.engine || this.muted) return false;
    const ac = this.live;
    return !ac || ac.state === 'running' || (!document.hidden && performance.now() - this.asked < 500);
  }
  mute(on: boolean) {
    if (on === this.muted) return;
    this.muted = on;
    this.fade = on ? 0.15 : 0;
    this.sync();
    this.engine?.open(!on);
  }
  volume(kind: 'all' | 'radio', v: number) {
    this.vol[kind] = v;
    this.engine?.volume(kind, v);
  }
  play(n: SoundName, o: { pos?: { x: number; y: number; z: number }; gain?: number; rate?: number } = {}) {
    this.shot(n, o.gain ?? 1, o.rate ?? 1, o.pos ?? null);
  }
  loop(n: LoopName, k: number, tone?: number) {
    this.loops.set(n, k, tone);
  }
  radio(on: boolean) {
    this.tuner.set(on, !on || this.awake ? this.engine : null);
  }
  get radioOn() {
    return this.tuner.on;
  }
  // ——— внутреннее
  private shot(name: string, gain: number, rate: number, pos: { x: number; y: number; z: number } | null, bus?: Bus) {
    if (!SHOTS[name]) return;
    const since = this.time - (this.at.get(name) ?? -9);
    if (since < (GAP[name] ?? 0.03)) return;
    this.at.set(name, this.time);
    if (!this.awake || !(gain > 0)) return;
    const e = this.engine!,
      b = this.bank.shot(e.ac, name),
      wide = STEADY.has(name) ? 0.004 : 0.045;
    if (!b) return;
    // в музее звук экспоната — рядом с нами, а не за стеной
    const to =
      bus ?? (UI_SOUNDS.has(name) && !pos ? 'ui' : pos ? (pos.y < -20 ? 'near' : 'shop') : this.ctx.env.studio > 0.5 ? 'near' : 'shop');
    e.shot(b, { bus: to, pos, gain: gain * db(span(-1.4, 0.6)), rate: Math.min(4, Math.max(0.25, rate * span(1 - wide, 1 + wide))) });
  }
  /** Звук на событие с задержкой: уступает, если игра озвучила его сама. */
  private echo(name: SoundName, gain: number, veto: string[], t = 0.07) {
    if (this.awake && this.echoes.length < 12) this.echoes.push({ name, gain, t, veto });
  }
  /** Редкие звуки вокруг: птицы днём, сверчок ночью, далёкие удары, продувка фильтра. */
  private around(dt: number) {
    const { env } = this.ctx,
      n = this.next,
      busy = this.loops.k('laser') > 0.2;
    if (env.studio > 0.5) return;
    if ((n.bird -= dt) <= 0) {
      n.bird = span(4, 13);
      if (Math.random() < 1 - env.night * 1.4) this.shot('bird', span(0.4, 1), span(0.94, 1.08), at3(BIRDS[(Math.random() * 4) | 0]));
    }
    if ((n.cricket -= dt) <= 0) {
      n.cricket = Math.random() < 0.2 ? span(4, 8) : span(1.45, 2.1);
      if (env.night > 0.6) this.shot('cricket', env.night * span(0.75, 1), 1, at3([AT.offcuts[0], 0.2, AT.offcuts[2]]));
    }
    if ((n.far -= dt) <= 0) {
      n.far = span(7, 20) * (1 + env.night);
      if (env.power > 0.4 && !busy) {
        const what = ['clank', 'knock', 'partDrop', 'gasPuff', 'tableStop'][(Math.random() * 5) | 0];
        this.shot(what, span(0.05, 0.12), span(0.62, 0.85), at3(FAR[(Math.random() * 4) | 0]), 'far');
      }
    }
    if ((n.jet -= dt) <= 0) {
      n.jet = span(8, 15);
      if (this.loops.k('filter') > 0.3 && env.power > 0.5) this.shot('pulseJet', 0.6, 1, at3([AT.filter[0], 1.6, AT.filter[2]]));
    }
  }
  update(dt: number) {
    this.time += dt;
    const e = this.engine;
    // печём звуки, пока игрок читает заставку; в съёмке без звука не тратим процессор
    if (this.bank.left && (e || !this.ctx.qa)) this.bank.work(e ? 1.5 : 3);
    if (!e) return;
    if (this.fade > 0 && (this.fade -= dt) <= 0) this.sync();
    if (!this.awake) {
      this.echoes.length = 0;
      return;
    }
    for (let i = this.echoes.length - 1; i >= 0; i--) {
      const q = this.echoes[i];
      if ((q.t -= dt) > 0) continue;
      this.echoes.splice(i, 1);
      if (!q.veto.some(v => this.time - (this.at.get(v) ?? -9) < 0.3)) this.shot(q.name, q.gain, 1, null);
    }
    e.studio(this.ctx.env.studio);
    this.loops.update(e, this.bank, this.ctx, dt);
    this.tuner.update(e, this.ctx.camera, dt, Math.min(1, this.loops.k('laser') + this.loops.k('grinder')));
    this.around(dt);
  }
}
