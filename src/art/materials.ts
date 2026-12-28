// Библиотека материалов MatName: одна таблица. Оттенки совпадают с COL из tools/blender/output.py (там они линейные).
import * as THREE from 'three';
import type { Ctx, MatName, Mats } from '../core/types';
import type { MatId } from '../game/schema';
import { filterGlass } from './hood';
import { dress, type Look } from './shade';

interface Def extends Look {
  /** оттенок, sRGB */ c: number;
  /** шероховатость */ r?: number;
  /** металличность */ m?: number;
  /** рисунок по UV: имя карты и метров на плитку (вдоль U, вдоль V) */ map?: 'wood' | 'ply' | 'brick';
  t?: number;
  n?: string;
  nk?: number;
  /** свечение: цвет и сила */ e?: number;
  ei?: number;
  alpha?: number;
  two?: boolean;
  /** сила отражения комнаты */ env?: number;
  /** анизотропный блик (дороже) */ aniso?: number;
}
/** Крашеный металл: корка краски, потёртые рёбра, пыль у пола. */
const paint = (c: number, r = 0.42, o: Partial<Def> = {}): Def => ({
  c,
  r,
  grime: 0.16,
  peel: 0.055,
  wear: 0.75,
  dust: 0.7,
  scratch: 0.25,
  ...o,
});
const metal = (c: number, r: number, o: Partial<Def> = {}): Def => ({ c, r, m: 1, grime: 0.28, scratch: 0.5, dust: 0.45, ...o });
const plastic = (c: number, r = 0.5, o: Partial<Def> = {}): Def => ({ c, r, grime: 0.12, peel: 0.05, peelT: 0.12, dust: 0.4, ...o });
const wood = (c: number, r = 0.6, o: Partial<Def> = {}): Def => ({ c, r, map: 'wood', t: 0.9, grime: 0.22, scratch: 0.3, dust: 0.3, ...o });
const paper = (c: number, o: Partial<Def> = {}): Def => ({ c, r: 0.86, fiber: 1, fiberK: 0.1, fiberT: 0.25, ...o });
const cloth = (c: number, o: Partial<Def> = {}): Def => ({
  c,
  r: 0.92,
  fiber: 2,
  fiberK: 0.38,
  fiberT: 0.3,
  fuzz: 0.35,
  grime: 0.12,
  ...o,
});
const wall = (c: number, o: Partial<Def> = {}): Def => ({ c, r: 0.88, grime: 0.13, peel: 0.12, peelT: 0.7, dust: 0.35, ...o });
const glow = (c: number, e: number, ei: number, by: 1 | 2 = 1): Def => ({ c, r: 0.32, e, ei, glow: by });

const DEF: Record<MatName, Def> = {
  // крашеный металл
  ivory: paint(0xece5d3),
  vermil: paint(0xd1452d, 0.36, { under: 0xe0b7a4 }),
  deep: paint(0x2d4b40, 0.4, { under: 0x8c9a90 }),
  green: paint(0x5f8270, 0.44),
  yellow: paint(0xe8b92f, 0.38, { under: 0x8a8370 }),
  blue: paint(0x3d6a8f, 0.4),
  dark: paint(0x2b2f30, 0.5, { under: 0x7b7f7e, wear: 0.6 }),
  white: paint(0xf5f1e6, 0.4, { under: 0xb9b8b0, wear: 0.4 }),
  grey: paint(0x8b9589, 0.46),
  // голый металл
  steel: metal(0xaaafb3, 0.38, { brush: 0.22, brushT: 0.6 }),
  zinc: metal(0xaeb6b8, 0.44, { grime: 0.5 }),
  chrome: metal(0xe2e5e7, 0.1, { grime: 0.05, scratch: 0.12, dust: 0.25 }),
  iron: { c: 0x5d5b5a, r: 0.62, m: 0.75, grime: 0.7, peel: 0.22, peelT: 0.4, dust: 0.6, scratch: 0.4 },
  copper: metal(0xdc8a5c, 0.27, { grime: 0.2, env: 1.3 }),
  brass: metal(0xe8bc5c, 0.27, { grime: 0.18, env: 1.3 }),
  alu: metal(0xdddfe2, 0.42, { brush: 0.12, brushT: 0.4, grime: 0.14 }),
  inox: metal(0xcbd0d3, 0.26, { brush: 0.2, brushT: 0.5, grime: 0.12 }),
  // резина, пластик, кабели
  rubber: { c: 0x1e2122, r: 0.82, grime: 0.32, fiber: 3, fiberK: 0.25, fiberT: 0.35, dust: 0.8 },
  plasticBlack: plastic(0x303033, 0.46),
  plasticGrey: plastic(0x959799),
  plasticWhite: plastic(0xe7e7e5, 0.44),
  cable: plastic(0x303035, 0.55, { peel: 0 }),
  cableYellow: plastic(0xedc430, 0.42, { peel: 0 }),
  hoseBlue: plastic(0x3f73b3, 0.42, { peel: 0 }),
  hoseRed: plastic(0xbc4538, 0.42, { peel: 0 }),
  // здание
  wall: wall(0xe7e1d0),
  wallGreen: wall(0x5f8270, { r: 0.62 }),
  panelWall: wall(0xc4c8c4, { r: 0.6, peel: 0.05 }),
  concrete: { c: 0x9ba099, r: 0.92, grime: 0.42, peel: 0.3, peelT: 0.9, dust: 0.2 },
  floor: { c: 0x9fab9b, r: 0.34, peel: 0.03, peelT: 1.6, floor: true, scratch: 0.12 },
  asphalt: { c: 0x505255, r: 0.95, grime: 0.75, peel: 0.6, peelT: 0.35 },
  brick: { c: 0xaa6c55, r: 0.9, map: 'brick', t: 1, n: 'brick_n', nk: 1.1, grime: 0.35, dust: 0.3 },
  roofing: { c: 0x7c8186, r: 0.6, m: 0.3, grime: 0.45, peel: 0.08 },
  // дерево, бумага, картон
  wood: wood(0xb88552),
  woodDark: wood(0x895d38, 0.5),
  plywood: wood(0xceaf86, 0.68, { map: 'ply', t: 0.9 }),
  cardboard: paper(0xbc996f, { r: 0.9, fiberK: 0.28, fiberT: 0.5, grime: 0.16, dust: 0.25 }),
  paper: paper(0xefebe1, { two: true }),
  labelYellow: paper(0xedcb3f, { r: 0.6 }),
  // люди, ткань, растения
  skin: { c: 0xe7ba95, r: 0.58, fuzz: 0.25 },
  skinDark: { c: 0xa2795d, r: 0.55, fuzz: 0.25 },
  hair: { c: 0x503c2c, r: 0.5, brush: 0.3, brushT: 0.3, fuzz: 0.3 },
  hairGrey: { c: 0xb3b1ad, r: 0.52, brush: 0.25, brushT: 0.3, fuzz: 0.3 },
  denim: cloth(0x355779, { fiberK: 0.55, fiberT: 0.26 }),
  vest: cloth(0xed9527, { fiberK: 0.2, r: 0.75 }),
  cloth: cloth(0xc4c0b6),
  clothRed: cloth(0xc43f38),
  leather: { c: 0x956c4b, r: 0.48, fiber: 3, fiberK: 0.4, fiberT: 0.3, grime: 0.2, wear: 0.4, under: 0xc09a74 },
  leaf: { c: 0x558650, r: 0.5, two: true, thin: 0.5, grime: 0.5, fuzz: 0.2 },
  leafDark: { c: 0x38653f, r: 0.48, two: true, thin: 0.4, grime: 0.5, fuzz: 0.2 },
  soil: { c: 0x4b3c30, r: 1, grime: 1, peel: 0.7, peelT: 0.2 },
  // стекло
  glass: { c: 0xe1edf1, r: 0.05, alpha: 0.13, glass: true, two: true, env: 1.3 },
  // защитное стекло кожуха — светофильтр, см. hood.ts
  glassLaser: { c: 0xff9612 },
  glassLens: { c: 0xb9dcf6, r: 0.03, alpha: 0.32, glass: true, two: true, env: 2 },
  glassFrost: { c: 0xe7ecea, r: 0.45, alpha: 0.72, glass: true, two: true, thin: 0.6 },
  frost: { c: 0xf1f7fa, r: 0.8, peel: 0.5, peelT: 0.12, thin: 0.5, fuzz: 0.3 },
  // светящееся
  screen: { c: 0x101c19, r: 0.22, e: 0x2f6b5a, ei: 0.55, glow: 1 },
  glowLamp: glow(0xfff6e2, 0xffdfa8, 3.2, 2),
  glowScreen: glow(0x17322b, 0x5fe0bb, 1.5),
  glowGreen: glow(0x2f7a4a, 0x39f57c, 2.2),
  glowRed: glow(0x8c2b1e, 0xff3420, 2.6),
  glowYellow: glow(0x8a6a1a, 0xffbf26, 2.3),
  glowBlue: glow(0x2a527f, 0x3f97ff, 2.4),
  glowBeam: glow(0xff8a60, 0xff5a30, 5),
  ember: { c: 0x2a1008, r: 0.9, e: 0xff6414, ei: 4 },
};
/** Лист заказа: пять металлов различаются с первого взгляда — тёмная сизая окалина, холодный блеск, белёсый мат, золото, медь. */
const SHEET: Record<MatId, Def> = {
  steel: { c: 0x74808b, r: 0.46, m: 0.8, env: 1.15, brush: 0.26, brushT: 1.7, fine: 0.15, roll: 1, scale: 1.25, aniso: 0.35 },
  inox: { c: 0xcfd6da, r: 0.24, m: 0.92, brush: 0.42, brushT: 0.7, fine: 1, roll: 0, aniso: 0.8, env: 1.35 },
  alu: { c: 0xd6dbde, r: 0.58, m: 0.85, brush: 0.05, brushT: 0.9, fine: 0.2, roll: 0.6, grain: 0.55, aniso: 0.1 },
  brass: { c: 0xf6c354, r: 0.24, m: 0.82, brush: 0.08, brushT: 1.4, fine: 0.7, roll: 0.3, aniso: 0.5, env: 1.6 },
  copper: { c: 0xee8a58, r: 0.27, m: 0.85, brush: 0.08, brushT: 0.8, fine: 0.8, roll: 0.3, patina: 0.7, aniso: 0.5, env: 1.6 },
};
export function createMats(ctx: Ctx): Mats {
  const cache = new Map<string, THREE.Material>(),
    tex = new Map<string, THREE.Texture | null>(),
    level = ctx.quality.level;
  const texture = (name: string, t: number, color: boolean) => {
    const key = name + '|' + t;
    if (!tex.has(key)) {
      const src = ctx.assets.texture(name),
        c = src ? src.clone() : null;
      if (!src) console.warn('Нет текстуры', name);
      if (c) {
        c.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        c.wrapS = c.wrapT = THREE.RepeatWrapping;
        c.repeat.set(1 / t, 1 / t);
        c.anisotropy = level > 1 ? 8 : 4;
        c.needsUpdate = true;
      }
      tex.set(key, c);
    }
    return tex.get(key)!;
  };
  const make = (name: string, d: Def): THREE.Material => {
    if (name === 'glassLaser') return filterGlass();
    const o = { name, color: d.c, roughness: d.r ?? 0.8, metalness: d.m ?? 0 },
      m =
        d.aniso && level
          ? new THREE.MeshPhysicalMaterial({ ...o, anisotropy: d.aniso, specularIntensity: 1 })
          : new THREE.MeshStandardMaterial(o);
    if (d.map) {
      m.map = texture(d.map, d.t ?? 1, true);
      // карта в среднем темнее единицы: возвращаем заявленный оттенок
      if (m.map) m.color.multiplyScalar(1 / 0.62);
    }
    if (d.n && level) {
      m.normalMap = texture(d.n, d.t ?? 1, false);
      m.normalScale.setScalar(d.nk ?? 1);
    }
    if (d.two) m.side = THREE.DoubleSide;
    if (d.env) m.envMapIntensity = d.env;
    if (d.alpha) {
      m.transparent = true;
      m.opacity = d.alpha;
      m.depthWrite = false;
      m.forceSinglePass = true;
    }
    if (d.e !== undefined) {
      m.emissive.set(d.e);
      m.emissiveIntensity = d.ei ?? 1;
    }
    return dress(m, d, level > 0);
  };
  const get = (key: string, d: Def | undefined) => {
    let m = cache.get(key);
    if (!m) {
      if (!d) console.warn('Нет материала', key);
      cache.set(key, (m = make(key, d ?? DEF.grey)));
    }
    return m;
  };
  return { get: n => get(n, DEF[n]), sheet: k => get('sheet:' + k, { ...SHEET[k], uv: true, scratch: 0.35, grime: 0.06 }) };
}
