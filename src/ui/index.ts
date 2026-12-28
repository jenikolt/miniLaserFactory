import * as THREE from 'three';
import type { Ctx, UI } from '../core/types';
import type { Stage } from '../core/stage';
import type { Rig } from '../core/rig';
import { STEPS } from '../game/texts';
import { $, btn, el, fmt, html } from './dom';
import { ICON } from './icons';
import { openCard } from './journal';
export interface PanelSpec {
  title: string;
  body: (Node | null | false | undefined)[];
  foot?: (HTMLElement | null | false | undefined)[];
  /** Номер шага смены; null — вне смены (экскурсия, разрезы). */
  step?: number | null;
  /** Надпись в шапке вне смены. */
  head?: string;
}
export interface ModalSpec {
  title: string;
  body: Node[];
  wide?: boolean;
  onClose?(): void;
}
export interface UIRoot extends UI {
  started: boolean;
  /** Что умеет игра: заполняет src/game. */
  hooks: {
    start(): void;
    tour(): void;
    back(): void;
    key(code: string): void;
    nav: Record<'home' | 'xray' | 'journal' | 'night' | 'mute' | 'menu', () => void>;
    steps(): void;
    ticket(): void;
  };
  /** Реплика прошлого шага быстро гаснет. */
  hush(): void;
  loading(k: number): void;
  ready(): void;
  start(): void;
  tip(text: string | null, x?: number, y?: number): void;
  update(dt: number): void;
  panel(p: PanelSpec): void;
  /** Заблокировать кнопки на время анимации (кроме data-live). */
  busy(on: boolean): void;
  openModal(m: ModalSpec): HTMLElement;
  closeModal(): void;
  ticket(content: Node[] | null): void;
  cash(n: number): void;
  muted(on: boolean): void;
  layout(): void;
}
const NAV: [keyof UIRoot['hooks']['nav'], string, string][] = [
  ['home', 'Весь цех', 'H'],
  ['xray', 'Разрезы: лазер изнутри', 'X'],
  ['journal', 'Энциклопедия цеха', 'J'],
  ['night', 'День или ночь', 'N'],
  ['mute', 'Звук', 'M'],
  ['menu', 'Меню', ''],
];
export function createUI(ctx: Ctx, stage: Stage): UIRoot {
  const nop = () => {},
    panel = $('panel'),
    body = $('body'),
    foot = $('foot'),
    steps = $<HTMLButtonElement>('steps'),
    bubble = $('bubble'),
    tipEl = $('tip'),
    toast = $('toast'),
    cash = el('span', 'cash', '0 ₽');
  cash.id = 'cash';
  const hooks: UIRoot['hooks'] = {
    start: nop,
    tour: nop,
    back: nop,
    key: nop,
    nav: { home: nop, xray: nop, journal: nop, night: nop, mute: nop, menu: nop },
    steps: nop,
    ticket: nop,
  };
  const nav = $('nav'),
    navBtn: Record<string, HTMLButtonElement> = {};
  nav.append(cash);
  for (const [id, label, key] of NAV) {
    const b = html('button', '', ICON[id]) as HTMLButtonElement;
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.title = label + (key ? ` (${key})` : '');
    b.onclick = () => {
      ctx.audio.unlock();
      hooks.nav[id]();
    };
    navBtn[id] = b;
    nav.append(b);
  }
  $('go').onclick = () => {
    ctx.audio.unlock();
    ui.start();
    hooks.start();
  };
  $('tour').onclick = () => {
    ctx.audio.unlock();
    ui.start();
    hooks.tour();
  };
  steps.onclick = () => hooks.steps();
  $('ticket').onclick = () => hooks.ticket();
  $('grip').onclick = () => {
    panel.classList.toggle('min');
    ui.layout();
  };
  let bubT = 0,
    toastT = 0,
    modal: { root: HTMLDialogElement; onClose?(): void } | null = null;
  const v = new THREE.Vector3(),
    dark = new Set<string>(),
    // в проверках затемнение мгновенное; ?qa&fade оставляет настоящую задержку
    quick = ctx.qa && !new URLSearchParams(location.search).has('fade');
  const ui: UIRoot = {
    started: false,
    hooks,
    get modal() {
      return !!modal;
    },
    loading(k) {
      ($('loadbar').firstElementChild as HTMLElement).style.transform = `scaleX(${k})`;
    },
    ready() {
      $('load').hidden = true;
      $('starts').hidden = false;
      document.body.classList.add('ready');
    },
    start() {
      this.started = true;
      document.body.classList.add('started');
      ui.layout();
    },
    tip(text, x = 0, y = 0) {
      tipEl.classList.toggle('show', !!text);
      if (!text) return;
      tipEl.textContent = text;
      tipEl.style.transform = `translate(${Math.min(x + 14, innerWidth - tipEl.offsetWidth - 8)}px,${y + 16}px)`;
    },
    toast(text, ms = 3400) {
      toast.textContent = text;
      toast.classList.add('show');
      toastT = ms / 1000;
    },
    say(text, sec = Math.max(3.4, text.length * 0.075), card) {
      bubble.replaceChildren(el('span', '', text));
      if (card) bubble.append(btn('Подробнее', () => ui.card(card), 'more'));
      bubble.classList.add('show');
      bubT = sec + (card ? 2 : 0);
    },
    hush() {
      bubT = Math.min(bubT, 0.6);
    },
    card(id) {
      openCard(ctx, ui, id);
    },
    fade(on, ms = 400, who = 'game') {
      const f = $('fade');
      on ? dark.add(who) : dark.delete(who);
      f.style.transitionDuration = quick ? '0s' : ms + 'ms';
      f.classList.toggle('on', dark.size > 0);
      return new Promise(ok => (quick ? ok() : setTimeout(ok, ms)));
    },
    update(dt) {
      if (toastT > 0 && (toastT -= dt) <= 0) toast.classList.remove('show');
      if (bubT <= 0) return;
      if ((bubT -= dt) <= 0) return bubble.classList.remove('show');
      v.copy(ctx.entities.operator.at()).project(ctx.camera);
      const f = stage.free,
        w = bubble.offsetWidth / 2 + 8,
        h = bubble.offsetHeight,
        out = ctx.env.studio > 0 || v.z > 1,
        x = out ? f.x + f.w / 2 : (v.x * 0.5 + 0.5) * innerWidth,
        y = out ? f.y + f.h - 24 : (0.5 - v.y * 0.5) * innerHeight;
      bubble.style.transform = `translate(${Math.min(f.x + f.w - w, Math.max(f.x + w, x)).toFixed(1)}px,${Math.min(f.y + f.h - 8, Math.max(f.y + h + 62, y)).toFixed(1)}px) translate(-50%,-100%)`;
    },
    panel(p) {
      panel.hidden = false;
      panel.classList.remove('min');
      const n = p.step ?? null;
      steps.innerHTML =
        n === null
          ? `<b>${p.head ?? ''}</b>`
          : `<b>${STEPS[n].name}</b><span>${n + 1} из ${STEPS.length}</span><i>${STEPS.map((_, i) => `<u class="${i < n ? 'past' : i === n ? 'now' : ''}"></u>`).join('')}</i>`;
      steps.disabled = n === null;
      body.replaceChildren(el('h2', '', p.title), ...(p.body.filter(Boolean) as Node[]));
      foot.replaceChildren(...(p.foot ?? []).filter((q): q is HTMLElement => !!q));
      body.scrollTop = 0;
      ui.layout();
    },
    busy(on) {
      document.body.classList.toggle('busy', on);
      for (const b of panel.querySelectorAll<HTMLButtonElement>('#body button, #body input, #foot button'))
        if (!b.hasAttribute('data-live')) b.toggleAttribute('inert', on);
    },
    openModal(m) {
      ui.closeModal();
      const root = document.createElement('dialog'),
        inner = el('div', 'inner', el('h2', '', m.title), ...m.body),
        x = html('button', 'x', ICON.close) as HTMLButtonElement;
      x.type = 'button';
      x.setAttribute('aria-label', 'Закрыть');
      x.onclick = () => ui.closeModal();
      root.className = m.wide ? 'wide' : '';
      root.append(x, inner);
      root.addEventListener('cancel', e => {
        e.preventDefault();
        ui.closeModal();
      });
      root.addEventListener('pointerdown', e => {
        if (e.target === root) ui.closeModal();
      });
      $('modals').append(root);
      modal = { root, onClose: m.onClose };
      root.showModal();
      ctx.audio.play('open');
      ctx.events.emit('ui', { kind: 'open' });
      return inner;
    },
    closeModal() {
      if (!modal) return;
      const m = modal;
      modal = null;
      m.root.close();
      m.root.remove();
      ctx.audio.play('back');
      ctx.events.emit('ui', { kind: 'close' });
      m.onClose?.();
    },
    ticket(c) {
      const t = $('ticket');
      t.hidden = !c;
      if (c) t.replaceChildren(...c);
    },
    cash(n) {
      cash.textContent = fmt(n) + ' ₽';
    },
    muted(on) {
      navBtn.mute.classList.toggle('offed', on);
      navBtn.mute.setAttribute('aria-pressed', String(on));
    },
    layout() {
      if (document.body.classList.contains('bare')) return;
      const w = innerWidth,
        h = innerHeight,
        r = panel.getBoundingClientRect();
      const f =
        panel.hidden || !ui.started
          ? introFree(w, h)
          : r.width < w * 0.7
            ? { x: 0, y: 0, w: r.left, h }
            : { x: 0, y: 56, w, h: Math.max(140, r.top - 56) };
      Object.assign(stage.free, f);
      (ctx.rig as Rig | undefined)?.reframe();
    },
  };
  // заставка: карточка слева (или снизу на телефоне), макет — в свободной части
  const introFree = (w: number, h: number) => {
    if (ui.started) return { x: 0, y: 56, w, h: h - 56 };
    const c = $('card').getBoundingClientRect();
    return c.width < w * 0.6 ? { x: c.right * 0.8, y: 0, w: w - c.right * 0.8, h } : { x: 0, y: 0, w, h: Math.max(160, c.top) };
  };
  addEventListener('resize', () => ui.layout());
  new ResizeObserver(() => ui.layout()).observe(panel);
  requestAnimationFrame(() => ui.layout());
  return ui;
}
