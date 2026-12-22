// Панель оператора: DOM поверх сцены. Перерисовывается только при смене этапа.
import { MATERIALS, GASES, LIMITS, ORDERS, PARTS, getPart, bbox, sketchToPart } from './logic.js';

const $ = (s, r = document) => r.querySelector(s);
const fmt = (n) => n.toLocaleString('ru-RU');
export const starRow = (n) => `<span class="stars" role="img" aria-label="${n} из 3 звёзд">${[0, 1, 2].map((i) => `<svg viewBox="0 0 20 20" class="${i < n ? 'on' : ''}"><path d="M10 1.8l2.5 5.3 5.7.7-4.2 4 1.1 5.8L10 14.8l-5.1 2.8L6 11.8l-4.2-4 5.7-.7z"/></svg>`).join('')}</span>`;
export function partSVG(shape, cls = '') {
  const b = bbox(shape.outline), p = 0.015, d = [shape.outline, ...shape.holes].map((c) => 'M' + c.map(([x, y]) => `${(x * 100).toFixed(1)} ${(-y * 100).toFixed(1)}`).join('L') + 'Z').join('');
  return `<svg class="${cls}" viewBox="${(b.x0 - p) * 100} ${(-b.y1 - p) * 100} ${(b.w + 2 * p) * 100} ${(b.h + 2 * p) * 100}" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`;
}
const STEPS = [['order', 'Заказ'], ['trial', 'Проба'], ['load', 'Лист'], ['cut', 'Рез'], ['unload', 'Разгрузка']];
const STEP_OF = { off: -1, order: 0, trial: 1, load: 2, ready: 3, cut: 3, unload: 4, scrap: 4, ship: 4, done: 5 };
const vTo = (v) => Math.round(1000 * Math.log(v / LIMITS.v[0]) / Math.log(LIMITS.v[1] / LIMITS.v[0]));
const vFrom = (k) => Math.round(LIMITS.v[0] * Math.pow(LIMITS.v[1] / LIMITS.v[0], k / 1000) * 10) / 10;

export class UI {
  constructor(S, act) {
    this.S = S; this.act = act; this.el = $('#panel'); this.body = $('#body'); this.foot = $('#foot');
    document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) act(b.dataset.act, b.dataset.v); });
    this.body.addEventListener('input', (e) => { const k = e.target.dataset.set; if (!k) return; const v = +e.target.value; S.set[k] = k === 'v' ? vFrom(v) : v; this.#vals(); });
    $('#grip').addEventListener('click', () => { this.el.classList.toggle('min'); act('layout'); });
  }
  toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('show'), 3400); }
  #vals() { const s = this.S.set, w = (id, t) => { const e = $('#' + id); if (e) e.textContent = t; }; w('vp', s.p.toFixed(1)); w('vv', s.v.toFixed(1)); w('vf', (s.f > 0 ? '+' : '') + s.f.toFixed(1)); }
  render() {
    const { S } = this, o = S.order, st = STEP_OF[S.phase]; this.el.classList.remove('min');
    $('#steps').innerHTML = STEPS.map(([, n], i) => `<li class="${i < st ? 'past' : i === st ? 'now' : ''}" ${i === st ? 'aria-current="step"' : ''}>${n}</li>`).join('');
    $('#cash').textContent = fmt(S.save.cash) + ' ₽';
    const t = $('#ticket'); t.hidden = !o || S.phase === 'order'; if (o) t.innerHTML = `${partSVG(S.shape, 'ico')}<span><b>${o.who}</b>${MATERIALS[o.mat].name}, ${o.t} мм · ${o.n} шт.</span>`;
    const [b, f] = this[S.phase](o); this.body.innerHTML = b; this.foot.innerHTML = f; this.body.scrollTop = 0; this.#vals(); this.busy(S.busy);
    if (S.phase === 'trial' && S.trial) this.edge($('#edge'), S.trial); if (S.phase === 'order' && S.own) this.#pad();
  }
  busy(v) { this.foot.querySelectorAll('button:not([data-live])').forEach((b) => (b.disabled = v || b.hasAttribute('data-off'))); this.body.querySelectorAll('[data-lock]').forEach((b) => (b.disabled = v)); }
  btn(a, t, c = 'main', x = '') { return `<button class="${c}" data-act="${a}" ${x}>${t}</button>`; }

  off() { return [`<h2>Смена начинается</h2><p>Станок «ЛУЧ-7» режет металл лазером. Настройте режим на пробном куске, загрузите лист, вырежьте детали и сложите их в ящик.</p><p class="dim">Сцену можно вращать и приближать. Многие предметы в цехе отвечают на касание.</p>`, this.btn('power', 'Включить станок')]; }
  order() {
    const { S } = this;
    if (S.own) {
      const w = S.own; return [`<h2>Свой эскиз</h2><p class="dim">Обведите фигуру одной линией, не отрывая палец.</p><canvas id="pad" width="560" height="360" aria-label="Поле для рисования контура"></canvas><p id="padmsg" class="msg">${w.msg || ''}</p>
        <div class="seg" role="group" aria-label="Материал">${Object.entries(MATERIALS).map(([k, m]) => `<button data-act="ownmat" data-v="${k}" aria-pressed="${w.mat === k}">${m.name}</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="Толщина">${[1, 2, 3, 6, 10].map((t) => `<button data-act="ownt" data-v="${t}" aria-pressed="${w.t === t}">${t} мм</button>`).join('')}</div>`, this.btn('ownback', 'Назад', 'ghost') + this.btn('ownok', 'Взять в работу', 'main', w.shape ? '' : 'data-off')];
    }
    return [`<h2>Выберите заказ</h2><div class="orders">${ORDERS.map((o) => `<button class="card" data-act="pick" data-v="${o.id}">${partSVG(getPart(o.part), 'ico')}<span class="t"><b>${o.who}</b><span>${o.what}</span><small>${MATERIALS[o.mat].name}, ${o.t} мм · ${o.n} шт.</small></span><span class="r"><b>${fmt(o.pay)} ₽</b>${S.save.stars[o.id] != null ? starRow(S.save.stars[o.id]) : ''}</span></button>`).join('')}
      <button class="card own" data-act="own"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg><span class="t"><b>Свой эскиз</b><span>Нарисуйте контур, станок его вырежет</span></span></button></div>`, ''];
  }
  trial(o) {
    const { S } = this, T = S.trial, s = S.set, r = (k, n, u, id, a, b, st, v) => `<label class="sl"><span>${n}</span><output><b id="${id}"></b> ${u}</output><input type="range" data-set="${k}" data-lock min="${a}" max="${b}" step="${st}" value="${v}"></label>`;
    return [`<h2>${MATERIALS[o.mat].full}, ${o.t} мм</h2>
      ${T ? `<div class="res"><canvas id="edge" width="520" height="190" role="img" aria-label="Кромка реза под микроскопом"></canvas><div class="score"><b>${T.score}</b><span>из 100</span>${starRow(T.stars)}</div></div><ul class="notes">${T.notes.map((n) => `<li class="b${n.bad}"><b>${n.text}</b> ${n.fix}</li>`).join('')}</ul>` : '<p>Подберите режим и сделайте пробный рез. Кромка появится под микроскопом.</p>'}
      ${r('p', 'Мощность', 'кВт', 'vp', ...LIMITS.p, s.p)}${r('v', 'Скорость', 'м/мин', 'vv', 0, 1000, 1, vTo(s.v))}${r('f', 'Фокус', 'мм', 'vf', ...LIMITS.f, s.f)}
      <div class="seg" role="group" aria-label="Газ">${Object.entries(GASES).map(([k, n]) => `<button data-act="gas" data-v="${k}" data-lock aria-pressed="${s.g === k}">${n}</button>`).join('')}</div>
      <button class="link" data-act="master" data-lock>${S.save.recipes[o.mat + o.t] ? 'Взять режим из журнала' : 'Спросить мастера'}</button>`,
    this.btn('trial', T ? 'Ещё проба' : 'Пробный рез', T?.score >= 40 ? 'ghost' : 'main') + (T?.score >= 40 ? this.btn('accept', 'Режим готов') : '')];
  }
  load(o) { return [`<h2>Загрузка листа</h2><p>Кран возьмёт лист присосками со стопки «Металл» и положит на стол станка.</p><dl><div><dt>Лист</dt><dd>2600 × 1400 × ${o.t} мм</dd></div><div><dt>Материал</dt><dd>${MATERIALS[o.mat].full}</dd></div></dl>`, this.btn('load', 'Загрузить лист')]; }
  ready() { const { S } = this; return [`<h2>Программа готова</h2>${this.nestSVG()}<dl><div><dt>Деталей</dt><dd>${S.items.length}</dd></div><div><dt>Длина реза</dt><dd>${S.plan.cutLen.toFixed(1)} м</dd></div><div><dt>Качество пробы</dt><dd>${S.trial.score} из 100</dd></div></dl>`, this.btn('cut', 'Начать резку')]; }
  nestSVG() { const { S } = this, d = (it) => [S.shape.outline, ...S.shape.holes].map((c) => 'M' + c.map(([x, y]) => `${((x + it.x) * 100).toFixed(1)} ${(-(y + it.y) * 100).toFixed(1)}`).join('L') + 'Z').join(''); return `<svg class="nest" viewBox="-131 -71 262 142" role="img" aria-label="Раскрой листа"><rect x="-130" y="-70" width="260" height="140"/>${S.items.map((i) => `<path data-n fill-rule="evenodd" d="${d(i)}"/>`).join('')}</svg>`; }
  cut() { const { S } = this; return [`<h2>Идёт резка</h2>${this.nestSVG()}<div class="bar" role="progressbar" aria-label="Готовность"><i id="bar"></i></div><p class="row"><span id="cnt"></span><span id="eta"></span></p>`, `<div class="seg spd" role="group" aria-label="Темп">${[1, 3, 8].map((v) => `<button data-live data-act="speed" data-v="${v}" aria-pressed="${S.speed === v}">×${v}</button>`).join('')}</div>` + this.btn('pause', S.paused ? 'Продолжить' : 'Пауза', S.paused ? 'main' : 'stop', 'data-live')]; }
  progress(k, done, eta) { const b = $('#bar'); if (!b) return; b.style.transform = `scaleX(${k})`; $('#cnt').textContent = `Готово ${done} из ${this.S.items.length}`; $('#eta').textContent = `осталось ${Math.floor(eta / 60)}:${String(Math.ceil(eta % 60) % 60).padStart(2, '0')}`; this.el.querySelectorAll('[data-n]').forEach((p, i) => p.classList.toggle('ok', i < done)); }
  unload() { const { S } = this; return [`<h2>Соберите детали</h2><p>Касайтесь деталей на столе, и они улетят в ящик.</p><p class="big"><b id="left">${S.left}</b> на столе</p>`, this.btn('collect', 'Собрать все')]; }
  scrap() { return ['<h2>Остался каркас</h2><p>Кран снимет его со стола и сбросит в контейнер «Лом».</p>', this.btn('scrap', 'Каркас в лом')]; }
  ship(o) { return [`<h2>Ящик полон</h2><p>${o.n} шт. для заказчика «${o.who}». Рольганг увезёт ящик на отгрузку.</p>`, this.btn('ship', 'Отправить ящик')]; }
  done(o) { const R = this.S.result; return [`<h2>Заказ сдан</h2><div class="sum">${starRow(R.stars)}<b>+${fmt(R.pay)} ₽</b></div><dl><div><dt>Качество кромки</dt><dd>${R.score} из 100</dd></div><div><dt>Пробных резов</dt><dd>${R.trials}</dd></div><div><dt>Сдано заказов</dt><dd>${this.S.save.done}</dd></div></dl><p class="dim">${R.stars < 3 ? 'Для трёх звёзд нужна проба от 90 баллов.' : 'Образец стоит на полке у верстака.'}</p>`, this.btn('next', 'Следующий заказ')]; }

  /** Кромка под микроскопом: наклон штрихов, грат, недорез и нагар зависят от режима. */
  edge(c, T) {
    if (!c) return; const x = c.getContext('2d'), W = c.width, H = c.height, m = MATERIALS[this.S.order.mat], hx = (n) => [n >> 16, (n >> 8) & 255, n & 255], [r, g, b] = hx(m.color); let sd = 7; const R = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    x.fillStyle = '#16211e'; x.fillRect(0, 0, W, H); const y0 = 26, y1 = 146, h = y1 - y0, gr = x.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, `rgb(${r},${g},${b})`); gr.addColorStop(1, `rgb(${r * 0.66 | 0},${g * 0.66 | 0},${b * 0.66 | 0})`); x.fillStyle = gr; x.fillRect(0, y0, W, h);
    const cut = T.through ? 1 : 0.55, lag = Math.min(1, T.lag * 1.5) * 60, rough = 0.12 + Math.min(0.5, T.heat + T.lag * 0.4 + Math.abs(T.focus) * 0.06);
    for (let i = -10; i < W / 5 + 4; i++) { const px = i * 5 + R() * 3; x.strokeStyle = R() > 0.5 ? `rgba(255,255,255,${rough * 0.6})` : `rgba(20,24,24,${rough})`; x.lineWidth = 1 + R() * 2; x.beginPath(); x.moveTo(px + lag, y0); x.quadraticCurveTo(px + lag * 0.9, y0 + h * cut * 0.6, px, y0 + h * cut); x.stroke(); }
    if (!T.through) { x.fillStyle = `rgb(${r * 0.42 | 0},${g * 0.42 | 0},${b * 0.42 | 0})`; x.beginPath(); x.moveTo(0, y1); for (let i = 0; i <= W; i += 8) x.lineTo(i, y0 + h * cut + R() * 14 - 7); x.lineTo(W, y1); x.fill(); }
    if (T.ox) { x.fillStyle = `rgba(50,34,60,${T.ox * 0.42})`; x.fillRect(0, y0, W, h); const q = x.createLinearGradient(0, y0, 0, y0 + 40); q.addColorStop(0, `rgba(190,120,30,${T.ox * 0.7})`); q.addColorStop(1, 'rgba(60,70,160,0)'); x.fillStyle = q; x.fillRect(0, y0, W, 40); }
    if (T.heat > 0) { const q = x.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, `rgba(90,40,14,${Math.min(0.85, T.heat * 1.6)})`); q.addColorStop(1, 'rgba(40,24,18,.15)'); x.fillStyle = q; x.fillRect(0, y0, W, h); x.fillStyle = '#16211e'; for (let i = 0; i < W; i += 26) { x.beginPath(); x.arc(i + R() * 20, y0 - 2, 6 + T.heat * 26 * R(), 0, 7); x.fill(); } }
    if (T.through && Math.abs(T.focus) > 0.45) { const n = Math.min(34, 6 + Math.abs(T.focus) * 9); for (let i = 0; i < n; i++) { const px = R() * W, l = 5 + R() * 8 * Math.min(3, Math.abs(T.focus)); x.fillStyle = `rgb(${r * 0.5 | 0},${g * 0.48 | 0},${b * 0.46 | 0})`; x.beginPath(); x.ellipse(px, y1 + l * 0.4, 4 + R() * 4, l, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(px - 2, y1 + 2, 2, l * 0.5); } }
    x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(W - 96, H - 14, 80, 3); x.font = '600 17px "Sofia Sans Condensed", sans-serif'; x.textAlign = 'right'; x.fillText('1 мм', W - 102, H - 8);
  }
  #pad() {
    const c = $('#pad'), x = c.getContext('2d'), w = this.S.own; let pts = w.raw || [], down = false;
    const draw = () => { x.clearRect(0, 0, 560, 360); x.strokeStyle = 'rgba(44,74,64,.16)'; x.lineWidth = 1; for (let i = 40; i < 560; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 360); x.stroke(); if (i < 360) { x.beginPath(); x.moveTo(0, i); x.lineTo(560, i); x.stroke(); } } if (pts.length < 2) return; x.beginPath(); pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a, b)); if (!down) x.closePath(); x.strokeStyle = '#d2452c'; x.lineWidth = 5; x.lineJoin = 'round'; x.stroke(); if (!down && w.shape) { x.fillStyle = 'rgba(210,69,44,.16)'; x.fill(); } };
    const at = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 560, (e.clientY - r.top) / r.height * 360]; };
    c.onpointerdown = (e) => { c.setPointerCapture(e.pointerId); down = true; pts = [at(e)]; w.shape = null; draw(); };
    c.onpointermove = (e) => { if (!down) return; const p = at(e), l = pts[pts.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 5) { pts.push(p); draw(); } };
    c.onpointerup = c.onpointercancel = () => { if (!down) return; down = false; w.raw = pts; const r = sketchToPart(pts.map(([a, b]) => [a, -b])); w.shape = r.shape || null; w.msg = r.error || 'Контур принят.'; $('#padmsg').textContent = w.msg; const b = this.foot.querySelector('[data-act=ownok]'); b.toggleAttribute('data-off', !w.shape); b.disabled = !w.shape; draw(); };
    draw();
  }
}
