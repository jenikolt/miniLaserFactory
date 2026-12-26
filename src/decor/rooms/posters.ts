// Плакаты цеха. Размеры и координаты — в миллиметрах макета.
import type { G, Draw, Print } from './draw';
import { INK, arrow, disc, poly, rect, text } from './draw';
import type { Ctx } from '../../core/types';
import { AT, CRANE, GATE, HALL, MACHINE, OFFICE } from '../../core/layout';
import { rng } from '../../core/anim';
const TAU = Math.PI * 2;
/** Шапка плаката: цветная полоса с крупным заголовком. */
function head(x: G, w: number, s: string, h: number, bg = INK.deep, fg = INK.ivory) {
  rect(x, 0, 0, w, h, bg);
  text(x, s, w / 2, h * 0.72, { size: h * 0.62, color: fg, weight: 800, align: 'center', max: w - 70, space: 0.02 });
}
const eye: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.vermil);
  // лучи от сопла
  x.save();
  x.globalAlpha = 0.16;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU;
    poly(
      x,
      [
        [w / 2, 360],
        [w / 2 + Math.cos(a) * 1200, 360 + Math.sin(a) * 1200],
        [w / 2 + Math.cos(a + 0.17) * 1200, 360 + Math.sin(a + 0.17) * 1200],
      ],
      INK.yellow,
    );
  }
  x.restore();
  x.beginPath();
  x.moveTo(110, 360);
  x.quadraticCurveTo(w / 2, 90, w - 110, 360);
  x.quadraticCurveTo(w / 2, 630, 110, 360);
  x.fillStyle = INK.ivory;
  x.fill();
  disc(x, w / 2, 360, 112, INK.deep);
  disc(x, w / 2, 360, 50, INK.dark);
  disc(x, w / 2 + 36, 322, 22, INK.ivory);
  poly(
    x,
    [
      [60, 150],
      [w - 60, 545],
      [w - 60, 605],
      [60, 210],
    ],
    INK.yellow,
    INK.vermil,
    14,
  );
  text(x, 'НЕ СМОТРИ', w / 2, 765, { size: 158, color: INK.ivory, weight: 800, align: 'center', max: w - 90 });
  text(x, 'НА ЛУЧ', w / 2, 900, { size: 158, color: INK.ivory, weight: 800, align: 'center', max: w - 90 });
  text(x, 'Он невидим и от этого опаснее', w / 2, 985, { size: 52, color: INK.ivory, align: 'center', max: w - 90 });
};
/* ---------- порядок запуска ---------- */
const icons: Draw[] = [
  // рубильник
  x => {
    rect(x, -34, -48, 68, 96, INK.ivory, 10, INK.deep, 8);
    poly(
      x,
      [
        [-4, 18],
        [28, -30],
      ],
      null,
      INK.vermil,
      18,
      false,
    );
    disc(x, -4, 18, 11, INK.deep);
  },
  // чиллер: капля и вентилятор
  x => {
    x.beginPath();
    x.moveTo(0, -54);
    x.bezierCurveTo(52, 6, 38, 50, 0, 50);
    x.bezierCurveTo(-38, 50, -52, 6, 0, -54);
    x.fillStyle = INK.blue;
    x.fill();
    poly(
      x,
      [
        [-16, 14],
        [-6, 32],
        [14, 34],
      ],
      null,
      INK.ivory,
      8,
      false,
    );
  },
  // вытяжка: завитки вверх
  x => {
    for (const k of [-32, 0, 32]) {
      x.beginPath();
      x.moveTo(k, 46);
      x.bezierCurveTo(k - 26, 20, k + 26, 4, k, -26);
      x.strokeStyle = INK.green;
      x.lineWidth = 11;
      x.stroke();
      poly(
        x,
        [
          [k - 15, -24],
          [k + 15, -24],
          [k, -50],
        ],
        INK.green,
      );
    }
  },
  // источник: звезда луча
  x => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      poly(
        x,
        [
          [Math.cos(a) * 26, Math.sin(a) * 26],
          [Math.cos(a) * 52, Math.sin(a) * 52],
        ],
        null,
        INK.vermil,
        10,
        false,
      );
    }
    disc(x, 0, 0, 18, INK.vermil);
  },
  // газ: баллон
  x => {
    rect(x, -22, -26, 44, 78, INK.blue, 18);
    rect(x, -8, -44, 16, 20, INK.dark);
    rect(x, -18, -54, 36, 12, INK.dark, 5);
  },
];
const startup: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.paper);
  head(x, w, 'ПОРЯДОК ЗАПУСКА', 165);
  const rows: [string, string][] = [
    ['Рубильник', 'питание на весь цех'],
    ['Чиллер', 'вода 22 °C для лазера и головы'],
    ['Вытяжка', 'забирает дым из-под стола'],
    ['Источник', 'только когда вода уже течёт'],
    ['Газ', 'открываем плавно, смотрим бар'],
  ];
  rows.forEach(([a, b], i) => {
    const y = 270 + i * 168;
    if (i < 4)
      poly(
        x,
        [
          [112, y + 60],
          [112, y + 110],
        ],
        null,
        INK.mint,
        12,
        false,
      );
    disc(x, 112, y, 62, INK.deep);
    text(x, String(i + 1), 112, y + 32, { size: 94, color: INK.ivory, weight: 800, align: 'center' });
    text(x, a, 208, y + 4, { size: 82, color: INK.dark, weight: 800, max: 420 });
    text(x, b, 208, y + 56, { size: 47, color: '#59625a', max: w - 208 - 160 });
    x.save();
    x.translate(w - 96, y);
    icons[i](x, 0, 0);
    x.restore();
  });
  rect(x, 0, h - 104, w, 104, INK.vermil);
  text(x, 'Выключаем в обратном порядке', w / 2, h - 34, { size: 60, color: INK.ivory, weight: 800, align: 'center', max: w - 60 });
};
/* ---------- кромка ---------- */
function edgePic(x: G, w: number, h: number, kind: 0 | 1 | 2 | 3) {
  const r = rng(40 + kind);
  rect(x, 0, 0, w, h, INK.dark);
  const y0 = 26,
    y1 = h - 52,
    base = ['#c3c8c6', '#b9bfbe', '#bcc0bd', '#b08a62'][kind];
  // тело листа; у перегретой кромки край подплавлен волной
  x.save();
  x.beginPath();
  x.moveTo(0, y0);
  for (let i = 0; i <= 40; i++) x.lineTo((w * i) / 40, y0 + (kind === 3 ? Math.sin(i * 1.7) * 9 + 8 : 0));
  for (let i = 40; i >= 0; i--) x.lineTo((w * i) / 40, y1 + (kind === 3 ? Math.sin(i * 1.3) * 8 : 0));
  x.closePath();
  x.fillStyle = base;
  x.fill();
  x.clip();
  const step = [11, 15, 15, 30][kind];
  for (let q = -80; q < w + 80; q += step * (0.8 + r() * 0.4)) {
    x.beginPath();
    x.moveTo(q, y0);
    // чем быстрее рез, тем сильнее штрихи отстают книзу
    const lag = [6, 74, 12, 4][kind];
    x.quadraticCurveTo(q, y0 + (y1 - y0) * 0.55, q - lag, y1);
    x.strokeStyle = kind === 3 ? 'rgba(70,38,16,.5)' : 'rgba(45,55,56,.42)';
    x.lineWidth = [2.5, 4, 3.5, 10][kind];
    x.stroke();
  }
  x.restore();
  if (kind === 2)
    for (let q = 14; q < w; q += 24 + r() * 16) {
      const d = 14 + r() * 26;
      x.beginPath();
      x.moveTo(q - 11, y1 - 2);
      x.quadraticCurveTo(q - 9, y1 + d, q, y1 + d);
      x.quadraticCurveTo(q + 9, y1 + d, q + 11, y1 - 2);
      x.fillStyle = '#8b7763';
      x.fill();
    }
}
const edge: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.paper);
  head(x, w, 'КРОМКА: НА ЧТО СМОТРЕТЬ', 140);
  const list: [string, string, string][] = [
    ['Хорошо', 'штрихи ровные и частые', '#2f7a53'],
    ['Слишком быстро', 'штрихи загнуты назад', INK.vermil],
    ['Грат снизу', 'проверь фокус и давление газа', INK.vermil],
    ['Слишком медленно', 'края оплавлены, рез широкий', INK.vermil],
  ];
  list.forEach(([a, b, c], i) => {
    const px = 50 + (i % 2) * 620,
      py = 185 + Math.floor(i / 2) * 390;
    x.save();
    x.translate(px, py);
    x.beginPath();
    x.roundRect(0, 0, 580, 230, 14);
    x.clip();
    edgePic(x, 580, 230, i as 0);
    x.restore();
    disc(x, px + 32, py + 276, 25, c);
    if (i)
      (poly(
        x,
        [
          [px + 32, py + 262],
          [px + 32, py + 280],
        ],
        null,
        INK.ivory,
        8,
        false,
      ),
        disc(x, px + 32, py + 291, 4.5, INK.ivory));
    else
      poly(
        x,
        [
          [px + 20, py + 277],
          [px + 29, py + 287],
          [px + 45, py + 266],
        ],
        null,
        INK.ivory,
        8,
        false,
      );
    text(x, a, px + 72, py + 298, { size: 68, color: c, weight: 800, max: 505 });
    text(x, b, px + 72, py + 346, { size: 46, color: '#4d564f', max: 505 });
  });
};
/* ---------- газы ---------- */
const gases: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.paper);
  head(x, w, 'ГАЗЫ: КОМУ ЧТО', 130, INK.yellow, INK.dark);
  const list: [string, string, string, string, string[]][] = [
    ['КИСЛОРОД', '#5aa2cf', '#1d2526', '', ['чёрная сталь', 'горит вместе с лучом', '0,4–2 бар']],
    ['АЗОТ', '#23282a', '#f0c23a', '#7a4a2a', ['нержавейка, цветные', 'кромка светлая,', '8–20 бар']],
    ['ВОЗДУХ', '#23282a', '#f3ecda', '', ['тонкий лист', 'дёшево, кромка желтее', '6–14 бар']],
  ];
  list.forEach(([n, c, ink, band, about], i) => {
    const cx = 170 + i * 330;
    rect(x, cx - 72, 236, 144, 292, c, 60);
    rect(x, cx - 72, 420, 144, 118, c, 14);
    rect(x, cx - 15, 196, 30, 46, '#a78448', 5);
    rect(x, cx - 38, 176, 76, 26, INK.grey, 10);
    if (band) rect(x, cx - 72, 296, 144, 24, band);
    x.save();
    x.translate(cx, 432);
    x.rotate(-Math.PI / 2);
    text(x, n, 0, 17, { size: 50, color: ink, weight: 800, align: 'center', max: 190 });
    x.restore();
    text(x, n[0] + n.slice(1).toLowerCase(), cx, 612, { size: 70, color: INK.deep, weight: 800, align: 'center', max: 300 });
    about.forEach((s, j) => text(x, s, cx, 664 + j * 46, { size: 43, color: '#4d564f', align: 'center', max: 312 }));
    if (i)
      poly(
        x,
        [
          [cx - 165, 190],
          [cx - 165, 745],
        ],
        null,
        '#cfc4a6',
        4,
        false,
      );
  });
};
/* ---------- план эвакуации ---------- */
const evac: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.ivory);
  head(x, w, 'ПЛАН ЭВАКУАЦИИ', 110, '#2c7a50');
  const k = (w - 90) / (HALL.x1 - HALL.x0),
    X = (v: number) => 45 + (v - HALL.x0) * k,
    Z = (v: number) => 138 + (v - HALL.z0) * k,
    box = (cx: number, cz: number, bw: number, bd: number, c = '#c9cfc4') =>
      rect(x, X(cx - bw / 2), Z(cz - bd / 2), bw * k, bd * k, c, 4, '#7d877d', 3);
  rect(x, X(HALL.x0), Z(HALL.z0), (HALL.x1 - HALL.x0) * k, (HALL.z1 - HALL.z0) * k, '#fbf8ee', 0, INK.dark, 10);
  const m = MACHINE.cabin;
  box(m.x, m.z, m.w, m.d, '#e9b9a9');
  box(-3.5, m.z, 3, 1.8);
  box(AT.rack[0], AT.rack[2], 3.3, 1.9);
  box(AT.scrap[0], AT.scrap[2], 3, 1.5);
  for (const [p, bw, bd] of [
    [AT.sort, 2.6, 1.3],
    [AT.deburr, 2.2, 1.3],
    [AT.qc, 1.9, 0.95],
    [AT.pack, 1.6, 0.8],
    [AT.service, 1.8, 0.8],
    [AT.filter, 1.5, 1.3],
    [AT.compressor, 2, 1],
    [AT.source, 1.3, 0.9],
    [AT.chiller, 1.2, 0.9],
  ] as [readonly number[], number, number][])
    box(p[0], p[2], bw, bd);
  disc(x, X(CRANE.x), Z(CRANE.z), 8, '#7d877d');
  x.strokeStyle = INK.dark;
  x.lineWidth = 6;
  x.strokeRect(X(OFFICE.x0), Z(OFFICE.z0), (OFFICE.x1 - OFFICE.x0) * k, (OFFICE.z1 - OFFICE.z0) * k);
  rect(x, X(OFFICE.door - 0.5), Z(OFFICE.z1) - 5, k, 10, '#fbf8ee');
  rect(x, X(GATE.x - GATE.w / 2), Z(GATE.z) - 7, GATE.w * k, 14, '#2c7a50');
  const path = (pts: number[][]) => {
    for (let i = 0; i + 1 < pts.length; i++)
      i + 2 < pts.length
        ? poly(
            x,
            [
              [X(pts[i][0]), Z(pts[i][1])],
              [X(pts[i + 1][0]), Z(pts[i + 1][1])],
            ],
            null,
            '#2c7a50',
            11,
            false,
          )
        : arrow(x, X(pts[i][0]), Z(pts[i][1]), X(pts[i + 1][0]), Z(pts[i + 1][1]), '#2c7a50', 11, 34);
  };
  path([
    [-10.6, 4.6],
    [-4.75, 2.4],
    [9.6, 2.4],
    [9.6, -5],
    [10.9, -6.9],
  ]);
  // план висит в конторе
  path([
    [4.3, -4.9],
    [8.5, -4.9],
    [8.5, -2.4],
    [9.5, -2.4],
  ]);
  disc(x, X(4.3), Z(-4.9), 17, INK.vermil);
  text(x, 'Вы здесь', X(3.7), Z(-6.05), { size: 40, color: INK.vermil, weight: 800, max: 190 });
  text(x, 'ВЫХОД', X(12.75), Z(-3.2), { size: 38, color: '#2c7a50', weight: 800, align: 'right' });
  text(x, 'При пожаре: стоп-кнопка, газ, выход', w / 2, h - 26, { size: 48, color: INK.dark, weight: 700, align: 'center', max: w - 80 });
};
/* ---------- доска почёта ---------- */
export function catFace(x: G, cx: number, cy: number, r: number, fur = '#c98a4b', dark = '#8a5528', chest = '#f1e2c8') {
  x.save();
  x.translate(cx, cy);
  x.scale(r / 100, r / 100);
  for (const s of [-1, 1]) {
    poly(
      x,
      [
        [s * 92, -20],
        [s * 86, -122],
        [s * 22, -78],
      ],
      fur,
    );
    poly(
      x,
      [
        [s * 76, -44],
        [s * 74, -98],
        [s * 38, -70],
      ],
      '#dba38a',
    );
  }
  x.beginPath();
  x.ellipse(0, 0, 100, 86, 0, 0, 7);
  x.fillStyle = fur;
  x.fill();
  for (const q of [-26, 0, 26])
    poly(
      x,
      [
        [q, -82],
        [q * 0.8, -46],
      ],
      null,
      dark,
      11,
      false,
    );
  for (const s of [-1, 1])
    for (const q of [6, 30])
      poly(
        x,
        [
          [s * 96, q],
          [s * 66, q + 4],
        ],
        null,
        dark,
        10,
        false,
      );
  x.beginPath();
  x.ellipse(0, 36, 46, 34, 0, 0, 7);
  x.fillStyle = chest;
  x.fill();
  for (const s of [-1, 1]) {
    x.beginPath();
    x.ellipse(s * 38, -8, 17, 20, 0, 0, 7);
    x.fillStyle = '#d7dd62';
    x.fill();
    x.beginPath();
    x.ellipse(s * 38, -8, 6.5, 17, 0, 0, 7);
    x.fillStyle = INK.dark;
    x.fill();
    for (const q of [-6, 8])
      poly(
        x,
        [
          [s * 30, 34 + q * 0.3],
          [s * 112, 28 + q * 2],
        ],
        null,
        '#fff8e8',
        4,
        false,
      );
  }
  poly(
    x,
    [
      [-13, 16],
      [13, 16],
      [0, 30],
    ],
    '#b5574a',
  );
  poly(
    x,
    [
      [-20, 46],
      [0, 38],
      [20, 46],
    ],
    null,
    dark,
    6,
    false,
  );
  x.restore();
}
function person(
  x: G,
  cx: number,
  cy: number,
  o: { suit: string; hair: string; hat?: string; kerchief?: string; glasses?: boolean; bob?: boolean },
) {
  x.save();
  x.translate(cx, cy);
  x.beginPath();
  x.roundRect(-92, 74, 184, 130, 60);
  x.fillStyle = o.suit;
  x.fill();
  if (o.bob) rect(x, -86, -78, 172, 158, o.hair, 66);
  disc(x, 0, 0, o.bob ? 68 : 74, '#edc09a');
  x.beginPath();
  x.arc(0, -8, 78, Math.PI * 1.02, Math.PI * 1.98);
  x.fillStyle = o.hat ?? o.kerchief ?? o.hair;
  x.fill();
  if (o.hat) rect(x, -96, -28, 192, 18, o.hat, 9);
  if (o.kerchief)
    for (const [a, b] of [
      [-30, -52],
      [8, -66],
      [40, -44],
    ])
      disc(x, a, b, 7, INK.ivory);
  for (const s of [-1, 1]) {
    disc(x, s * 27, 6, 8, INK.dark);
    if (o.glasses) disc(x, s * 27, 6, 21, null, INK.dark, 6);
  }
  x.beginPath();
  x.arc(0, 22, 24, 0.35, Math.PI - 0.35);
  x.strokeStyle = '#a4553d';
  x.lineWidth = 7;
  x.stroke();
  x.restore();
}
const honor: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.vermil);
  text(x, 'ДОСКА ПОЧЁТА', w / 2, 112, { size: 118, color: INK.ivory, weight: 800, align: 'center', max: w - 200, space: 0.03 });
  for (const s of [-1, 1])
    poly(
      x,
      Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * TAU - Math.PI / 2,
          r = i % 2 ? 18 : 44;
        return [w / 2 + s * (w / 2 - 76) + Math.cos(a) * r, 74 + Math.sin(a) * r];
      }),
      INK.yellow,
    );
  const f: [string, string, (cx: number, cy: number) => void][] = [
    ['Оператор', 'месяц без брака', (a, b) => person(x, a, b, { suit: INK.blue, hair: '#5b3a22', hat: INK.vermil })],
    ['Технолог', 'лист без пустот', (a, b) => person(x, a, b, { suit: '#c8372c', hair: '#5a3a26', glasses: true, bob: true })],
    ['Упаковка', 'ни одной царапины', (a, b) => person(x, a, b, { suit: '#4f7f8d', hair: '#6a4a30', kerchief: '#c8543c' })],
    ['Кот Шайба', 'мышей в цехе: 0', (a, b) => catFace(x, a, b + 22, 84)],
  ];
  f.forEach(([a, b, d], i) => {
    const px = 40 + i * 332,
      pw = 304;
    rect(x, px, 160, pw, 470, INK.ivory, 10);
    x.save();
    x.beginPath();
    x.rect(px + 22, 182, pw - 44, 290);
    x.clip();
    rect(x, px + 22, 182, pw - 44, 290, i === 3 ? '#efc95c' : '#b9cfc2');
    d(px + pw / 2, 326);
    x.restore();
    text(x, a, px + pw / 2, 542, { size: 64, color: INK.deep, weight: 800, align: 'center', max: pw - 30 });
    text(x, b, px + pw / 2, 596, { size: 42, color: '#59625a', align: 'center', max: pw - 30 });
  });
};
/* ---------- график смен ---------- */
const shifts: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.ivory);
  head(x, w, 'ГРАФИК СМЕН', 115);
  const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    rows: [string, string][] = [
      ['Оператор', 'ДДНН-ДД'],
      ['Технолог', 'ДДДДД--'],
      ['Кладовщик', 'ДДДДД--'],
      ['Упаковка', 'ДНДНД--'],
      ['Шайба', 'ККККККК'],
    ],
    x0 = 300,
    cw = (w - x0 - 30) / 7;
  days.forEach((d, i) =>
    text(x, d, x0 + cw * (i + 0.5), 180, { size: 52, color: i > 4 ? INK.vermil : INK.dark, weight: 800, align: 'center' }),
  );
  rows.forEach(([n, s], j) => {
    const y = 205 + j * 84;
    if (j % 2 === 0) rect(x, 20, y, w - 40, 84, '#e9e0c6');
    text(x, n, 40, y + 59, { size: 54, color: INK.dark, max: x0 - 55 });
    [...s].forEach((c, i) => {
      if (c === '-') return text(x, '–', x0 + cw * (i + 0.5), y + 58, { size: 48, color: '#aaa58e', align: 'center' });
      rect(x, x0 + cw * i + 7, y + 11, cw - 14, 62, c === 'Д' ? INK.yellow : c === 'Н' ? INK.deep : INK.vermil, 10);
      text(x, c, x0 + cw * (i + 0.5), y + 60, { size: 50, color: c === 'Д' ? INK.dark : INK.ivory, weight: 800, align: 'center' });
    });
  });
  text(x, 'Д – день    Н – ночь    К – круглосуточно спит', w / 2, h - 26, { size: 44, color: '#59625a', align: 'center', max: w - 60 });
};
/* ---------- путь луча ---------- */
const path: Draw = (x, w, h) => {
  rect(x, 0, 0, w, h, INK.deep);
  text(x, 'ПУТЬ ЛУЧА', 60, 108, { size: 104, color: INK.ivory, weight: 800, space: 0.02 });
  text(x, 'длина волны 1,07 мкм, глазом не увидеть', w - 60, 100, { size: 54, color: INK.mint, align: 'right', max: w - 620 });
  const n: [string, string][] = [
    ['Диоды', 'светят в волокно'],
    ['Активное волокно', 'рождает луч'],
    ['Кабель', 'тоньше волоса внутри'],
    ['Голова', 'собирает в точку'],
    ['Металл', 'плавится, газ выдувает'],
  ];
  const y = 268,
    cx = (i: number) => 190 + i * ((w - 380) / 4);
  poly(
    x,
    [
      [cx(0), y],
      [cx(4), y],
    ],
    null,
    INK.yellow,
    12,
    false,
  );
  const pic: Draw[] = [
    () => {
      for (const q of [-30, 0, 30])
        (rect(x, -44, q - 11, 56, 22, INK.vermil, 5),
          poly(
            x,
            [
              [12, q],
              [44, q * 0.3],
            ],
            null,
            INK.yellow,
            7,
            false,
          ));
    },
    () => {
      for (const r of [50, 36, 22]) disc(x, 0, 0, r, null, INK.vermil, 8);
    },
    () => {
      x.beginPath();
      x.moveTo(-54, 0);
      x.bezierCurveTo(-20, -60, 20, 60, 54, 0);
      x.strokeStyle = '#b98a1b';
      x.lineWidth = 22;
      x.stroke();
    },
    () => {
      rect(x, -24, -54, 48, 60, INK.vermil, 8);
      poly(
        x,
        [
          [-24, 8],
          [24, 8],
          [7, 44],
          [-7, 44],
        ],
        '#c27a4a',
      );
      poly(
        x,
        [
          [0, 44],
          [0, 60],
        ],
        null,
        INK.yellow,
        7,
        false,
      );
    },
    () => {
      rect(x, -56, -4, 48, 26, '#aeb6b4');
      rect(x, 8, -4, 48, 26, '#aeb6b4');
      poly(
        x,
        [
          [0, -54],
          [0, 24],
        ],
        null,
        INK.vermil,
        9,
        false,
      );
      for (const q of [-20, -7, 7, 20])
        poly(
          x,
          [
            [q * 0.4, 28],
            [q, 54],
          ],
          null,
          INK.yellow,
          7,
          false,
        );
    },
  ];
  n.forEach(([a, b], i) => {
    disc(x, cx(i), y, 84, INK.ivory, INK.yellow, 10);
    x.save();
    x.translate(cx(i), y);
    pic[i](x, 0, 0);
    x.restore();
    text(x, a, cx(i), y + 152, { size: 64, color: INK.ivory, weight: 800, align: 'center', max: 340 });
    text(x, b, cx(i), y + 204, { size: 45, color: INK.mint, align: 'center', max: 340 });
  });
};
const sheet = (w: number, h: number, ppm: number, draw: Draw): Print => ({ w, h, ppm, draw });
export const POSTERS = {
  eye: sheet(780, 1050, 420, eye),
  startup: sheet(900, 1200, 480, startup),
  edge: sheet(1300, 960, 480, edge),
  gases: sheet(1000, 790, 480, gases),
  evac: sheet(1000, 760, 480, evac),
  honor: sheet(1376, 670, 480, honor),
  shifts: sheet(1000, 690, 480, shifts),
  path: sheet(1900, 520, 500, path),
};
/** Картинка художника (assets/textures) как лист w×h: ложится в общий атлас табличек. */
export function picture(ctx: Ctx, name: string, w: number, h: number): Print {
  const img = ctx.assets.texture(name)?.image as CanvasImageSource | undefined;
  return {
    w,
    h,
    ppm: 512000 / h,
    draw(x) {
      if (img) x.drawImage(img, 0, 0, w, h);
      else rect(x, 0, 0, w, h, INK.paper);
    },
  };
}
