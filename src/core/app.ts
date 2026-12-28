import * as THREE from 'three';
import type { AreaId, Ctx, Entities, Env, Events, Part, Process } from './types';
import { AT, HALL_AREAS, MACHINE } from './layout';
import { Emitter } from './events';
import { Stage, pickQuality } from './stage';
import { Rig } from './rig';
import { Hotspots } from './hotspots';
import { Taps } from './taps';
import { Assets } from './assets';
import { bake } from './bake';
import { tidy } from './tidy';
import { bindInput } from './input';
import { active, tick } from './anim';
import { createUI } from '../ui';
import { createArt } from '../art';
import { createPost } from '../art/post';
import { createWorld } from '../world';
import { createShop } from '../decor/shop';
import { createRooms } from '../decor/rooms';
import { createEntities } from '../entities';
import { createProcess } from '../process';
import { createAudio } from '../audio';
import { createGame } from '../game';
import { bestNozzle, evaluate, ideal } from '../game/sim';
declare const __TEXTURES__: string[];
const KEY = 'mlf:';
function storage() {
  return {
    get<T>(k: string, d: T): T {
      try {
        const v = localStorage.getItem(KEY + k);
        return v === null ? d : JSON.parse(v);
      } catch {
        return d;
      }
    },
    set(k: string, v: unknown) {
      try {
        localStorage.setItem(KEY + k, JSON.stringify(v));
      } catch {
        /* приватный режим */
      }
    },
    /** Стирает ход игры, настройки остаются. */
    clear() {
      try {
        Object.keys(localStorage)
          .filter(k => k.startsWith(KEY + 'game'))
          .forEach(k => localStorage.removeItem(k));
      } catch {
        /* */
      }
    },
  };
}
/** Заглушки: модуль, который не собрался или отключён при съёмке, не роняет игру. */
function stubs() {
  const nop = async () => {},
    v = (a: readonly number[]) => new THREE.Vector3(...a);
  let left = 0;
  const entities: Entities = {
    operator: { go: nop, place() {}, act() {}, at: () => v([2, 1.6, 2]) },
    machine: { tower() {}, hood: nop, table: nop, head() {}, headTo: nop, tip: () => v(MACHINE.bed), screen() {}, estop() {} },
    utility: { breaker: nop, chiller() {}, filter() {}, source() {}, gas() {} },
    sheet: {
      cassette: nop,
      stock() {},
      pickCassette: () => null,
      fetch: nop,
      put() {},
      prepare: o => void (left = o.items.length),
      advance: () => [],
      tip() {},
      pick: () => null,
      take: async () => void left--,
      left: () => left,
      scrap: nop,
      clear() {},
    },
    finish: { deburr: nop, show() {}, caliper() {}, pack: nop, ship: nop, trophies() {}, reset() {} },
  };
  const process: Process = { cutting() {}, exhibits: { source() {}, head() {}, cut() {}, motion() {} } };
  const audio = { unlock() {}, mute() {}, volume() {}, play() {}, loop() {}, radio() {}, radioOn: false };
  return { entities, process, audio };
}
export async function boot(canvas: HTMLCanvasElement) {
  const params = new URLSearchParams(location.search),
    qa = params.has('qa'),
    quality = pickQuality();
  document.body.classList.toggle('qa', qa);
  const env: Env = { night: 0, nightTo: 0, power: 0, powerTo: 0, studio: 0, arc: { pos: v3(AT.console), k: 0 } };
  const stage = new Stage(canvas, quality, qa),
    assets = new Assets();
  let shadows = 3;
  const ctx = {
    scene: stage.scene,
    camera: stage.camera,
    renderer: stage.renderer,
    group: (a: AreaId) => stage.group(a),
    env,
    quality,
    assets,
    events: new Emitter<Events>(),
    gesture: null,
    shadowsDirty: (where = 'shop') => {
      if (env.studio > 0 === (where === 'exhibit')) shadows = Math.max(shadows, 1);
    },
    save: storage(),
    qa,
    ...stubs(),
  } as unknown as Ctx;
  for (const a of [...HALL_AREAS, 'exhibit'] as AreaId[]) stage.group(a);
  const ui = createUI(ctx, stage);
  ctx.ui = ui;
  const rig = new Rig(ctx, stage);
  ctx.rig = rig;
  const spots = new Hotspots(ctx, stage, document.getElementById('spots')!),
    taps = new Taps(ctx);
  ctx.hotspots = spots;
  ctx.taps = taps;
  await Promise.all([
    assets.load(__TEXTURES__, k => ui.loading(k * 0.7)),
    // шрифт нужен надписям на текстурах; без него ждём не дольше 2 с
    Promise.race([
      Promise.all(['800 40px', '700 40px', '600 40px'].map(f => document.fonts.load(`${f} "Sofia Sans Condensed"`, 'Цех 7'))),
      new Promise(r => setTimeout(r, 2000)),
    ]).catch(() => {}),
  ]);
  const parts: { name: string; part: Part; ms: number }[] = [];
  for (const [name, make] of [
    ['art', createArt],
    ['world', createWorld],
    ['shop', createShop],
    ['rooms', createRooms],
    ['entities', createEntities],
    ['process', createProcess],
    ['audio', createAudio],
    ['game', createGame],
  ] as [string, (c: Ctx) => Part][]) {
    const t0 = performance.now();
    try {
      const part = make(ctx);
      parts.push({ name, part, ms: Math.round(performance.now() - t0) });
    } catch (e) {
      console.error('Модуль', name, 'не собрался:', e);
    }
    if (name === 'art') assets.bind(ctx.mats);
    ui.loading(0.7 + 0.035 * parts.length);
    await new Promise(r => setTimeout(r));
  }
  // все области цеха видны вместе: склеиваем их одним разом, музей отдельно
  bake(
    stage.group('hall'),
    0,
    undefined,
    HALL_AREAS.map(a => stage.group(a)),
  );
  bake(stage.group('exhibit'));
  tidy(stage.scene);
  const post = createPost(ctx);
  stage.onResize = (w, h, pr) => post.resize(w, h, pr);
  stage.resize();
  const failed = new Set<string>(),
    guard = (name: string, f: () => void) => {
      try {
        f();
      } catch (e) {
        if (!failed.has(name)) {
          failed.add(name);
          console.error('Модуль', name, 'update:', e);
        }
      }
    };
  let time = 0,
    studio = env.studio;
  const input = bindInput(ctx, rig, taps, ui);
  const slide = (a: number, b: number, s: number) => a + Math.sign(b - a) * Math.min(Math.abs(b - a), s);
  function step(dt: number) {
    time += dt;
    env.night = slide(env.night, env.nightTo, dt * 0.8);
    env.power = slide(env.power, env.powerTo, dt * 0.9);
    input.update(dt);
    tick(dt);
    // анимации есть только в цехе: из музея его тени не видны
    if (active()) ctx.shadowsDirty();
    rig.update(dt);
    // сменился зал: старая тень от чужой обстановки
    if (studio !== env.studio) {
      studio = env.studio;
      shadows = Math.max(shadows, 2);
    }
    for (const { name, part } of parts) if (part.update) guard(name, () => part.update!(dt, time));
    spots.update();
    ui.update(dt);
  }
  // мировые матрицы считаем один раз за кадр и только для видимых областей
  ctx.scene.updateMatrixWorld();
  ctx.scene.matrixWorldAutoUpdate = false;
  let skip = 0;
  const draw = (dt: number) => {
    for (const o of ctx.scene.children) if (o.visible) o.updateMatrixWorld();
    // на телефоне тень обновляется в каждом третьем кадре: это треть всех вызовов отрисовки
    if (shadows > 0 && (qa || quality.level > 1 || ++skip % 3 === 0)) {
      stage.renderer.shadowMap.needsUpdate = true;
      shadows--;
    }
    stage.renderer.info.reset();
    post.render(dt);
  };
  // цикл: 60 к/с в движении, 24 в покое, 12 после минуты без ввода, пауза в фоне
  let raf = 0,
    prev = 0,
    avg = 16,
    frames = 0,
    first = true;
  const perf = { cpu: 0 };
  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    const gap = now - prev,
      busy = input.active() || rig.turning || active() || env.arc.k > 0 || document.body.classList.contains('busy'),
      want = ui.modal ? 60 : busy ? 15 : input.idle() > 60 ? 82 : 41;
    if (gap < want - 1.5) return;
    prev = now;
    const a = performance.now(),
      dt = Math.min(0.1, gap / 1000);
    step(dt);
    draw(dt);
    frames++;
    perf.cpu += performance.now() - a;
    if (!first && want === 15) {
      avg += (Math.min(gap, 100) - avg) * 0.05;
      stage.adapt(avg, gap / 1000);
    }
    first = false;
  }
  const run = () => {
    cancelAnimationFrame(raf);
    first = true;
    prev = performance.now();
    if (!document.hidden && !(qa && !params.has('live'))) raf = requestAnimationFrame(loop);
  };
  document.addEventListener('visibilitychange', run);
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    cancelAnimationFrame(raf);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    shadows = 3;
    run();
  });
  (window as any).__mlf = {
    ctx,
    stage,
    parts,
    ui,
    rig,
    THREE,
    perf,
    sim: { ideal, bestNozzle, evaluate },
    get frames() {
      return frames;
    },
    /** Мгновенно сменить время суток и питание (съёмка). */
    set(night: number, power: number) {
      env.night = env.nightTo = night;
      env.power = env.powerTo = power;
    },
    tick: step,
    step(dt = 1 / 30, n = 1) {
      for (let i = 0; i < n; i++) step(dt);
      shadows = 1;
      draw(dt);
      const { render, programs } = stage.renderer.info;
      return { calls: render.calls, tris: render.triangles, programs: programs?.length };
    },
  };
  for (const g of stage.groups.values()) g.visible = true;
  // первый шаг назначает карту отражений: без неё шейдеры собрались бы дважды
  step(0.03);
  // программа шейдера зависит от того, куда рисуем: постобработка рисует в свою цель, без неё — прямо на экран
  const aim = quality.level ? new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }) : null;
  stage.renderer.setRenderTarget(aim);
  const warm = stage.renderer.compileAsync(stage.scene, stage.camera);
  stage.renderer.setRenderTarget(null);
  await Promise.race([warm, new Promise(r => setTimeout(r, 9000))]).catch(e => console.warn('Прогрев шейдеров', e));
  aim?.dispose();
  // первый кадр каждого зала прогревает материалы и текстуры до начала игры
  for (const p of ['xCut', 'title'] as const) {
    rig.place(p);
    shadows = 1;
    step(0.03);
    draw(0.03);
  }
  ui.loading(1);
  ui.ready();
  run();
  document.body.dataset.ready = 'true';
}
const v3 = (a: readonly number[]) => new THREE.Vector3(...a);
