// Ряд коммуникаций у задней стены: фильтр, компрессор, кислород, азот, шкаф, источник, чиллер. Подвижные узлы ведёт аниматор.
import * as THREE from 'three';
import type { Ctx } from '../../core/types';
import { AT } from '../../core/layout';
import { scuffs, serial, served, stick, worn } from './wear';
import { Bits, INK, front, hop, moving, once, plate, rows, sway, tap } from './bits';

export type Devices = Record<'source' | 'chiller' | 'cabinet' | 'filter' | 'oxygen' | 'nitrogen' | 'compressor', THREE.Group>;

export function buildUtility(ctx: Ctx): Devices {
  const k = Bits.area(ctx, 'utility', 11),
    dev: Devices = {
      filter: k.put('filter', AT.filter),
      compressor: k.put('compressor', AT.compressor),
      oxygen: k.put('cylinder_rack', AT.oxygen),
      nitrogen: k.put('dewar', AT.nitrogen),
      cabinet: k.put('cabinet', AT.cabinet),
      source: k.put('source', AT.source),
      chiller: k.put('chiller', AT.chiller),
    };
  moving(dev.filter, 'gauge');
  moving(dev.oxygen, 'needle', 'valve');
  moving(dev.nitrogen, 'needle', 'valve');
  moving(dev.cabinet, 'breaker');
  moving(dev.chiller, 'fan');

  const box = (
    id: string,
    size: [number, number, number],
    at: readonly number[],
    label: string,
    card: string,
    say: string,
    sound?: ReturnType<typeof hum>,
  ) => tap(ctx, { id, obj: k.hit(size, [at[0], size[1] / 2, at[2]]), label, card, say, onTap: sound });
  const hum =
    (n: 'relay' | 'valve' | 'gasPuff' | 'clank' | 'beep', rate = 1) =>
    (play: Ctx['audio']['play']) =>
      play(n, { rate });
  box(
    'filter',
    [1.6, 2.3, 1.4],
    AT.filter,
    'Вытяжка',
    'filter',
    'Весь дым из-под стола уходит сюда. На выходе воздух чище, чем на улице.',
    hum('gasPuff', 0.6),
  );
  box(
    'compressor',
    [2.1, 1.6, 1.1],
    AT.compressor,
    'Компрессор',
    'compressor',
    'Сушит и сжимает воздух до 14 бар. Тонкий лист можно резать прямо им.',
    hum('gasPuff', 0.8),
  );
  box(
    'oxygen',
    [1.6, 1.8, 0.7],
    AT.oxygen,
    'Кислород',
    'oxygen',
    'Сталь в кислороде горит, и половину работы за луч делает она сама.',
    hum('valve'),
  );
  box(
    'nitrogen',
    [1, 2.1, 1],
    AT.nitrogen,
    'Азот',
    'nitrogen',
    'Внутри жидкий азот, минус 196. Кромка с ним блестит, как новая ложка.',
    hum('gasPuff', 1.2),
  );
  box(
    'source',
    [1.4, 1.6, 1],
    AT.source,
    'Лазерный источник',
    'source',
    'Шесть киловатт света в волокне тоньше волоса. Внутри ни одного зеркала.',
    hum('beep'),
  );
  box(
    'chiller',
    [1.3, 1.8, 1],
    AT.chiller,
    'Чиллер',
    'chiller',
    'Гоняет воду через источник и голову. Летом ему завидует весь цех.',
    hum('relay'),
  );

  details(k, ctx, dev);
  return dev;
}

/** Канистра 0.2×0.3×0.13 с ручкой и крышкой. */
export function canister(k: Bits, mat: 'plasticWhite' | 'blue' | 'vermil', text: string, cap: 'blue' | 'vermil' | 'dark' = 'dark') {
  k.box(mat, [0.2, 0.25, 0.13], [0, 0, 0], { r: 0.022 });
  k.box(mat, [0.12, 0.022, 0.03], [0.02, 0.283, 0], { r: 0.008 });
  for (const x of [-0.035, 0.075]) k.box(mat, [0.02, 0.05, 0.03], [x, 0.24, 0]);
  k.cyl(cap, [0.024, 0.024, 0.035, 12], [-0.072, 0.245, 0]);
  k.sign(
    0.15,
    0.11,
    rows(
      [
        [text, 0.42],
        ['5 л', 0.26, INK.blue],
      ],
      { bg: INK.paper },
    ),
    [0, 0.12, 0.0665],
  );
}
/** Пара рабочих перчаток, переброшенных через край: висят лицом к +Z. */
export function gloves(k: Bits, mat: 'leather' | 'yellow' | 'cloth' = 'leather') {
  for (const s of [-1, 1]) {
    const g = k.at([s * 0.06, 0, 0.012 * s], [0, s * 0.18, s * 0.13]);
    g.box('cloth', [0.085, 0.07, 0.035], [0, -0.06, 0], { r: 0.012 });
    g.box(mat, [0.095, 0.1, 0.034], [0, -0.155, 0], { r: 0.014 });
    for (let i = 0; i < 4; i++)
      g.box(mat, [0.02, 0.075 - Math.abs(i - 1.4) * 0.012, 0.024], [-0.036 + i * 0.024, -0.222 + Math.abs(i - 1.4) * 0.012, 0.002]);
    g.box(mat, [0.024, 0.065, 0.024], [s * 0.055, -0.155, 0.004], { r: 0.01, rot: [0, 0, s * 0.5] });
  }
}
/** Жёлтый треугольник «лазерное излучение». */
export const laserSign = (x: CanvasRenderingContext2D, w: number, h: number) => {
  x.fillStyle = INK.yellow;
  x.fillRect(0, 0, w, h);
  x.fillStyle = INK.dark;
  x.beginPath();
  x.moveTo(w * 0.5, h * 0.06);
  x.lineTo(w * 0.96, h * 0.9);
  x.lineTo(w * 0.04, h * 0.9);
  x.fill();
  x.fillStyle = INK.yellow;
  x.beginPath();
  x.moveTo(w * 0.5, h * 0.19);
  x.lineTo(w * 0.85, h * 0.83);
  x.lineTo(w * 0.15, h * 0.83);
  x.fill();
  x.strokeStyle = x.fillStyle = INK.dark;
  x.lineWidth = w * 0.025;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.283,
      r = i % 2 ? 0.13 : 0.17;
    x.beginPath();
    x.moveTo(w * 0.45, h * 0.62);
    x.lineTo(w * (0.45 + Math.cos(a) * r), h * (0.62 + Math.sin(a) * r));
    x.stroke();
  }
  x.fillRect(w * 0.45, h * 0.605, w * 0.36, h * 0.03);
  x.beginPath();
  x.arc(w * 0.45, h * 0.62, w * 0.055, 0, 7);
  x.fill();
};

function details(k: Bits, ctx: Ctx, dev: Devices) {
  // надписи на полях, которые оставил модельер
  const on = (g: THREE.Object3D, w: number, h: number, x: number, y: number, list: [string, number, string?][], bg?: string, rz = 0) =>
      new Bits(ctx, g).sign(w, h, rows(list, { bg: bg ?? INK.paper }), [x, y, front(g, x, y) + 0.003], [0, 0, rz]),
    metal = '#b9bfbd';
  on(dev.source, 0.38, 0.115, -0.31, 1.055, [['ЛУЧ · 6 кВт · 1070 нм', 0.6]]);
  new Bits(ctx, dev.source).sign(0.13, 0.13, laserSign, [-0.31, 0.81, front(dev.source, -0.31, 0.81) + 0.003]);
  on(dev.oxygen, 0.72, 0.13, -0.12, 1.6, [['КИСЛОРОД · МАСЛООПАСНО', 0.66, '#2f5f96']]);
  on(dev.chiller, 0.27, 0.075, -0.22, 1.41, [['МОРОЗ-20 · вода 20 °C', 0.66]], metal);
  on(dev.cabinet, 0.31, 0.095, 0.3, 1.7, [['ЩС-1 · 380 В', 0.66]], metal);
  on(dev.filter, 0.17, 0.075, 0.52, 1.24, [['ВИХРЬ-6', 0.66]], metal);
  on(dev.compressor, 0.27, 0.075, -0.58, 1.25, [['БРИЗ · до 14 бар', 0.66]], metal);
  new Bits(ctx, dev.nitrogen).curved(
    0.62,
    0.26,
    0.394,
    rows(
      [
        ['АЗОТ', 0.42, INK.paper],
        ['−196 °C', 0.26, INK.paper],
      ],
      { bg: INK.dark },
    ),
    [0, 0.86, 0],
    -0.42,
  );

  // баллоны: клеймо на плече, у дна краска стёрта о стойку
  const rack = new Bits(ctx, dev.oxygen),
    passport = rows([
      ['КИСЛОРОД', 0.36, INK.paper],
      ['40 л · 150 бар', 0.28, INK.paper],
      ['проверен до 06.29', 0.18, INK.paper],
    ]);
  for (let i = 0; i < 4; i++) {
    const x = -0.54 + i * 0.36;
    rack.curved(0.23, 0.15, 0.1368, passport, [x, 0.96, -0.04], 0.1, { key: 'баллон', cut: true, ppm: 700 });
    rack.curved(0.36, 0.15, 0.1368, scuffs(5, '#86a0b3'), [x, 0.16, -0.04], 0.5 - i * 0.35, { key: 'потёртость', cut: true });
  }
  new Bits(ctx, dev.nitrogen).curved(0.3, 0.09, 0.3945, serial('СОСУД № 1187 · 230 л', 'проверен до 09.28'), [0, 0.62, 0], -0.42);
  // шкаф: что показывают лампы; сколы там, где берутся за ручку и рубильник
  on(dev.cabinet, 0.44, 0.05, -0.3, 1.435, [['ЛАЗЕР  ·  ЧИЛЛЕР  ·  ВЫТЯЖКА', 0.72]]);
  worn(k, dev.cabinet, 'ivory', [
    [-0.13, 1.03],
    [0.38, 1.17],
  ]);
  worn(k, dev.source, 'vermil', [[-0.09, 0.7]]);
  worn(k, dev.chiller, 'ivory', [[0.28, 0.66]]);
  worn(k, dev.compressor, 'yellow', [[-0.36, 1.08]]);
  // таблички с номерами и наклейки механика
  stick(k, dev.source, 'z', [-0.31, 0.3], [0.26, 0.09], serial('ЛУЧ-7 · ИСТОЧНИК', '№ 0007 · 6 кВт'));
  stick(k, dev.compressor, 'z', [-0.25, 0.375], [0.19, 0.08], serial('РЕСИВЕР 270 л', '№ 3318'));
  for (const [g, x, y] of [
    [dev.cabinet, 0.3, 0.82],
    [dev.chiller, 0.37, 0.98],
    [dev.compressor, -0.68, 0.98],
  ] as [THREE.Object3D, number, number][])
    stick(k, g, 'z', [x, y], [0.2, 0.1], served('апрель'), { key: 'обслужено', ppm: 600 });

  // перчатки на баллоне
  {
    const g = k.at([AT.oxygen[0] - 0.36, 0.7, AT.oxygen[2] + 0.245], [0.05, 0.1, 0.06], true);
    gloves(g);
    tap(ctx, {
      id: 'gloves',
      obj: k.hit([0.34, 0.4, 0.24], [AT.oxygen[0] - 0.36, 0.55, AT.oxygen[2] + 0.3]),
      label: 'Перчатки',
      say: 'Чистые, без масла: к кислороду подходят только в таких.',
      onTap: play => {
        play('step', { rate: 1.6 });
        void once(g.root, 0.9, q => (g.root.rotation.z = 0.06 + sway(q, 0.5, 2)));
      },
    });
  }
  // ключ на цепочке у рампы и канистра под слив у компрессора
  {
    const x = AT.compressor[0] + 1.25,
      z = AT.compressor[2] + 0.45,
      c = k.at([x, 0, z], 0.4, true);
    canister(c, 'plasticWhite', 'КОНДЕНСАТ', 'vermil');
    tap(ctx, {
      id: 'condensate',
      obj: k.hit([0.34, 0.42, 0.3], [x, 0.2, z]),
      label: 'Конденсат',
      card: 'compressor',
      say: 'Литр воды за смену, и всё из воздуха. Попадёт в рез — испортит стекло.',
      onTap: play => {
        play('knock', { rate: 1.3 });
        void once(c.root, 0.8, q => (c.root.rotation.z = sway(q, 0.16, 3)));
      },
    });
  }
  // бочка пыли у фильтра
  {
    const x = AT.filter[0] + 1.05,
      z = AT.filter[2] + 0.75,
      b = k.put('barrel', [x, 0, z], 0.5, 0.72);
    new Bits(ctx, b).curved(
      0.28,
      0.19,
      0.2845,
      rows(
        [
          ['ПЫЛЬ', 0.42],
          ['сдать в пятницу', 0.2, INK.vermil],
        ],
        { bg: INK.paper },
      ),
      [0, 0.4, 0],
    );
    tap(ctx, {
      id: 'dust',
      obj: k.hit([0.55, 0.75, 0.55], [x, 0.36, z]),
      label: 'Бочка с пылью',
      card: 'fume',
      say: 'Оксид железа мельче муки. Сухим веником его не метут: полетит.',
      onTap: play => play('knock', { rate: 0.7 }),
    });
  }
  // диэлектрический коврик у шкафа, бирка на рубильнике
  {
    const [x, , z] = AT.cabinet;
    k.box('rubber', [1.15, 0.018, 0.4], [x, 0, z + 0.52], { r: 0.006, cast: false });
    for (let i = 0; i < 7; i++) k.box('plasticBlack', [1.08, 0.006, 0.014], [x, 0.017, z + 0.37 + i * 0.05], { cast: false });
    k.sign(
      0.2,
      0.26,
      rows(
        [
          ['НЕ', 0.24, INK.paper],
          ['ВКЛЮЧАТЬ', 0.2, INK.paper],
          ['без смены', 0.14, INK.paper],
        ],
        { bg: INK.vermil },
      ),
      [x - 0.33, 0.86, z + front(dev.cabinet, -0.33, 0.86) + 0.006],
      [0, 0, 0.09],
    );
    tap(ctx, {
      id: 'mat',
      obj: k.hit([1.2, 0.08, 0.4], [x, 0.04, z + 0.52]),
      label: 'Диэлектрический коврик',
      say: 'Резина между мной и землёй. Скучный коврик, но уважаемый.',
    });
  }
  // записка на источнике
  {
    const [x, , z] = AT.source;
    k.sign(
      0.2,
      0.2,
      rows(
        [
          ['не', 0.2],
          ['протирать', 0.2],
          ['мокрым!', 0.24, INK.vermil],
        ],
        { bg: '#f2d24b' },
      ),
      [x - 0.33, 0.52, z + front(dev.source, -0.33, 0.52) + 0.004],
      [0, 0, -0.08],
    );
  }
  // вода для чиллера: две канистры и воронка
  {
    const [x, , z] = AT.chiller,
      px = x + 0.84;
    canister(k.at([px, 0, z + 0.3], -0.15), 'blue', 'ВОДА ДИСТ.', 'dark');
    const b = k.at([px + 0.27, 0, z + 0.36], -0.5, true);
    canister(b, 'blue', 'ВОДА ДИСТ.', 'dark');
    k.cyl('vermil', [0.075, 0.012, 0.09, 16], [px, 0.3, z + 0.3]);
    tap(ctx, {
      id: 'water',
      obj: k.hit([0.66, 0.45, 0.32], [px + 0.13, 0.22, z + 0.33]),
      label: 'Дистиллированная вода',
      card: 'chiller',
      say: 'Из-под крана нельзя: накипь в каналах тоньше спички убьёт источник.',
      onTap: play => {
        play('mug', { rate: 0.8 });
        void once(b.root, 0.7, q => (b.root.position.y = hop(q, 0.12)));
      },
    });
  }
  // метла под аптечкой
  k.put('broom', [-4.42, 0, -7.46], 0.02);
  tap(ctx, {
    id: 'broom',
    obj: k.hit([0.44, 1.2, 0.35], [-4.42, 0.6, -7.35]),
    label: 'Метла',
    say: 'Пылинка обижается, когда я её беру. Поэтому только в её выходной.',
    onTap: play => play('robot', { gain: 0.5 }),
  });
  fireCorner(k, ctx);
}

/** Пожарный щит на западной стене, углекислотные огнетушители и катушка воздуха в простенке у конторы, аптечка. */
function fireCorner(k: Bits, ctx: Ctx) {
  const z = -7.5;
  const s = k.put('fire_shield', [-12.98, 0, -4.55], Math.PI / 2);
  plate(s, k, [0.8, 0.12], [0, 1.26, 0.036], 'ПОЖАРНЫЙ ЩИТ № 1', { bg: INK.vermil, fg: INK.paper });
  plate(s, k, [0.3, 0.12], [-0.3, 0.18, 0.366], 'ПЕСОК');
  tap(ctx, {
    id: 'fire_shield',
    obj: k.hit([0.4, 1.3, 1.3], [-12.85, 0.75, -4.55]),
    label: 'Пожарный щит',
    card: 'fire',
    say: 'Багор, лопата, ведро. Ведро, как положено, круглое снизу: чтобы не унесли.',
    onTap: play => play('clank', { gain: 0.6 }),
  });
  k.put('extinguisher', [2.3, 0.3, z + 0.11]);
  k.put('extinguisher', [3.14, 0.2, z + 0.11]);
  k.sign(
    0.86,
    0.36,
    rows(
      [
        ['101', 0.5, INK.paper],
        ['рубильник → углекислота → люди', 0.18, INK.paper],
      ],
      { bg: INK.vermil },
    ),
    [2.74, 0.012, z + 0.86],
    [-Math.PI / 2, 0, 0],
  );
  k.put('hose_reel', [3.12, 0.95, z + 0.13]);
  tap(ctx, {
    id: 'fire_corner',
    obj: k.hit([1.2, 0.8, 0.6], [2.74, 0.4, z + 0.3]),
    label: 'Огнетушители',
    card: 'fire',
    say: 'Электрику тушим углекислотой, пену к источнику не подносим.',
    onTap: play => play('extinguisher'),
  });
  tap(ctx, {
    id: 'hose_reel',
    obj: k.hit([0.56, 0.6, 0.35], [3.12, 1.25, z + 0.17]),
    label: 'Катушка со шлангом',
    card: 'air-cut',
    say: 'Сдуть пыль со стола — пожалуйста. С себя — нельзя, только щёткой.',
    onTap: play => play('gasPuff', { rate: 1.4 }),
  });
  // аптечка на стене у шкафа
  const a = k.at([-4.42, 1.35, z + 0.07]);
  a.box('white', [0.36, 0.3, 0.13], [0, 0, 0], { r: 0.02 });
  a.sign(
    0.24,
    0.24,
    (c, w, h) => {
      c.fillStyle = INK.paper;
      c.fillRect(0, 0, w, h);
      c.fillStyle = INK.vermil;
      c.fillRect(w * 0.38, h * 0.12, w * 0.24, h * 0.76);
      c.fillRect(w * 0.12, h * 0.38, w * 0.76, h * 0.24);
    },
    [0, 0.15, 0.067],
  );
  tap(ctx, {
    id: 'aid',
    obj: a.hit([0.44, 0.4, 0.24], [0, 0.15, 0]),
    label: 'Аптечка',
    say: 'Чаще всего просят пластырь: кромка листа режет не хуже лазера.',
    onTap: play => play('click'),
  });
}
