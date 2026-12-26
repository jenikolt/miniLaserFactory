// Музей разрезов: четыре экспоната с ползунками. Открывается поверх смены и возвращает к ней.
import type { PoseId } from '../core/layout';
import type { Game } from './flow';
import type { CutSet, MatId } from './schema';
import { GASES, LIMITS, MATERIALS, THICK } from './data';
import { CLEAN, evaluate, ideal, nozzleFor, speedRange } from './sim';
import { CUT_DEMOS } from './tour';
import { btn, el, fmt } from '../ui/dom';
import { notes, seg, slider, text } from '../ui/kit';
export type Hall = 'xSource' | 'xHead' | 'xCut' | 'xMotion';
export const HALLS: [Hall, string][] = [
  ['xSource', 'Источник'],
  ['xHead', 'Голова'],
  ['xCut', 'Рез'],
  ['xMotion', 'Привод'],
];
const PARTS: Partial<Record<Hall, [string, string][]>> = {
  xSource: [
    ['Диоды накачки', 'diodes'],
    ['Сумматор', 'fiber'],
    ['Активное волокно', 'beam-birth'],
    ['Выход', 'beam-birth'],
    ['Кабель', 'delivery'],
  ],
  xHead: [
    ['Разъём кабеля', 'delivery'],
    ['Коллиматор', 'focus'],
    ['Фокусирующая линза', 'focus'],
    ['Защитное стекло', 'glass'],
    ['Датчик высоты', 'height'],
    ['Сопло', 'nozzle'],
  ],
  xMotion: [
    ['Рейка и шестерня', 'gantry'],
    ['Направляющая', 'gantry'],
    ['Каретка', 'gantry'],
    ['Датчик высоты', 'height'],
  ],
};
const LEAD: Record<Hall, string> = {
  xSource:
    'Диоды светят в тонкое стеклянное волокно, а оно отдаёт этот свет уже ровным лазерным лучом. Цвета условные: настоящий луч глазу не виден.',
  xHead: 'Голова собирает луч в точку тоньше волоса и подаёт в неё газ.',
  xCut: 'Щель увеличена примерно в 50 раз. Меняйте режим и смотрите на фронт реза.',
  xMotion: 'Портал разгоняется быстрее спортивной машины и всё равно попадает в сотые доли миллиметра.',
};
export function openMuseum(g: Game, hall: Hall, close: () => void) {
  const { ctx, ui } = g,
    X = ctx.process.exhibits;
  g.pause();
  let part: number | null = null,
    k = 0.8,
    f = 0,
    mat: MatId = 'steel',
    t = 6,
    set: CutSet = { ...ideal(mat, t) };
  const head = { ...CLEAN, off: [0, 0] as [number, number] };
  const push = () => {
    if (hall === 'xCut') Object.assign(head, nozzleFor(set.g, t));
    if (hall === 'xSource') X.source({ k, stage: part });
    else if (hall === 'xHead') X.head({ explode: k, part, f, head, beam: true });
    else if (hall === 'xMotion') X.motion({ k, part });
    else X.cut({ set, mat, t, result: evaluate(mat, t, set, head), head, run: true });
  };
  const draw = () => {
    const parts = PARTS[hall];
    ui.panel({
      title: { xSource: 'Волоконный лазер', xHead: 'Режущая голова', xCut: 'Зона реза', xMotion: 'Портал и привод' }[hall],
      head: 'Разрезы',
      body: [
        seg<Hall>('Экспонат', HALLS, hall, h => {
          hall = h;
          part = null;
          k = h === 'xMotion' ? 0.5 : 0.8;
          ctx.audio.play('whoosh');
          void ctx.rig.go(h as PoseId);
          draw();
        }).el,
        text(LEAD[hall]),
        ...(parts
          ? [
              slider({
                name: hall === 'xSource' ? 'Ток накачки' : hall === 'xHead' ? 'Разобрать голову' : 'Скорость',
                unit: '%',
                min: 0,
                max: 100,
                step: 1,
                value: k * 100,
                on: v => ((k = v / 100), push()),
              }).el,
              hall === 'xHead' &&
                slider({
                  name: 'Фокус',
                  unit: 'мм',
                  min: LIMITS.f[0],
                  max: LIMITS.f[1],
                  step: LIMITS.f[2],
                  value: f,
                  show: v => fmt(v, 1),
                  on: v => ((f = v), push()),
                }).el,
              hall === 'xHead' &&
                slider({
                  name: 'Нагар на стекле',
                  unit: '%',
                  min: 0,
                  max: 100,
                  step: 5,
                  value: head.glass * 100,
                  on: v => ((head.glass = v / 100), push()),
                }).el,
              text('Коснитесь названия, чтобы выделить узел', 'lab'),
              el(
                'div',
                'choices two',
                ...parts.map(([name, id], i) => {
                  const b = btn(
                    name,
                    () => {
                      if (part === i) return ui.card(id);
                      part = i;
                      ctx.audio.play('tick');
                      push();
                      draw();
                    },
                    '',
                  );
                  b.setAttribute('aria-pressed', String(part === i));
                  if (part === i) b.append(el('small', 'dim', '  подробнее'));
                  return b;
                }),
              ),
            ]
          : cutBody()),
      ],
      foot: [btn('Вернуться в цех', close)],
    });
    push();
  };
  const cutBody = () => {
    const range = { ...LIMITS, v: speedRange(mat, t) },
      out = el('div'),
      say = () => {
        Object.assign(head, nozzleFor(set.g, t));
        out.replaceChildren(notes(evaluate(mat, t, set, head).notes.slice(0, 3), id => ui.card(id)));
        push();
      },
      num = (id: 'p' | 'v' | 'f' | 'bar', name: string, unit: string, log = false) =>
        slider({
          name,
          unit,
          min: range[id][0],
          max: range[id][1],
          step: range[id][2],
          value: set[id],
          log,
          show: v => fmt(v, 1),
          on: v => ((set[id] = v), say()),
        }).el;
    say();
    return [
      CUT_DEMOS.length > 0 &&
        el(
          'div',
          'choices',
          ...CUT_DEMOS.map(d =>
            btn(
              d.name,
              () => {
                ({ mat, t } = d);
                set = { ...d.set };
                draw();
              },
              '',
            ),
          ),
        ),
      out,
      text('Металл', 'lab'),
      seg(
        'Металл',
        (Object.keys(MATERIALS) as MatId[]).map(m => [m, MATERIALS[m].name] as [MatId, string]),
        mat,
        m => {
          mat = m;
          set = { ...ideal(mat, t) };
          draw();
        },
      ).el,
      seg(
        'Толщина',
        THICK.map(q => [q, q + ' мм'] as [number, string]),
        t,
        q => {
          t = q;
          set = { ...ideal(mat, t) };
          draw();
        },
      ).el,
      seg(
        'Газ',
        (Object.keys(GASES) as CutSet['g'][]).map(q => [q, GASES[q].name] as [CutSet['g'], string]),
        set.g,
        q => {
          set.g = q;
          set.bar = Math.min(GASES[q].bar[1], Math.max(GASES[q].bar[0], set.bar));
          draw();
        },
      ).el,
      num('p', 'Мощность', 'кВт'),
      num('v', 'Скорость', 'м/мин', true),
      num('f', 'Фокус', 'мм'),
      num('bar', 'Давление', 'бар', true),
    ];
  };
  void ctx.rig.go(hall);
  draw();
}
