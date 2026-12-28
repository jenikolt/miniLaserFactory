import type { Game, StepView } from '../flow';
import type { HeadState, Pt } from '../schema';
import { bestNozzle } from '../sim';
import { STEP_TEXT } from '../texts';
import type { HeadTab as Tab } from './advice';
import { btn, el, fmt } from '../../ui/dom';
import { glassPad, tapeView } from '../../ui/draw';
import { seg, slider, text } from '../../ui/kit';
const GLASS_PRICE = 900;
/** Режущая голова: сопло, защитное стекло, центровка луча по скотчу. Слева в разрезе видно, что меняется. */
export function headStep(g: Game): StepView {
  const { ctx, ui, save, order } = g,
    head = save.head;
  // с пробы сюда приходят чинить что-то одно: открываем сразу нужную вкладку
  const back = g.run.loaded;
  let tab: Tab = g.headTab ?? 'nozzle',
    mark: Pt | null = null,
    nozzleSeen = false,
    k = 0,
    beam = 0;
  g.headTab = null;
  void g.go('xHead');
  const want = bestNozzle(order.mat, order.t),
    fits = () => head.d === want.d && head.kind === want.kind,
    centered = () => Math.hypot(...head.off) <= 0.06,
    done: Record<Tab, () => boolean> = {
      nozzle: () => nozzleSeen && fits(),
      glass: () => head.glass < 0.12,
      center: () => !!mark && centered(),
    };
  const show = () =>
    ctx.process.exhibits.head({ explode: k, part: { nozzle: 5, glass: 3, center: null }[tab], f: 0, head, beam: beam > 0 });
  const tabs = () => {
    const s = seg<Tab>(
      'Что проверить',
      [
        ['nozzle', 'Сопло'],
        ['glass', 'Стекло'],
        ['center', 'Центровка'],
      ],
      tab,
      v => {
        tab = v;
        ctx.audio.play('tick');
        draw();
      },
      'tabs',
    );
    (['nozzle', 'glass', 'center'] as Tab[]).forEach((t, i) => s.el.children[i].classList.toggle('ok', done[t]()));
    return s.el;
  };
  const body: Record<Tab, () => (Node | false)[]> = {
    nozzle: () => {
      nozzleSeen = true;
      const set = (h: Partial<HeadState>) => {
        Object.assign(head, h);
        ctx.audio.play('nozzle');
        // новое сопло садится чуть иначе: центровку надо проверить
        head.off = [Math.round((head.off[0] + 0.12) * 100) / 100, Math.round((head.off[1] - 0.08) * 100) / 100];
        mark = null;
        g.persist();
        show();
        draw();
      };
      return [
        text(
          `Режем: ${g.matName.toLowerCase()}. ${want.kind === 'double' ? 'Кислороду нужно двойное сопло: внешняя струя прикрывает внутреннюю.' : 'Азоту нужно одинарное сопло и сильная прямая струя.'}`,
        ),
        text('Конструкция', 'lab'),
        seg(
          'Конструкция сопла',
          [
            ['single', 'Одинарное'],
            ['double', 'Двойное'],
          ],
          head.kind,
          v => set({ kind: v as HeadState['kind'] }),
        ).el,
        text('Отверстие, мм', 'lab'),
        seg(
          'Отверстие сопла',
          [
            [1, '1,0'],
            [1.5, '1,5'],
            [2, '2,0'],
            [3, '3,0'],
          ],
          head.d,
          v => set({ d: v as HeadState['d'] }),
        ).el,
        text(
          fits()
            ? 'Подходит для этого листа.'
            : head.kind !== want.kind
              ? 'Конструкция не под тот газ.'
              : head.d > want.d
                ? 'Широковато: газ уйдёт впустую.'
                : 'Узковато: газа не хватит, чтобы выдуть расплав.',
          'msg',
        ),
        btn('Как выбирают сопло', () => ui.card('nozzle'), 'link'),
      ];
    },
    glass: () => {
      const m = text('', 'msg'),
        say = () =>
          (m.textContent =
            head.glass < 0.12
              ? 'Чисто. Луч проходит без потерь.'
              : head.glass > 0.55
                ? 'Нагар въелся. Такое стекло меняют.'
                : `Загрязнение ${fmt(head.glass * 100)} %. Протрите пятна салфеткой.`);
      const fresh = btn(
        `Поставить новое стекло, ${fmt(GLASS_PRICE)} ₽`,
        () => {
          head.glass = 0;
          g.spend('Защитное стекло', GLASS_PRICE);
          ctx.audio.play('nozzle');
          show();
          draw();
        },
        'ghost',
      );
      // новое стекло второй раз не продают
      fresh.disabled = head.glass === 0;
      say();
      return [
        text('Стекло прикрывает линзы от брызг. Пятно греется под лучом, и фокус уплывает.'),
        m,
        glassPad(head.glass, left => {
          head.glass = left;
          if (Math.random() < 0.12) ctx.audio.play('glassWipe', { gain: 0.6 });
          say();
          show();
          refresh();
        }),
        fresh,
      ];
    },
    center: () => {
      const knob = (i: 0 | 1, name: string) =>
        slider({
          name,
          unit: 'мм',
          min: -0.4,
          max: 0.4,
          step: 0.02,
          value: knobs[i],
          show: v => (v > 0 ? '+' : '') + fmt(v, 2),
          on: v => {
            head.off[i] = Math.round((head.off[i] + v - knobs[i]) * 100) / 100;
            knobs[i] = v;
            show();
          },
          done: () => g.persist(),
        }).el;
      return [
        text('На сопло клеят скотч и дают короткий импульс. Точка должна попасть в самую середину кольца.'),
        btn(
          'Импульс на скотч',
          () => {
            ctx.audio.play('laserTap');
            mark = [...head.off] as Pt;
            beam = 0.6;
            show();
            draw();
          },
          'ghost',
        ),
        tapeView(mark, head.d),
        text(!mark ? 'Скотч чистый.' : centered() ? 'Точно по центру.' : 'Мимо центра. Подкрутите винты и дайте ещё импульс.', 'msg'),
        knob(0, 'Винт X'),
        knob(1, 'Винт Y'),
      ];
    },
  };
  const knobs: Pt = [0, 0];
  let foot: HTMLElement;
  const all = () => (Object.keys(done) as Tab[]).every(t => done[t]());
  /** Обновить только шапку и низ: поле со стеклом под пальцем пересоздавать нельзя. */
  const refresh = () => {
    document
      .querySelectorAll('.tabs button')
      .forEach((b, i) => b.classList.toggle('ok', done[(['nozzle', 'glass', 'center'] as Tab[])[i]]()));
    foot.className = all() ? 'main' : 'ghost';
    foot.textContent = back ? 'Вернуться к пробе' : all() ? 'Голова готова' : 'Оставить как есть';
  };
  const draw = () => {
    foot = btn('', () => {
      const fine = all();
      g.persist();
      g.open(back ? 'trial' : 'load');
      if (!fine && !back) ui.say('Ну, посмотрим на пробе, что выйдет.');
    });
    ui.panel({
      title: 'Режущая голова',
      step: g.index('head'),
      body: [tab === 'glass' ? null : text(STEP_TEXT.head.lead, 'dim'), tabs(), ...body[tab]()],
      foot: [foot],
    });
    refresh();
  };
  draw();
  show();
  return {
    update(dt) {
      const to = tab === 'center' ? 0 : 0.75;
      if (Math.abs(to - k) > 0.002 || beam > 0) {
        k += (to - k) * Math.min(1, dt * 3);
        beam = Math.max(0, beam - dt);
        show();
      }
    },
  };
}
