// Металлы, газы, пределы настроек. Числа ведёт гейм-дизайнер.
import type { GasId, MatId, Material } from './schema';
export const MATERIALS: Record<MatId, Material> = {
  steel: {
    name: 'Сталь',
    full: 'Конструкционная сталь',
    color: 0x8d969c,
    rough: 0.42,
    k: 1,
    absorb: 0.36,
    heat: 1,
    rho: 7.85,
    price: 85,
    fact: '',
  },
  inox: {
    name: 'Нержавейка',
    full: 'Нержавеющая сталь',
    color: 0xc9d0d4,
    rough: 0.24,
    k: 1.15,
    absorb: 0.33,
    heat: 0.33,
    rho: 7.9,
    price: 320,
    fact: '',
  },
  alu: { name: 'Алюминий', full: 'Алюминий', color: 0xdfe3e6, rough: 0.36, k: 1.45, absorb: 0.07, heat: 3, rho: 2.7, price: 390, fact: '' },
  brass: { name: 'Латунь', full: 'Латунь', color: 0xf0bd55, rough: 0.28, k: 1.6, absorb: 0.1, heat: 2.2, rho: 8.5, price: 850, fact: '' },
  copper: { name: 'Медь', full: 'Медь', color: 0xd98a5c, rough: 0.26, k: 2, absorb: 0.05, heat: 7.5, rho: 8.9, price: 1100, fact: '' },
};
export const GASES: Record<GasId, { name: string; fact: string; /** Рабочие давления, бар. */ bar: [number, number] }> = {
  o2: { name: 'Кислород', fact: '', bar: [0.4, 2] },
  n2: { name: 'Азот', fact: '', bar: [8, 20] },
  air: { name: 'Воздух', fact: '', bar: [6, 14] },
};
/** Пределы: от, до, шаг. */
export const LIMITS = { p: [0.5, 6, 0.1], v: [1, 30, 0.1], f: [-6, 4, 0.5], bar: [0.4, 20, 0.2] } as const;
export const THICK = [1, 2, 3, 6, 10] as const;
