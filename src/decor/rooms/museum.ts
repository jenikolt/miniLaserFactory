// Музей разрезов: латунные таблички на передней кромке подставок.
import type { Ctx, ExhibitId, Part } from '../../core/types';
import { EXHIBIT_AT } from '../../core/layout';
import { STAND_SIZE } from '../../world/museum';
import { Room } from './base';
import { inMM, rect, text } from './draw';

const NAMES: Record<ExhibitId, [string, string]> = {
  source: ['ЛАЗЕРНЫЙ ИСТОЧНИК', 'Здесь рождается луч: диоды светят в волокно, волокно лазерит'],
  head: ['РЕЖУЩАЯ ГОЛОВА', 'Макет 6:1. Линзы собирают луч в точку, сопло подаёт газ'],
  cut: ['ЗОНА РЕЗА', 'Увеличено в 50 раз. Луч плавит металл, газ выдувает расплав'],
  motion: ['ПОРТАЛ И ДАТЧИК ВЫСОТЫ', 'Шестерня бежит по рейке, сопло держит зазор над листом'],
};
export function createMuseum(ctx: Ctx): Part {
  const r = new Room(ctx, 'exhibit');
  for (const id of Object.keys(NAMES) as ExhibitId[]) {
    const [x, y] = EXHIBIT_AT[id],
      round = id === 'head',
      w = round ? 1.05 : 1.5,
      h = 0.19,
      // пюпитр у переднего края крышки, наклонён к зрителю
      k = new Room(ctx, r.group([x, y, STAND_SIZE[id][1] / 2 - (round ? 0.24 : 0.17)], [-0.95, 0, 0]));
    k.box('brass', [w, h, 0.022], [0, -0.03, 0.011], { r: 0.008 });
    for (const s of [-1, 1]) {
      k.box('woodDark', [0.05, h * 0.8, 0.07], [s * w * 0.36, -0.03, -0.035], { r: 0.008 });
      for (const q of [0.022, h - 0.022])
        k.ball('chrome', 0.008, [s * (w / 2 - 0.02), q - 0.03, 0.022], 8, { squash: [1, 1, 0.5], cast: false });
    }
    k.sign(
      w - 0.075,
      h - 0.02,
      inMM((w - 0.08) * 1000, 170, (c, a, b) => {
        const g = c.createLinearGradient(0, 0, a, b);
        g.addColorStop(0, '#e2bd68');
        g.addColorStop(0.5, '#f0d48c');
        g.addColorStop(1, '#d3a950');
        c.fillStyle = g;
        c.fillRect(0, 0, a, b);
        rect(c, 6, 6, a - 12, b - 12, null, 6, 'rgba(74,47,27,.55)', 3);
        text(c, NAMES[id][0], a / 2, 88, { size: 82, color: '#3b2614', weight: 800, align: 'center', max: a - 60, space: 0.04 });
        text(c, NAMES[id][1], a / 2, 142, { size: 40, color: '#4a2f1b', weight: 700, align: 'center', max: a - 50 });
      }),
      [0, h / 2 - 0.03, 0.0232],
      undefined,
      { ppm: Math.min(700, 1000 / w) },
    );
  }
  return {};
}
