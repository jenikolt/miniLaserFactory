// Экран пульта: рисуется на холсте не чаще 6 раз в секунду.
import * as THREE from 'three';
import type { Screen } from '../core/types';
import { SHEET } from '../core/layout';
const W = 1024,
  H = 578,
  F = '"Sofia Sans Condensed", "Arial Narrow", sans-serif',
  INK = { bg: '#0d2420', bar: '#173a33', line: '#2d5b50', dim: '#7fae9c', text: '#e4f1ea', hot: '#f0bf3a', ok: '#5cc27a', head: '#ff6a45' };
export class ConsoleScreen {
  readonly tex: THREE.CanvasTexture;
  readonly mat: THREE.MeshBasicMaterial;
  private x: CanvasRenderingContext2D;
  private s: Screen = { on: false };
  private dirty = true;
  private wait = 0;
  private lit = false;
  private blink = 0;
  constructor() {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    this.x = c.getContext('2d')!;
    this.tex = new THREE.CanvasTexture(c);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 8;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, name: 'console-screen' });
  }
  set(s: Screen) {
    this.s = s;
    this.dirty = true;
  }
  get on() {
    return this.s.on;
  }
  /** Экран никому не виден: перерисуется в первом же кадре после возвращения. */
  rest() {
    this.wait = 0;
    this.dirty = true;
  }
  update(dt: number, power: number) {
    const lit = power > 0.55;
    if (lit !== this.lit) {
      this.lit = lit;
      this.dirty = true;
    }
    this.wait -= dt;
    this.blink += dt;
    if (this.blink > 0.6 && this.lit && this.s.on) this.dirty = true;
    if (!this.dirty || this.wait > 0) return;
    this.wait = 1 / 6;
    this.dirty = false;
    if (this.blink > 1.2) this.blink = 0;
    this.draw();
    this.tex.needsUpdate = true;
  }
  private text(t: string, x: number, y: number, size: number, color: string, weight = 700, align: CanvasTextAlign = 'left', max?: number) {
    const c = this.x;
    c.font = `${weight} ${size}px ${F}`;
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(t, x, y, max);
  }
  private draw() {
    const c = this.x,
      s = this.s;
    c.fillStyle = '#070d0c';
    c.fillRect(0, 0, W, H);
    if (!this.lit) return;
    if (!s.on) {
      this.text('ЛУЧ-7', W / 2, H / 2 + 20, 90, '#16302a', 800, 'center');
      c.fillStyle = '#d2452c';
      c.beginPath();
      c.arc(W - 46, H - 44, 9, 0, 7);
      c.fill();
      return;
    }
    c.fillStyle = INK.bg;
    c.fillRect(0, 0, W, H);
    // сетка координат, как на настоящей стойке ЧПУ
    c.strokeStyle = '#12302a';
    c.lineWidth = 2;
    c.beginPath();
    for (let x = 32; x < W; x += 64) (c.moveTo(x, 92), c.lineTo(x, H));
    for (let y = 124; y < H; y += 64) (c.moveTo(0, y), c.lineTo(W, y));
    c.stroke();
    c.fillStyle = INK.bar;
    c.fillRect(0, 0, W, 92);
    c.fillStyle = INK.hot;
    c.fillRect(0, 88, W, 5);
    this.text(s.title, 30, 63, 58, INK.hot, 800, 'left', 560);
    if (s.right) this.text(s.right, W - 74, 60, 42, INK.text, 600, 'right', 380);
    c.fillStyle = this.blink < 0.6 ? INK.ok : '#2a5c40';
    c.beginPath();
    c.arc(W - 38, 46, 13, 0, 7);
    c.fill();
    const foot = s.k !== undefined;
    if ('part' in s) this.nest(s, foot);
    else
      (s.lines ?? []).forEach((t, i) =>
        this.text(t, 34, 176 + i * 78, i ? 54 : 64, i ? '#bfdccf' : '#ffffff', i ? 600 : 700, 'left', W - 68),
      );
    if (foot) {
      const k = Math.min(1, Math.max(0, s.k!));
      c.fillStyle = '#1f4a40';
      c.fillRect(30, H - 48, W - 190, 22);
      c.fillStyle = INK.hot;
      c.fillRect(30, H - 48, (W - 190) * k, 22);
      this.text(Math.round(k * 100) + '%', W - 30, H - 22, 46, INK.text, 700, 'right');
    }
  }
  private nest(s: Extract<Screen, { items: unknown }>, foot: boolean) {
    const c = this.x,
      top = 112,
      bot = H - (foot ? 70 : 24),
      // купон маленький: одна деталь около нуля показывается крупно
      one = s.items.length === 1,
      w = one ? 0.62 : SHEET.w,
      h = one ? 0.44 : SHEET.h,
      q = Math.min((W - 60) / w, (bot - top) / h),
      ox = W / 2 - (one ? s.items[0].x * q : 0),
      oy = (top + bot) / 2 + (one ? s.items[0].y * q : 0);
    c.fillStyle = '#14332c';
    c.strokeStyle = '#4b8272';
    c.lineWidth = 4;
    c.fillRect(W / 2 - (w * q) / 2, (top + bot) / 2 - (h * q) / 2, w * q, h * q);
    c.strokeRect(W / 2 - (w * q) / 2, (top + bot) / 2 - (h * q) / 2, w * q, h * q);
    c.lineJoin = 'round';
    s.items.forEach((it, i) => {
      c.beginPath();
      for (const ring of [s.part.outline, ...s.part.holes]) {
        ring.forEach(([a, b], n) => {
          const x = ox + (a + it.x) * q,
            y = oy - (b + it.y) * q;
          n ? c.lineTo(x, y) : c.moveTo(x, y);
        });
        c.closePath();
      }
      if (i < s.done) {
        c.fillStyle = INK.ok;
        c.fill('evenodd');
      } else {
        const now = i === s.done && s.head;
        c.strokeStyle = now ? INK.hot : INK.dim;
        c.lineWidth = now ? 5 : 3;
        c.stroke();
      }
    });
    if (s.head) {
      const x = ox + s.head[0] * q,
        y = oy - s.head[1] * q;
      c.strokeStyle = 'rgba(255,106,69,.45)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x, top);
      c.lineTo(x, bot);
      c.moveTo(30, y);
      c.lineTo(W - 30, y);
      c.stroke();
      c.fillStyle = INK.head;
      c.beginPath();
      c.arc(x, y, 11, 0, 7);
      c.fill();
    }
  }
}
