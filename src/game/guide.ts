// Экскурсия «От розетки до детали»: кадры по порядку из tour.ts.
import type { Game } from './flow';
import { TOUR, CUT_DEMOS } from './tour';
import { CLEAN, evaluate, ideal } from './sim';
import { btn, el } from '../ui/dom';
import { text } from '../ui/kit';
export function openTour(g: Game, close: () => void) {
  const { ctx, ui } = g,
    { env, process, entities } = ctx,
    was = env.powerTo;
  g.pause();
  env.powerTo = 1;
  entities.utility.chiller(true);
  entities.utility.filter(true);
  entities.utility.source(true);
  let i = 0,
    j = 0;
  const end = () => {
    env.powerTo = was;
    for (const k of ['chiller', 'filter', 'source'] as const) entities.utility[k](g.save.on.includes(k));
    g.save.tour = true;
    g.persist();
    close();
  };
  const show = () => {
    const s = TOUR[i],
      f = s.frames[j],
      X = process.exhibits,
      k = f.k ?? 0.8,
      part = f.part ?? null;
    if (s.pose === 'xSource') X.source({ k, stage: part });
    if (s.pose === 'xHead') X.head({ explode: k, part, f: 0, head: CLEAN, beam: true });
    if (s.pose === 'xMotion') X.motion({ k, part });
    if (s.pose === 'xCut') {
      const d = CUT_DEMOS[f.demo ?? 0] ?? { mat: 'steel' as const, t: 6, set: ideal('steel', 6) };
      X.cut({ set: d.set, mat: d.mat, t: d.t, result: evaluate(d.mat, d.t, d.set), head: CLEAN, run: true });
    }
    if (ctx.rig.pose !== s.pose) void ctx.rig.go(s.pose);
    const last = i === TOUR.length - 1 && j === s.frames.length - 1;
    ui.panel({
      title: s.title,
      head: `Экскурсия, ${i + 1} из ${TOUR.length}`,
      body: [
        text(f.text),
        s.card ? btn('Подробнее', () => ui.card(s.card!), 'link') : null,
        el('p', 'dim', s.frames.length > 1 ? `Кадр ${j + 1} из ${s.frames.length}` : ''),
      ],
      foot: [
        i + j > 0 ? btn('Назад', back, 'ghost') : btn('Пропустить', end, 'ghost'),
        btn(last ? 'К работе' : 'Дальше', () => (last ? end() : next())),
      ],
    });
  };
  const next = () => {
      ctx.audio.play('paper');
      if (++j >= TOUR[i].frames.length) {
        i++;
        j = 0;
      }
      show();
    },
    back = () => {
      if (--j < 0) {
        i--;
        j = TOUR[i].frames.length - 1;
      }
      show();
    };
  if (!TOUR.length) return end();
  show();
  return end;
}
