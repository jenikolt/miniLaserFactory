// Контракт между модулями. Меняет только ведущий.
import type * as THREE from 'three';
import type { AreaId, ExhibitId, PoseId, StationId, V3 } from './layout';
import type { Emitter } from './events';
import type { CutResult, CutSet, GasId, HeadState, Item, MatId, Plan, Shape } from '../game/schema';
export type { AreaId, ExhibitId, PoseId, StationId, V3 };
export type { CutResult, CutSet, GasId, HeadState, Item, MatId, Plan, Shape };
/** Модуль сцены. update — каждый кадр: dt секунды, t время сцены. */
export interface Part {
  update?(dt: number, t: number): void;
}
export interface Env {
  /** 0 — день, 1 — ночь; ядро плавно ведёт к nightTo. */
  night: number;
  nightTo: number;
  /** Питание цеха 0..1: горят экраны, лампы станка, гудит оборудование. Ядро плавно ведёт к powerTo. */
  power: number;
  powerTo: number;
  /** Камера в музейном зале разрезов (0/1): свет и фон меняет художник. */
  studio: number;
  /** Свет от реза: мировая точка и сила 0..1.5. Пишет src/process, светит художник. */
  arc: { pos: THREE.Vector3; k: number };
}
export interface Quality {
  mobile: boolean;
  level: 0 | 1 | 2;
  shadow: number;
}
export type MatName =
  // крашеный металл (палитра цеха)
  | 'ivory'
  | 'vermil'
  | 'deep'
  | 'green'
  | 'yellow'
  | 'blue'
  | 'dark'
  | 'white'
  | 'grey'
  // голый металл
  | 'steel'
  | 'zinc'
  | 'chrome'
  | 'iron'
  | 'copper'
  | 'brass'
  | 'alu'
  | 'inox'
  // резина, пластик, кабели
  | 'rubber'
  | 'plasticBlack'
  | 'plasticGrey'
  | 'plasticWhite'
  | 'cable'
  | 'cableYellow'
  | 'hoseBlue'
  | 'hoseRed'
  // здание
  | 'wall'
  | 'wallGreen'
  | 'panelWall'
  | 'concrete'
  | 'floor'
  | 'asphalt'
  | 'brick'
  | 'roofing'
  // дерево, бумага, картон
  | 'wood'
  | 'woodDark'
  | 'plywood'
  | 'cardboard'
  | 'paper'
  | 'labelYellow'
  // люди, ткань, растения
  | 'skin'
  | 'skinDark'
  | 'hair'
  | 'hairGrey'
  | 'denim'
  | 'vest'
  | 'cloth'
  | 'clothRed'
  | 'leather'
  | 'leaf'
  | 'leafDark'
  | 'soil'
  // стекло (прозрачное)
  | 'glass'
  | 'glassLaser'
  | 'glassLens'
  | 'glassFrost'
  | 'frost'
  // светящееся: яркость следует за env.power (лампы — ещё и за ночью)
  | 'screen'
  | 'glowLamp'
  | 'glowScreen'
  | 'glowGreen'
  | 'glowRed'
  | 'glowYellow'
  | 'glowBlue'
  | 'glowBeam'
  | 'ember';
export interface Mats {
  /** Общий материал. Не изменять; нужна особая версия — clone(). */
  get(name: MatName): THREE.Material;
  /** Листовой металл заказа (шлифованный, с прокатной текстурой). */
  sheet(m: MatId): THREE.Material;
}
export interface Assets {
  /** Копия модели Blender (геометрия общая, материалы библиотечные). Нет модели — коробка и предупреждение. */
  model(name: string): THREE.Group;
  has(name: string): boolean;
  /** Текстура assets/textures/<имя> без расширения, или null. */
  texture(name: string): THREE.Texture | null;
  url(path: string): string;
}
/** Метка станции поверх сцены (кнопка). */
export interface Hotspot {
  id: string;
  pos: THREE.Vector3;
  label: string | (() => string);
  from: PoseId[];
  enabled?: () => boolean;
  /** Текущее дело: метка выделена и видна у края экрана. */
  marked?: () => boolean;
  onUse(): void;
}
/** Живой предмет: касание в сцене. obj — предмет или невидимая коробка (tapBox из core/taps.ts). */
export interface Tap {
  id: string;
  obj: THREE.Object3D;
  /** Подпись у курсора. */
  label: string | (() => string);
  /** Карточка энциклопедии, которая откроется из реплики. */
  card?: string;
  /** Реплика оператора (или функция). */
  say?: string | (() => string);
  onTap?(): void;
}
export interface Gesture {
  down?(p: Pointer): void;
  move?(p: Pointer): void;
  up?(p: Pointer): void;
  hover?(p: Pointer): void;
  key?(code: string, down: boolean): boolean | void;
}
export interface Pointer {
  x: number;
  y: number;
  dx: number;
  dy: number;
  /** Секунды с нажатия и путь в пикселях. */
  t: number;
  dist: number;
  ray: THREE.Raycaster;
}
export type Tower = 'off' | 'wait' | 'ready' | 'run' | 'alarm';
/** Экран пульта. */
export type Screen =
  | { on: false }
  | { on: true; title: string; right?: string; lines?: string[]; k?: number }
  | { on: true; title: string; right?: string; part: Shape; items: Item[]; done: number; head?: [number, number]; k?: number };
export interface SheetSpec {
  mat: MatId;
  /** Толщина, мм. */
  t: number;
}
/** Живое в цехе. Делает аниматор, вызывает игра. Обещание выполняется с концом анимации; время — только из update(dt) или core/anim (tween). */
export interface Entities {
  operator: {
    /** Идёт по проходам к станции. */
    go(s: StationId | 'rest'): Promise<void>;
    place(s: StationId | 'rest'): void;
    /** Жест на месте: work — работает руками, look — наклоняется рассмотреть, wave — машет, valve — крутит вентиль, carry — несёт деталь, idle. */
    act(a: 'idle' | 'work' | 'look' | 'wave' | 'valve' | 'carry', sec?: number): void;
    /** Точка над головой для реплики. */
    at(): THREE.Vector3;
  };
  machine: {
    tower(s: Tower): void;
    /** Кожух: открыт или закрыт. */
    hood(open: boolean): Promise<void>;
    /** Сменный стол: внутри кабины или снаружи. Лист едет вместе со столом. */
    table(where: 'in' | 'out'): Promise<void>;
    /** Голова в координатах листа, h — высота сопла над столом, м. */
    head(x: number, y: number, h: number): void;
    headTo(x: number, y: number, h: number, sec?: number): Promise<void>;
    /** Мировая точка кончика сопла. */
    tip(): THREE.Vector3;
    screen(s: Screen): void;
    estop(): void;
  };
  utility: {
    /** Рубильник шкафа, вентиль газа, вентилятор чиллера и фильтр: вращение, лампы, стрелки манометров. */
    breaker(on: boolean): Promise<void>;
    chiller(on: boolean): void;
    filter(on: boolean): void;
    source(on: boolean): void;
    gas(g: GasId | null, bar?: number): void;
  };
  sheet: {
    /** Кассета стеллажа с нужным металлом выезжает; index 0..4 снизу вверх. */
    cassette(index: number | null): Promise<void>;
    /** Содержимое кассет: что лежит на каждом уровне. */
    stock(list: SheetSpec[]): void;
    /** Луч → уровень кассеты. */
    pickCassette(ray: THREE.Raycaster): number | null;
    /** Кран берёт лист с выдвинутой кассеты и кладёт на выдвинутый стол. */
    fetch(s: SheetSpec): Promise<void>;
    /** Мгновенно положить лист или купон (для пробы: в кабину, угол листа x,y). */
    put(s: SheetSpec, o?: { coupon?: boolean; x?: number; y?: number }): void;
    /** Подготовить рез: заготовка → каркас, детали, выпадающие обрезки, светящийся шов. burn 0..1 — нагар по краям; through=false — не прорезан; heat и ox — нагрев и окисление из модели реза, от них побежалость. */
    prepare(o: { shape: Shape; items: Item[]; plan: Plan; burn: number; through: boolean; heat?: number; ox?: number }): void;
    /** Продвинуть рез к моменту t программы; что вырезано за шаг. */
    advance(t: number, dt: number): ('slug' | 'part')[];
    /** Деталь i приподнялась углом и мешает голове (происшествие) или вернулась на место. */
    tip(i: number, on: boolean): void;
    /** Луч → номер детали на столе. */
    pick(ray: THREE.Raycaster): number | null;
    /** Деталь выбита из каркаса и летит на стол разборки. */
    take(i: number): Promise<void>;
    left(): number;
    /** Кран снимает каркас и сбрасывает в лом. */
    scrap(): Promise<void>;
    clear(): void;
  };
  finish: {
    /** Детали со стола разборки проходят шлифовальный станок; dross 1→0. */
    deburr(): Promise<void>;
    /** Деталь на столе ОТК; кромка по результату. */
    show(o: { shape: Shape; spec: SheetSpec; result: CutResult } | null): void;
    /** Губки штангенциркуля: 0 — разведены, 1 — сжаты на детали; размер в мм для шкалы. */
    caliper(k: number, mm?: number): void;
    /** Готовые детали переезжают в ящик на рольганге. */
    pack(): Promise<void>;
    /** Ящик уезжает в ворота, грузовик отъезжает, приходит новый пустой ящик. */
    ship(): Promise<void>;
    /** Полка образцов: последние сданные детали. */
    trophies(list: { shape: Shape; mat: MatId }[]): void;
    /** Пустые столы и новый ящик. */
    reset(): void;
  };
}
/** Процесс и музей разрезов: лазер, расплав, искры. Делает инженер процесса. */
export interface Process {
  /** Рез в цехе: искры под листом и над ним, дым к вытяжке, свет. pos — мировая точка на верхней грани листа. */
  cutting(o: { on: boolean; pos?: THREE.Vector3; pierce?: boolean; d?: number; result?: CutResult; gas?: GasId }): void;
  exhibits: {
    /** Источник: ток накачки 0..1 — светятся диоды, волокно, бежит луч. stage 0..4 выделяет узел: диоды, сумматор, активное волокно с решётками, выход, кабель; null — всё. */
    source(o: { k: number; stage: number | null }): void;
    /** Голова: explode 0..1 разнос узлов; part — выделить узел (0 кабель, 1 коллиматор, 2 фокусирующая линза, 3 защитное стекло, 4 датчик высоты, 5 сопло); фокус мм; состояние стекла и центровки. */
    head(o: { explode: number; part: number | null; f: number; head: HeadState; beam: boolean }): void;
    /** Зона реза ×50: всё живое — ширина и наклон фронта, расплав, газ, капли, окисление, недорез. */
    cut(o: { set: CutSet; mat: MatId; t: number; result: CutResult; head: HeadState; run: boolean }): void;
    /** Портал: рейка, шестерня, направляющие, датчик высоты следит за волной листа. k — скорость 0..1; part выделяет узел 0..3. */
    motion(o: { k: number; part: number | null }): void;
  };
}
export type SoundName =
  | 'click'
  | 'tick'
  | 'open'
  | 'back'
  | 'good'
  | 'bad'
  | 'win'
  | 'stamp'
  | 'cash'
  | 'card'
  | 'paper'
  | 'key'
  | 'pencil'
  | 'breaker'
  | 'beep'
  | 'alarm'
  | 'relay'
  | 'valve'
  | 'gasPuff'
  | 'hood'
  | 'tableMove'
  | 'tableStop'
  | 'vacuum'
  | 'release'
  | 'sheetDown'
  | 'clank'
  | 'slug'
  | 'partDrop'
  | 'knock'
  | 'scrap'
  | 'pierce'
  | 'crash'
  | 'glassWipe'
  | 'nozzle'
  | 'laserTap'
  | 'caliper'
  | 'boxClose'
  | 'tape'
  | 'truck'
  | 'gate'
  | 'step'
  | 'whoosh'
  | 'robot'
  | 'mug'
  | 'extinguisher'
  | 'forklift'
  | 'phone';
export type LoopName = 'hall' | 'chiller' | 'filter' | 'laser' | 'gas' | 'crane' | 'servo' | 'conveyor' | 'grinder';
export interface AudioApi {
  /** По первому касанию: iOS. */
  unlock(): void;
  mute(on: boolean): void;
  /** Общая громкость, радио отдельно, 0..1. */
  volume(kind: 'all' | 'radio', v: number): void;
  play(n: SoundName, o?: { pos?: THREE.Vector3; gain?: number; rate?: number }): void;
  /** Непрерывный звук силой k 0..1; для laser и gas второй параметр — характер: качество реза (0 чистый — 1 рваный), давление. */
  loop(n: LoopName, k: number, tone?: number): void;
  radio(on: boolean): void;
  readonly radioOn: boolean;
}
export interface UI {
  toast(text: string, ms?: number): void;
  /** Реплика у головы оператора. card — кнопка «Подробнее». */
  say(text: string, sec?: number, card?: string): void;
  /** Открыть карточку энциклопедии. */
  card(id: string): void;
  /** Затемнение. who — чьё: экран светлеет, когда своё сняли все. */
  fade(on: boolean, ms?: number, who?: string): Promise<void>;
  readonly modal: boolean;
}
export interface Rig {
  readonly pose: PoseId;
  readonly moving: boolean;
  go(p: PoseId, o?: { instant?: boolean }): Promise<void>;
  shake(k: number): void;
}
export interface Events {
  pose: { from: PoseId; to: PoseId };
  ui: { kind: 'open' | 'close' | 'click' };
  /** Шаг смены начался. */
  step: { id: string };
  /** Вырезана деталь, заказ сдан, происшествие. */
  shop: { what: 'part' | 'done' | 'incident' | 'power' };
}
export interface Ctx {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  /** Корень области; неподвижное содержимое склеивается по материалам после сборки. */
  group(a: AreaId): THREE.Group;
  env: Env;
  quality: Quality;
  mats: Mats;
  assets: Assets;
  rig: Rig;
  entities: Entities;
  process: Process;
  audio: AudioApi;
  ui: UI;
  events: Emitter<Events>;
  hotspots: { add(h: Hotspot): Hotspot; remove(id: string): void; clear(prefix: string): void };
  taps: { add(t: Tap): void; remove(id: string): void };
  /** Обработчик жестов шага; null — обычный осмотр. */
  gesture: Gesture | null;
  /** Сдвинулось то, что отбрасывает тень. Аниматор зовёт каждый кадр, пока движется крупное. */
  /** Тень устарела. where — чей предмет сдвинулся: цех (по умолчанию) или музей; скрытый зал тень не пересчитывает. */
  shadowsDirty(where?: 'shop' | 'exhibit'): void;
  save: { get<T>(k: string, d: T): T; set(k: string, v: unknown): void; clear(): void };
  qa: boolean;
}
