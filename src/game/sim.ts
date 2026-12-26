// Модель реза: режим, металл и состояние головы → что получится на кромке. Ведёт гейм-дизайнер; подписи не менять.
import type { Cam, CamReport, CutResult, CutSet, GasId, HeadState, MatId, Note, Shape, Item } from './schema';
import { FUSION, GASES, LIMITS, MATERIALS } from './data';
import { SHEET, bbox, metal } from './geo';
export const CLEAN: HeadState = { glass: 0, off: [0, 0], d: 1.5, kind: 'single' };
export const bestGas = (m: MatId, t: number) => (m === 'steel' && t >= 3 ? 'o2' : 'n2') as 'o2' | 'n2';
type Nozzle = Pick<HeadState, 'd' | 'kind'>;
export const nozzleFor = (g: GasId, t: number): Nozzle =>
  g === 'o2' ? { d: t >= 8 ? 2 : 1.5, kind: 'double' } : { d: t >= 5 ? 3 : t >= 3 ? 2 : 1.5, kind: 'single' };
/** Сопло, подходящее металлу, толщине и газу. */
export const bestNozzle = (m: MatId, t: number): Nozzle => nozzleFor(bestGas(m, t), t);
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const half = (x: number) => Math.round(x * 2) / 2;

/** Скорость хорошего реза, м/мин. Кислород: сталь горит сама, мощность почти не ускоряет. Азот и воздух: металл плавит только луч,
 * часть мощности утекает в лист, остальное делится на толщину. */
export function goodSpeed(m: MatId, t: number, p: number, g: GasId): number {
  if (g === 'o2' && m === 'steel') return 10.3 * Math.pow(t, -0.7) * Math.pow(p / 6, 0.3);
  const F = FUSION[m];
  return Math.max(0.05, ((g === 'air' ? 1.1 : 1) * F.rate * (p - F.leak * t)) / t);
}
/** Разумная мощность: кислороду хватает части, азоту и отражающим металлам нужен запас. */
export function goodPower(m: MatId, t: number): number {
  if (bestGas(m, t) === 'o2') return Math.min(6, 2 + 0.2 * t);
  return Math.min(6, half(2 + (m === 'copper' ? 1.5 : m === 'brass' ? 1 : 0) + FUSION[m].leak * t * 2.2));
}
const goodFocus = (g: GasId, t: number) => (g === 'o2' ? half(1.5 + 0.3 * t) : Math.max(LIMITS.f[0], -half(t * 0.7)));
const goodBar = (g: GasId, t: number) =>
  g === 'o2' ? (t <= 2 ? 1.6 : t <= 3 ? 1.2 : t <= 6 ? 0.8 : 0.6) : Math.min(g === 'air' ? 14 : 18, 10 + 2 * Math.ceil(t / 2));
function good(m: MatId, t: number, p: number, g: GasId): CutSet {
  return { p, v: Math.round(clamp(goodSpeed(m, t, p, g), LIMITS.v[0], LIMITS.v[1]) * 10) / 10, f: goodFocus(g, t), g, bar: goodBar(g, t) };
}
/** Табличный режим. Без p берётся разумная мощность для металла и толщины. */
export const ideal = (m: MatId, t: number, p = goodPower(m, t)): CutSet => good(m, t, p, bestGas(m, t));
/** Пределы ползунка скорости для листа: от почти стоячего луча до скорости, где рез срывается даже на 6 кВт. */
export function speedRange(m: MatId, t: number): [number, number, number] {
  const top = Math.max(goodSpeed(m, t, 6, 'n2'), goodSpeed(m, t, 6, bestGas(m, t))) * 1.5;
  return [LIMITS.v[0], clamp(Math.ceil(top), 4, LIMITS.v[1]), 0.1];
}
/** Ширина реза при верном режиме, мм: кислород выжигает шире. */
export const nominalKerf = (m: MatId, t: number, g: GasId = bestGas(m, t)) => (g === 'o2' ? 0.2 + 0.028 * t : 0.12 + 0.02 * t);
/** Отклонение наружного размера детали, мм. Программа ведёт луч снаружи контура на cam.comp; луч съедает по половине реза с каждой
 * стороны. Поправка равна половине реза → ошибка 0; меньше → деталь мала (минус), больше → велика (плюс). То же число видит ОТК. */
export const sizeError = (res: Pick<CutResult, 'kerf'>, cam: Pick<Cam, 'comp'>): number => 2 * cam.comp - res.kerf;
/** Насколько лист отбрасывает луч обратно в голову, 0..1. Мощный луч быстро плавит точку входа, а расплав поглощает уже хорошо. */
export function reflectRisk(m: MatId, t: number, p: number): number {
  if (m !== 'brass' && m !== 'copper') return 0;
  return clamp(0.25 + (goodPower(m, t) - p) * 0.3 + (m === 'copper' ? 0.1 : 0));
}

export const stars = (s: number) => (s >= 90 ? 3 : s >= 70 ? 2 : s >= 40 ? 1 : 0) as 0 | 1 | 2 | 3;
const D = [1, 1.5, 2, 3];

/** Без head считается, что голова подготовлена верно (музей, экскурсия); так же понимается сама константа CLEAN. */
export function evaluate(m: MatId, t: number, s: CutSet, head: HeadState = CLEAN): CutResult {
  const want = nozzleFor(s.g, t),
    h: HeadState = head === CLEAN ? { ...CLEAN, ...want } : head,
    // грязное стекло поглощает часть луча, греется и работает как лишняя линза: фокус ползёт вверх
    p = s.p * (1 - 0.3 * h.glass),
    f = s.f + h.glass * s.p * 0.45,
    b = good(m, t, s.p, s.g),
    best = bestGas(m, t),
    o2 = s.g === 'o2',
    r = s.v / goodSpeed(m, t, p, s.g),
    fe = (f - b.f) / (1 + t * 0.12),
    af = Math.abs(fe),
    q = s.bar / b.bar,
    off = Math.hypot(h.off[0], h.off[1]),
    notes: Note[] = [];
  let score = 100,
    dross = 0.03,
    ox = o2 && m === 'steel' ? 0.15 : 0,
    heat = clamp((0.8 - r) * 1.25);
  const hit = (loss: number, bad: 1 | 2, text: string, fix: string, card: string) => {
    score -= loss;
    notes.push({ bad, text, fix, card });
  };
  // --- прорезает ли вообще
  const scrape = off > h.d * 0.45,
    starve = o2 ? q < 0.35 : q < 0.3,
    cold = m !== 'steel' && FUSION[m].leak * t >= p * 0.9,
    through = !scrape && !starve && !cold && r * (1 + 0.05 * fe * fe) <= 1.35;
  if (!through) {
    const why: [string, string, string] = scrape
      ? ['Луч задевает сопло: до листа почти ничего не доходит.', 'Отцентруйте луч по скотчу.', 'centering']
      : starve
        ? ['Газа почти нет: расплав остался в щели и застыл.', `Поднимите давление примерно до ${num(b.bar)} бар.`, 'dross']
        : cold
          ? [
              'Тепло утекает в лист быстрее, чем приходит. Шов только оплавлен.',
              FUSION[m].leak * t >= LIMITS.p[1] * 0.9
                ? 'Шести киловатт мало для такого листа. Возьмите тоньше.'
                : 'Добавьте мощность, скорость тут не поможет.',
              'power',
            ]
          : af > 1.8 && r <= 1.35
            ? ['Луч размыт и не дошёл до низа листа.', fixFocus(fe, b.f), 'focus']
            : h.glass > 0.45 && s.v / goodSpeed(m, t, s.p, s.g) <= 1.3
              ? ['Луч не прошёл насквозь: часть мощности съело грязное стекло.', 'Замените защитное стекло.', 'glass']
              : [
                  'Луч не прошёл насквозь, искры летят вверх.',
                  `Снизьте скорость примерно до ${num(goodSpeed(m, t, p, s.g))} м/мин.`,
                  'speed',
                ];
    notes.push({ bad: 2, text: why[0], fix: why[1], card: why[2] });
  }
  // --- скорость и мощность
  const weak = s.v / goodSpeed(m, t, s.p, s.g) <= 1.1;
  if (through && r > 1.1)
    hit(
      (r - 1.05) * 150,
      r > 1.22 ? 2 : 1,
      'Штрихи загнуты назад: низ реза не успевает за верхом.',
      weak
        ? 'Скорость верная, но грязное стекло забирает мощность. Начните с него.'
        : `Скорость выше нормы. Попробуйте около ${num(b.v)} м/мин.`,
      weak ? 'glass' : 'striations',
    );
  if (r < 0.8)
    hit(
      Math.min(60, 4 + (0.8 - r) * 95),
      r < 0.5 ? 2 : 1,
      r < 0.5 ? 'Кромка пережжена, углы оплыли.' : 'Кромка перегрета, рез шире обычного.',
      `Поднимите скорость примерно до ${num(b.v)} м/мин или убавьте мощность.`,
      'heat-zone',
    );
  const over = o2 && m === 'steel' ? s.p - (2.8 + 0.35 * t) : 0;
  if (over > 0) {
    heat = clamp(heat + over * 0.08);
    if (over > 0.8)
      hit(over * 4, 1, 'Мощности с избытком: острые углы подгорают.', 'С кислородом сталь горит сама. Убавьте мощность.', 'power');
  }
  // --- плавление на грани возможного: лист уводит тепла почти столько же, сколько приносит луч
  const crawl = goodSpeed(m, t, p, s.g);
  if (through && !(o2 && m === 'steel') && crawl < 1.2) {
    dross += (1.2 - crawl) * 0.4;
    hit(
      8 + (1.2 - crawl) * 22,
      1,
      'Мощности впритык: расплав густеет, не долетев до низа.',
      `Для этого листа нужно около ${num(goodPower(m, t))} кВт.`,
      'power',
    );
  }
  // --- фокус
  if (af > 0.45) {
    const lens = h.glass > 0.25 && Math.abs(s.f - b.f) / (1 + t * 0.12) <= 0.45;
    dross += af * 0.3;
    hit(
      Math.min(45, 2 + af * 13),
      af > 1.6 ? 2 : 1,
      lens
        ? 'Фокус уполз вверх: грязное стекло греется и работает как лишняя линза.'
        : fe > 0
          ? 'Фокус слишком высоко: рез сверху широкий, снизу висит грат.'
          : 'Фокус слишком низко: верхняя кромка грубая, пятно на листе размыто.',
      lens ? 'Замените стекло, настройку фокуса не трогайте.' : fixFocus(fe, b.f),
      lens ? 'glass' : 'focus',
    );
  }
  // --- газ
  if (s.g !== best) {
    if (o2) {
      ox = 1;
      if (m === 'steel')
        hit(12, 1, 'Тонкая сталь в кислороде горит быстрее, чем едет луч: кромка чёрная.', 'Для тонкого листа возьмите азот.', 'nitrogen');
      else
        hit(
          m === 'copper' ? 18 : 28,
          m === 'copper' ? 1 : 2,
          m === 'inox' ? 'Кромка почернела: хром выгорел, теперь она заржавеет.' : 'Кромка окислилась и стала рыхлой.',
          'Смените кислород на азот: он не вступает в реакцию.',
          m === 'inox' ? 'inox' : 'nitrogen',
        );
    } else if (s.g === 'air') {
      ox = m === 'steel' ? 0.4 : 0.55;
      dross += 0.08 + t * 0.015;
      hit(
        m === 'steel' ? 6 + t * 2 : 12 + t,
        1,
        m === 'inox' ? 'Кромка пожелтела: в воздухе пятая часть кислорода.' : 'Кромка матовая, с мелким гратом: в воздухе есть кислород.',
        best === 'o2' ? 'Для толстой стали возьмите кислород.' : 'Нужна светлая кромка? Возьмите азот.',
        'air-cut',
      );
    } else {
      dross += t * 0.035;
      hit(
        4 + t * 2,
        1,
        'Азот режет и сталь, но густой расплав застывает снизу бородкой.',
        'Толстой стали помогает кислород: он сам греет рез.',
        'oxygen',
      );
    }
  }
  // --- давление
  if (o2 && q > 1.4) {
    const x = Math.min(2, q - 1.4);
    heat = clamp(heat + 0.2 + x * 0.3);
    ox = clamp(ox + 0.2 + x * 0.3);
    hit(
      12 + x * 16,
      q > 2 ? 2 : 1,
      'Пережог: кислорода много, сталь горит шире луча, в кромке вырывы.',
      `Убавьте давление до ${num(b.bar)} бар.`,
      'oxygen',
    );
  } else if (q < 0.8) {
    const x = 0.8 - q;
    dross += 0.18 + x * 1.1;
    hit(
      8 + x * 75,
      q < 0.6 ? 2 : 1,
      o2 ? 'Кислорода мало: шлак не вытекает и липнет снизу.' : 'Газ дует слабо: расплав не вылетел и повис снизу каплями.',
      `Поднимите давление до ${num(b.bar)} бар.`,
      'dross',
    );
  } else if (!o2 && q > 1.3)
    hit(
      5 + (q - 1.3) * 20,
      1,
      'Газ бьёт слишком сильно: струя завихряется, кромка рябит, азот улетает зря.',
      `Хватит ${num(b.bar)} бар.`,
      s.g === 'n2' ? 'nitrogen' : 'air-cut',
    );
  // --- голова
  if (h.glass > 0.12)
    hit(
      h.glass * 14,
      h.glass > 0.5 ? 2 : 1,
      `Стекло в пятнах: до листа доходит ${Math.round((1 - 0.3 * h.glass) * 100)} % мощности.`,
      'Откройте кассету головы и замените защитное стекло.',
      'glass',
    );
  if (off > 0.06 && !scrape)
    hit(
      Math.min(38, 5 + (off - 0.06) * 130),
      off > 0.18 ? 2 : 1,
      'Грат висит только с одной стороны: луч идёт не через середину сопла.',
      'Отцентруйте луч по отпечатку на скотче.',
      'centering',
    );
  if (h.kind !== want.kind) {
    dross += 0.12;
    hit(
      13,
      1,
      o2 ? 'Одинарное сопло даёт кислороду сквозить: штрихи неровные.' : 'Двойное сопло душит азот: струя у листа слишком слабая.',
      o2 ? 'Для кислорода поставьте двойное сопло.' : 'Для азота поставьте одинарное сопло.',
      'nozzle',
    );
  }
  const dn = D.indexOf(h.d) - D.indexOf(want.d);
  if (dn) {
    if (dn < 0) dross += -dn * 0.12;
    hit(
      Math.abs(dn) * (dn < 0 ? 9 : 7),
      1,
      dn < 0 ? 'Сопло узкое: газа не хватает на всю толщину.' : 'Сопло велико: струя расплылась, газ уходит мимо щели.',
      `Поставьте сопло ${num(want.d)} мм.`,
      'nozzle',
    );
  }
  // --- отражение
  const ref = reflectRisk(m, t, s.p);
  if (ref > 0.5)
    hit(
      6 + (ref - 0.5) * 30,
      ref > 0.75 ? 2 : 1,
      'Лист блестит в ответ: часть луча вернулась в голову, прожиг идёт рывками.',
      `Добавьте мощность: этому металлу нужно около ${num(goodPower(m, t))} кВт.`,
      'reflect',
    );

  // непрорезанный лист: первая причина уже названа, повторы той же темы убираем
  if (!through) for (let i = notes.length - 1; i > 0; i--) if (notes[i].card === notes[0].card) notes.splice(i, 1);
  score = through ? Math.round(clamp(score, 12, 100)) : 0;
  if (!notes.length)
    notes.push(
      o2
        ? {
            bad: 0,
            text: 'Кромка ровная, с тонкой серой плёнкой оксида. Так и должно быть.',
            fix: 'Можно резать лист.',
            card: 'striations',
          }
        : { bad: 0, text: 'Кромка светлая и ровная, грата нет.', fix: 'Можно резать лист.', card: 'cut-zone' },
    );
  notes.sort((x, y) => y.bad - x.bad);
  const side = Math.abs(h.off[0]) >= Math.abs(h.off[1]) ? h.off[0] : h.off[1],
    skew = off > 0.06 ? Math.sign(side) * clamp(off / 0.3) : 0,
    lag = clamp(0.06 + (r - 0.95) * 1.7);
  return {
    score,
    stars: stars(score),
    through,
    notes,
    lag,
    heat,
    dross: clamp(dross + Math.abs(skew) * 0.35 + (through ? Math.max(0, r - 1.1) : 0.6)),
    ox: clamp(ox + (ox ? heat * 0.2 : 0)),
    skew,
    focus: fe,
    kerf: nominalKerf(m, t, s.g) * (1 + 0.14 * Math.max(0, af - 0.3)) + heat * 0.12,
    taper: (o2 ? 0.02 : 0.03) + t * 0.008 * (1 + af * 0.6 + lag),
  };
}
const num = (x: number) => (Math.round(x * 10) / 10).toString().replace('.', ',');
const fixFocus = (fe: number, f: number) =>
  `${fe > 0 ? 'Опустите' : 'Поднимите'} фокус, для этого листа нужно ${f > 0 ? '+' : ''}${num(f).replace('-', '−')} мм.`;

/** Время прожига, с: тонкий лист мгновенно, толстая сталь в кислороде ступенями. */
export const pierceTime = (m: MatId, t: number) => (bestGas(m, t) === 'o2' ? 0.2 + t * 0.15 : 0.1 + t * 0.08);

/** Разбор программы раскроя: польза, время, риски. use — доля металла деталей в полосе листа, которую занял раскрой (остаток листа
 * возвращается на склад), поэтому на неё влияет зазор. */
export function camReport(shape: Shape, items: Item[], cam: Cam, m: MatId, t: number, cutLen: number): CamReport {
  const b = bbox(shape.outline),
    n = items.length,
    size = (b.w + b.h) / 2,
    right = items.reduce((x, i) => Math.max(x, i.x), -Infinity) + b.x1 + SHEET.w / 2 + 0.035,
    use = n ? clamp((metal(shape) * n) / (Math.min(SHEET.w, right) * SHEET.h)) : 0,
    small = clamp((0.36 - size) / 0.18),
    minGap = Math.max(5, t),
    pierces = n * (shape.holes.length + 1),
    notes: Note[] = [];
  // мелкая вырезанная деталь проваливается углом между ламелями; тонкую ещё и сдувает газом
  const loose = clamp(0.08 + 0.75 * small + (t <= 1 ? 0.1 : 0) + (cam.order === 'spread' ? 0.08 : 0)),
    tip = loose * [1, 0.3, 0.12][cam.joints];
  // тепло копится, если соседние детали режут подряд; хуже всего толстый лист, горящий кислород и узкая полоска между деталями
  const thick = clamp(0.35 + t * 0.055 + (m === 'inox' ? 0.12 : bestGas(m, t) === 'o2' ? 0.2 : 0)),
    tight = clamp((minGap - cam.gap) / minGap),
    hot = clamp({ row: 0.68, snake: 0.5, spread: 0.12 }[cam.order] * thick + tight * 0.6);
  if (cam.gap < minGap)
    notes.push({
      bad: tight > 0.4 ? 2 : 1,
      text: `Зазор ${num(cam.gap)} мм ${t > 5 ? 'меньше толщины листа' : 'слишком узкий'}: полоска между деталями перегреется и поведёт.`,
      fix: `Сделайте не меньше ${num(minGap)} мм.`,
      card: 'nesting',
    });
  else if (cam.gap > minGap * 3 && cam.gap > 20)
    notes.push({
      bad: 1,
      text: 'Зазоры широкие: платите за металл, который уйдёт в лом.',
      fix: `Для этого листа хватит ${num(Math.max(8, minGap * 1.2))} мм.`,
      card: 'nesting',
    });
  if (tip > 0.45)
    notes.push({
      bad: tip > 0.7 ? 2 : 1,
      text: 'Деталь мелкая: вырезанная, она встанет углом между ламелями, и голова её зацепит.',
      fix: 'Оставьте перемычку: деталь удержится в листе.',
      card: 'joints',
    });
  else if (cam.joints && loose < 0.3)
    notes.push({
      bad: 1,
      text: 'Деталь большая и лежит сама. Следы перемычек придётся зачищать.',
      fix: 'Перемычки можно убрать.',
      card: 'joints',
    });
  if (hot > 0.45 && tight <= 0)
    notes.push({
      bad: 1,
      text: 'Соседние детали режутся подряд, тепло копится в одном месте.',
      fix: 'Выберите порядок вразброс.',
      card: 'cut-order',
    });
  const comp = nominalKerf(m, t) / 2;
  if (Math.abs(cam.comp - comp) > 0.03)
    notes.push({
      bad: Math.abs(cam.comp - comp) > 0.08 ? 2 : 1,
      text:
        cam.comp < comp
          ? `Поправка мала: деталь выйдет меньше чертежа на ${mm(2 * (comp - cam.comp))} мм.`
          : `Поправка велика: деталь выйдет больше чертежа на ${mm(2 * (cam.comp - comp))} мм.`,
      fix: `Рез здесь шириной около ${mm(comp * 2)} мм, луч ведут на половину в сторону: ${mm(comp)} мм.`,
      card: 'kerf',
    });
  if (!notes.length)
    notes.push({
      bad: 0,
      text: 'Раскладка спокойная: металл не пропадает, детали лежат надёжно.',
      fix: 'Можно отправлять на станок.',
      card: 'nesting',
    });
  notes.sort((x, y) => y.bad - x.bad);
  const jumps = pierces * (cam.order === 'spread' ? 1.1 : cam.order === 'row' ? 0.7 : 0.6);
  return {
    use,
    cutLen,
    pierces,
    time: (cutLen / ideal(m, t).v) * 60 + pierces * pierceTime(m, t) + jumps + n * cam.joints * 0.4,
    tip,
    hot,
    notes,
  };
}
const mm = (x: number) => x.toFixed(2).replace('.', ',');
export { GASES, MATERIALS };
