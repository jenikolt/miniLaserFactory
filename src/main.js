import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as L from './logic.js';
import { tween, wait, tick, active, lerp, ease } from './anim.js';
import { C, Kit } from './kit.js';
import { buildWorld, POS } from './world.js';
import { buildMachine, drawScreen, BED, PARK } from './machine.js';
import { Job, thick } from './job.js';
import { Sparks, Puffs } from './fx.js';
import { Operator, Sweeper } from './life.js';
import { UI } from './ui.js';
import { unlock, mute, sfx, loop as snd, radio, radioOn, suspend } from './audio.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test'), KEY = 'mini-laser-factory';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const S = { phase: 'off', busy: false, order: null, shape: null, set: { p: 2, v: 6, f: 0, g: 'air' }, trial: null, trials: 0, speed: 1, paused: false, left: 0, own: null, items: [], plan: null,
  save: { cash: 0, done: 0, stars: {}, trophies: [], recipes: {}, night: false, mute: false, ...load() } };
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S.save)); } catch { /* приватный режим */ } };

const canvas = document.getElementById('scene'); let R;
try { R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' }); } catch (e) { document.body.classList.add('nogl', 'ready'); throw e; }

R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 0.88; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 0.5, 120);
{ const p = new THREE.PMREMGenerator(R); scene.environment = p.fromScene(new RoomEnvironment(), 0.04).texture; p.dispose(); }
const DAY = new THREE.Color(0xc4d0c6), NIGHT = new THREE.Color(0x14211f); scene.background = DAY.clone();
const hemi = new THREE.HemisphereLight(0xf4f8f2, 0x7c7a68, 0.8), sun = new THREE.DirectionalLight(0xfff0d8, 2.7); scene.add(hemi, sun, sun.target);
sun.position.set(6, 11, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9.5, right: 9.5, top: 8, bottom: -8, near: 1, far: 30 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
const lampL = [-3.2, 3.4].map((x) => { const l = new THREE.PointLight(0xffd59a, 0, 11, 1.5); l.position.set(x, 3.3, -2.4); scene.add(l); return l; });

const W = buildWorld(scene), M = buildMachine(scene), op = new Operator(scene), bot = new Sweeper(scene);
const sparks = new Sparks(), smoke = new Puffs({ n: 14, color: 0xcfd4d0, size: 0.16, rise: 0.25, alpha: 0.16, life: 1.3, drift: [0, 0.1, -0.7] }), steam = new Puffs({ n: 7, size: 0.07, rise: 0.16, spread: 0.03, alpha: 0.4, life: 2.2 }), foam = new Puffs({ n: 26, size: 0.42, rise: 0.4, spread: 0.3, life: 1.1, alpha: 0.6, drift: [0, 0, 1.6] });
scene.add(sparks.mesh, smoke.mesh, steam.mesh, foam.mesh); steam.u.uP.value.set(5.65, 1.05, -3.33); steam.set(true); foam.u.uP.value.set(2.6, 0.95, -3.9);
const FX = [sparks, smoke, steam, foam];
const marker = new Kit().cyl('glow', C.vermil, [0.13, 0, 0.24, 4], [0, 0, 0]).build({ cast: false }); scene.add(marker);
let crate = M.newCrate(), job = null, cut = null, shade = 3; const flying = new Set();
W.setStack('steel', 3); S.save.trophies.forEach((t, i) => W.addTrophy(t[0], t[1], i));

/* ================= камера ================= */
const V = { home: { t: [0, 1.35, -0.3], az: 0.42, el: 0.54, w: 17.4, h: 9.6, pw: 11.5 }, trial: { t: [0.65, 0.95, 0.0], az: 0.34, el: 0.72, w: 3.7, h: 2.2 }, load: { t: [-2.1, 1.35, 0], az: 0.3, el: 0.5, w: 8.4, h: 4.6, pw: 7 }, cut: { t: [-0.05, 1.0, -0.15], az: 0.34, el: 0.62, w: 4.3, h: 2.5 }, unload: { t: [1.35, 0.8, 0.3], az: 0.2, el: 0.78, w: 6.0, h: 3.4 }, scrap: { t: [-2.0, 1.1, 0.8], az: 0.3, el: 0.55, w: 8.4, h: 5, pw: 7 }, ship: { t: [3.1, 1.1, -1.0], az: 0.16, el: 0.52, w: 6, h: 5.4 }, shelf: { t: [5.1, 1.75, -3.7], az: 0.25, el: 0.25, w: 3, h: 2.2 } };
const cur = { t: new THREE.Vector3(...V.home.t), az: 0.95, el: 0.8, d: 34 }, goal = { t: cur.t.clone(), az: 0.42, el: 0.54, d: 24 }; let view = 'home', sizeKey = '', manual = false, free = { x: 0, y: 0, w: 1, h: 1 };
function layout() {
  const w = innerWidth, h = innerHeight, k = `${w}x${h}@${R.getPixelRatio()}`; if (k !== sizeKey) { sizeKey = k; R.setSize(w, h, false); } cam.aspect = w / h; const p = document.getElementById('panel').getBoundingClientRect(), side = p.width < w * 0.7;
  free = side ? { x: 0, y: 0, w: p.left, h } : { x: 0, y: 56, w, h: Math.max(140, p.top - 56) };
  cam.setViewOffset(w, h, w / 2 - (free.x + free.w / 2), h / 2 - (free.y + free.h / 2), w, h); if (!manual) look(view); poke();
}
const T2 = 2 * Math.tan((26 * Math.PI) / 360);
function look(n) { view = n; manual = false; const v = V[n], w = free.w / free.h < 1 && v.pw ? v.pw : v.w; goal.t.set(...v.t); goal.az = v.az; goal.el = v.el; goal.d = Math.max((w * innerHeight) / (T2 * free.w), (v.h * innerHeight) / (T2 * free.h)); }
function moveCam(dt) {
  const k = 1 - Math.exp(-dt * (manual ? 14 : 3.2)); cur.t.lerp(goal.t, k); cur.az = lerp(cur.az, goal.az, k); cur.el = lerp(cur.el, goal.el, k); cur.d = lerp(cur.d, goal.d, k);
  const c = Math.cos(cur.el); cam.position.set(cur.t.x + Math.sin(cur.az) * c * cur.d, cur.t.y + Math.sin(cur.el) * cur.d, cur.t.z + Math.cos(cur.az) * c * cur.d); cam.lookAt(cur.t);
  return Math.abs(goal.d - cur.d) + Math.abs(goal.az - cur.az) + Math.abs(goal.el - cur.el) + cur.t.distanceTo(goal.t) > 0.01;
}

/* ================= сценарий ================= */
const ui = new UI(S, (a, v) => act(a, v));
const phase = (p, v) => { S.phase = p; ui.render(); layout(); if (v) look(v); poke(); screen(true); };
const busy = (v) => { S.busy = v; ui.busy(v); };
const bubble = document.getElementById('bubble'); let bubT = 0;
function say(t, s = 3.6) { bubble.textContent = t; bubble.classList.add('show'); bubT = s; }
const world = (x, y) => [BED.x + x, POS.machine[2] - y];
const crane = (x, y, z, d) => { const J = M.crane, a = [J.x, J.y, J.z]; snd('motor', 0.09); return tween(d, (k) => { J.set(lerp(a[0], x, k), lerp(a[1], y, k), lerp(a[2], z, k)); if (J.load) J.load.position.set(J.x, J.y - J.loadD, J.z); }).then(() => snd('motor', 0)); };
const hood = async (v, d = 1.1) => { if (Math.abs(M.hoodOpen - v) < 0.01) return; const a = M.hoodOpen; sfx.whoosh(); await tween(d, (k) => M.setHood(lerp(a, v, k)), v ? ease.io : ease.in); if (!v) sfx.thud(); };
const headTo = (x, y, d = 0.7) => { const a = [M.hx, M.hy], h = M.tool.position.y - BED.y; return tween(d, (k) => { M.moveTo(lerp(a[0], x, k), lerp(a[1], y, k)); M.lift(lerp(h, 0.12, k)); }); };
/** Полёт по дуге с вращением. */
function fly(m, to, rot, d = 0.75, up = 0.9) { const p = m.position.clone(), q = m.quaternion.clone(), r = new THREE.Quaternion().setFromEuler(rot); return tween(d, (k) => { m.position.lerpVectors(p, to, k); m.position.y += Math.sin(k * Math.PI) * up; m.quaternion.slerpQuaternions(q, r, k); }, ease.lin); }

async function runCut(j, plan, ox, oy, speed) {
  M.setTower(1); smoke.set(true);
  await new Promise((resolve) => { cut = { j, plan, t: 0, hint: 0, ox, oy, speed, resolve, n: 0, uiT: 0 }; });
  smoke.set(false); await headTo(...PARK);
}
function updateCut(dt) {
  const c = cut; if (!c) return; if (S.paused) { sparks.set(false); M.laser(false); snd('laser', 0); return; }
  c.t += dt * (c.speed || S.speed); const s = L.sample(c.plan, c.t, c.hint), d = c.j.d, on = s.k !== 'rapid'; c.hint = s.i;
  M.moveTo(c.ox + s.x, c.oy + s.y); M.lift(lerp(M.tool.position.y - BED.y, on ? d + 0.014 : d + 0.075, Math.min(1, dt * 22)));
  const [x, z] = world(c.ox + s.x, c.oy + s.y); sparks.u.uP.value.set(x, BED.y + d, z); smoke.u.uP.value.copy(sparks.u.uP.value); sparks.u.uE.value = s.k === 'pierce' ? 1.35 : 0.9; sparks.set(on); M.laser(on, d, 0.75 + Math.random() * 0.5); snd('laser', on ? 0.13 : 0.015);
  for (const e of c.j.advance(c.t, c.hint, dt)) if (e === 'part') { c.n++; sfx.clank(0.8); } else if (Math.random() < 0.4) sfx.clank(1.6);
  if ((c.uiT -= dt) <= 0) { c.uiT = 0.17; if (c.main) ui.progress(Math.min(1, c.t / c.plan.total), c.n, Math.max(0, (c.plan.total - c.t) / S.speed)); screen(); }
  if (c.t >= c.plan.total) { sparks.set(false); M.laser(false); snd('laser', 0); cut = null; screen(); c.resolve(); }
}

const flows = {
  async power() { sfx.breaker(); await tween(0.5, (k) => { W.breaker.rotation.z = lerp(Math.PI / 2, 0, k); }, ease.back); S.on = true; snd('hum', 0.05); M.setTower(2); sfx.beep(); phase('order', 'home'); await hood(1); await headTo(0.6, 0.5, 0.6); await headTo(...PARK, 0.7); say('Станок готов. Какой берём заказ?'); },
  async trial() {
    S.trials++; op.go(1.35, 1.5); look('trial'); if (job) await toss(job); await hood(1, 0.7);
    const o = S.order, part = L.couponPart(), plan = L.plan(part, [{ x: 0, y: 0 }], { v: 0.42, from: [PARK[0] - 0.8, 0.4] }), T = L.evaluate(o.mat, o.t, S.set); job = new Job({ ...L.COUPON, t: o.t, mat: o.mat }); job.coupon = true;
    job.group.position.set(1.35, 1.1, 1.5); scene.add(job.group); const [x, z] = world(0.8, -0.38); await fly(job.group, new THREE.Vector3(x, BED.y, z), new THREE.Euler(-Math.PI / 2, 0, 0), 0.7, 0.5); sfx.clank();
    op.go(2.35, 2.05); op.work = 1; await hood(0, 0.8); job.prepare(part, [{ x: 0, y: 0 }], plan, 0.15 + (100 - T.score) / 130); job.stuck = !T.through; await runCut(job, plan, 0.8, -0.38, 1.5); op.work = 0; await hood(1, 0.8);
    S.trial = T; S.set0 = JSON.stringify(S.set); T.stars === 3 ? sfx.win() : T.through ? sfx.beep() : sfx.bad(); if (T.score >= 90) { S.save.recipes[o.mat + o.t] = { ...S.set }; persist(); }
    ui.render(); layout(); say(T.stars === 3 ? 'Отличная кромка!' : T.notes[0].text + ' ' + T.notes[0].fix, 5); screen(true); M.setTower(2);
  },
  async load() {
    look('load'); if (job) await toss(job); await hood(1); op.go(-2.35, 1.6, -2.2); const o = S.order, d = thick(o.t), [sx, , sz] = POS.stack, y = W.stackTop, [mx, mz] = world(0, 0);
    await crane(sx, 2.3, sz, 1.5); await crane(sx, y, sz, 1.1); sfx.puff(); await wait(0.25);
    job = new Job({ ...L.SHEET, t: o.t, mat: o.mat }); job.group.position.set(sx, y - d, sz); scene.add(job.group); W.stack.children[5].visible = false; M.crane.load = job.group; M.crane.loadD = d;
    await crane(sx, 2.3, sz, 1.1); await crane(mx, 2.3, mz, 1.9); await crane(mx, BED.y + d, mz, 1.2); sfx.thud(); sfx.clank(0.5); await wait(0.2); M.crane.load = null; sfx.puff(); await crane(mx, 2.4, mz, 0.9); crane(-2.6, 2.5, 0.6, 1.5); W.stack.children[5].visible = true;
    S.items = L.nest(S.shape, o.n).items; S.plan = L.plan(S.shape, S.items, { v: L.sceneSpeed(S.set.v), from: PARK }); say('Лист лёг ровно.'); phase('ready', 'cut');
  },
  async cut() {
    op.go(2.35, 2.05); op.work = 1; await hood(0); job.prepare(S.shape, S.items, S.plan, 0.12 + (100 - S.trial.score) / 130); S.speed = 1; S.paused = false; phase('cut', 'cut'); busy(false); const p = runCut(job, S.plan, 0, 0, 0); cut.main = true; ui.progress(0, 0, S.plan.total); await p;
    op.work = 0; sfx.win(); M.setTower(2); await hood(1); S.left = S.items.length; phase('unload', 'unload'); op.go(2.35, 2.35, -2.4); say('Готово. Осторожно, детали ещё тёплые!');
  },
  async collect() { for (const m of job.parts) if (!m.userData.gone) { grab(m); await wait(0.13); } await Promise.all(flying); },
  async scrap() {
    look('scrap'); op.go(-2.35, 1.6, -2.2); const [mx, mz] = world(0, 0), y = BED.y + job.d, [cx, , cz] = POS.scrap; await crane(mx, 2.3, mz, 1.3); await crane(mx, y, mz, 0.9); sfx.puff(); await wait(0.2); M.crane.load = job.group; M.crane.loadD = job.d; await crane(mx, 2.2, mz, 0.9); await crane(cx, 2.2, cz, 1.8); await crane(cx, 1.1, cz, 0.7); M.crane.load = null; sfx.puff();
    const j = job; job = null; const a = j.group.position.y; await tween(0.5, (k) => { j.group.position.y = lerp(a, 0.42, k); j.group.rotation.y = 0.07 * k; }, ease.bounce); sfx.clank(0.4); sfx.thud(); crane(-2.6, 2.5, 0.6, 1.6); await tween(0.9, (k) => { j.group.position.y = 0.42 - 0.3 * k; j.group.scale.set(1 - 0.1 * k, 1 - 0.12 * k, 1); }); j.dispose(); phase('ship', 'ship'); op.go(2.6, 2.4, 1.5);
  },
  async ship() {
    look('ship'); sfx.beep(); snd('motor', 0.06); const c = crate, z = c.position.z; tween(1.4, () => {}).then(() => gate()); await tween(3.4, (k) => { c.position.z = lerp(z, -5.2, k); }, ease.in); snd('motor', 0); c.removeFromParent();
    const o = S.order, T = S.trial, pay = Math.round((o.pay * (0.4 + 0.6 * T.score / 100)) / 10) * 10; S.result = { pay, stars: T.stars, score: T.score, trials: S.trials }; S.save.cash += pay; S.save.done++; if (o.id !== 'own') S.save.stars[o.id] = Math.max(S.save.stars[o.id] || 0, T.stars);
    if (PARTS(o.part)) { S.save.trophies.push([o.part, o.mat]); if (S.save.trophies.length > 6) S.save.trophies.shift(); W.trophies.clear(); S.save.trophies.forEach((t, i) => W.addTrophy(t[0], t[1], i)); }
    persist(); sfx.win(); phase('done', 'home'); op.wave = 2; crate = M.newCrate(); const y = POS.crate[1]; crate.position.y = 3; await tween(0.8, (k) => { crate.position.y = lerp(3, y, k); }, ease.bounce); sfx.thud();
  },
};
const PARTS = (id) => id in L.PARTS;
async function toss(j) { const g = j.group; if (job === j) job = null; sfx.whoosh(); await fly(g, new THREE.Vector3(POS.scrap[0], 0.4, POS.scrap[2]), new THREE.Euler(-1.2, 0.4, 2), 0.7, 1.4); sfx.clank(1.3); j.dispose(); }
function grab(m) {
  if (m.userData.gone) return; m.userData.gone = true; job.release(m.userData.part); scene.attach(m); m.position.y += 0.02; const c = crate, u = c.userData, a = u.n++; const y = u.top; u.top = Math.min(0.36, y + job.d * 0.55 + 0.004);
  const to = new THREE.Vector3(POS.crate[0] + (a % 2 ? 0.2 : -0.2) + (Math.random() - 0.5) * 0.12, POS.crate[1] + y, POS.crate[2] + (a % 4 < 2 ? 0.2 : -0.2) + (Math.random() - 0.5) * 0.12);
  sfx.whoosh(); const p = fly(m, to, new THREE.Euler(-Math.PI / 2 + (Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.1, Math.random() * 6), 0.7, 0.9).then(() => { c.attach(m); sfx.clank(1 + Math.random() * 0.3); flying.delete(p); });
  flying.add(p); S.left--; const e = document.getElementById('left'); if (e) e.textContent = S.left; if (!S.left) Promise.all(flying).then(() => { if (S.phase === 'unload') phase('scrap', 'unload'); });
}
let gateT = 0; const gate = () => { gateT = 1.6; };

function setNight(v) {
  S.save.night = v; persist(); const a = N.k; document.documentElement.classList.toggle('night', v); sfx.click(); W.switch.rotation.x = v ? 0.4 : -0.4; return tween(0.8, (k) => light(lerp(a, v ? 1 : 0, k)));
}
const N = { k: 0 };
function light(k) { N.k = k; scene.background.lerpColors(DAY, NIGHT, k); hemi.intensity = lerp(0.8, 0.22, k); sun.intensity = lerp(2.7, 0.35, k); sun.color.setHex(0xfff0d8).lerp(new THREE.Color(0x8fb4ff), k); scene.environmentIntensity = lerp(0.5, 0.16, k); lampL.forEach((l) => (l.intensity = 26 * k)); W.lamps.forEach((l) => l.material.color.setHex(k > 0.5 ? 0xffe2a8 : 0xb9b5a5)); W.glass.color.setRGB(lerp(1, 0.06, k), lerp(1, 0.11, k), lerp(1, 0.2, k)); }

const GK = ['o2', 'n2', 'air'];
async function act(a, v) {
  unlock(); poke();
  if (flows[a]) { if (S.busy) return; sfx.click(); busy(true); try { await flows[a](); } finally { busy(false); poke(); } return; }
  const o = S.order;
  switch (a) {
    case 'pick': sfx.click(); return take({ ...L.ORDERS.find((q) => q.id === v) });
    case 'own': S.own = { mat: 'steel', t: 3 }; return phase('order');
    case 'ownback': S.own = null; return phase('order');
    case 'ownmat': S.own.mat = v; return ui.render(); case 'ownt': S.own.t = +v; return ui.render();
    case 'ownok': { const w = S.own; L.setSketch(w.shape); S.own = null; return take({ id: 'own', who: 'Свой эскиз', what: '', part: 'sketch', mat: w.mat, t: w.t, n: 8, pay: 1500 }); }
    case 'gas': S.set.g = v; sfx.puff(); return ui.render();
    case 'master': { const r = S.save.recipes[o.mat + o.t]; S.set = r ? { ...r } : L.ideal(o.mat, o.t, 3); sfx.beep(); say(r ? 'Беру режим из журнала.' : 'Мастер подсказал режим. Проверьте на пробе.'); return ui.render(); }
    case 'accept': if (S.busy) return; if (S.set0 !== JSON.stringify(S.set)) { sfx.bad(); return ui.toast('Режим изменился после пробы. Сделайте ещё один пробный рез.'); } sfx.click(); return phase('load', 'load');
    case 'speed': S.speed = +v; sfx.click(); document.querySelectorAll('.spd button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); return;
    case 'pause': if (!cut?.main) return; S.paused = !S.paused; sfx.click(); M.setTower(S.paused ? 0 : 1); smoke.set(!S.paused); tween(0.15, (k) => { M.estop.position.y = 1.05 - Math.sin(k * 3.14) * 0.02; }); return ui.render();
    case 'next': S.order = null; S.trial = null; return phase('order', 'home');
    case 'home': return look('home'); case 'layout': return layout();
    case 'night': return setNight(!S.save.night);
    case 'mute': S.save.mute = !S.save.mute; mute(S.save.mute); persist(); return icons();
    case 'help': return document.getElementById('help').showModal();
  }
}
function take(o) { S.order = o; S.shape = L.getPart(o.part); S.own = null; S.trial = null; S.trials = 0; S.set = { p: 2, v: 6, f: 0, g: 'air' }; W.setStack(o.mat, o.t); shade = 3; phase('trial', 'trial'); op.go(2.35, 2.05); say(`${L.MATERIALS[o.mat].name}, ${o.t} мм. Сначала проба.`); }
function icons() { const b = document.querySelector('[data-act=mute]'); b.classList.toggle('offed', S.save.mute); b.setAttribute('aria-pressed', S.save.mute); }

/* ================= касания сцены ================= */
const TIPS = { stack: 'Стопка металла', scrap: 'Контейнер для лома', machine: 'Станок «ЛУЧ-7»', console: 'Пульт', breaker: 'Главный рубильник', gas: 'Баллоны: кислород, азот, воздух', radio: 'Радио', mug: 'Кофе', scope: 'Микроскоп', light: 'Свет в цехе', chiller: 'Чиллер', ext: 'Огнетушитель', gate: 'Ворота отгрузки', plant: 'Фикус', poster: 'Плакат', shelf: 'Полка образцов', clock: 'Часы', crate: 'Ящик для деталей', operator: 'Оператор', sweeper: 'Робот-уборщик', estop: 'Аварийный стоп', hood: 'Кожух' };
let turbo = 0;
function touch(id) {
  const p = S.phase;
  switch (id) {
    case 'breaker': if (p === 'off') return act('power'); sfx.click(); return say('Рубильник пломбирован до конца смены.');
    case 'stack': return p === 'load' ? act('load') : (sfx.clank(0.5), say(p === 'trial' ? 'Сначала подберём режим на пробе.' : 'Здесь лежит металл.'));
    case 'scrap': return p === 'scrap' ? act('scrap') : (sfx.clank(1.2), say('Лом уходит на переплавку.'));
    case 'machine': case 'hood': case 'console': return p === 'off' ? act('power') : p === 'ready' ? act('cut') : p === 'trial' && !S.trial ? act('trial') : look(p === 'cut' ? 'cut' : 'trial');
    case 'estop': return cut?.main ? act('pause') : (sfx.click(), say('Стоп-кнопка исправна.'));
    case 'crate': return p === 'ship' ? act('ship') : p === 'unload' ? act('collect') : (sfx.thud(), say('Ящик ждёт детали.'));
    case 'gas': if (p === 'trial' && !S.busy) { act('gas', GK[(GK.indexOf(S.set.g) + 1) % 3]); return say(L.GASES[S.set.g] + ' подан.'); } sfx.puff(); return;
    case 'radio': radio(!radioOn()); return say(radioOn() ? 'О, моя любимая!' : 'Тишина тоже хорошо.');
    case 'mug': steam.u.uAl.value = 1; tween(2.5, (k) => { steam.u.uAl.value = lerp(1, 0.4, k); }); sfx.whoosh(); return say('Кофе горячий. Потом.');
    case 'light': return act('night'); case 'chiller': turbo = 2.5; sfx.whoosh(); return say('Вода 22 °C, норма.');
    case 'ext': foam.set(true); sfx.puff(); wait(0.7).then(() => foam.set(false)); return say('Эй, это не игрушка!');
    case 'gate': gate(); return sfx.whoosh(); case 'plant': return say('Фикус помнит ещё ЛУЧ-1.'); case 'poster': return say('Без очков к станку нельзя.');
    case 'shelf': case 'scope': look('shelf'); return say(S.save.trophies.length ? 'Образцы сданных заказов.' : 'Полка пока пустая.');
    case 'clock': return say(new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) + '. До обеда далеко.');
    case 'operator': op.wave = 1.6; return say({ off: 'Включите рубильник в шкафу.', order: 'Выберите заказ на панели.', trial: 'Штрихи загнуты: сбавьте скорость. Капли снизу: поправьте фокус.', load: 'Нужен лист со стопки.', ready: 'Закрываем кожух и режем.', cut: 'Смотрим только через кожух.', unload: 'Детали в ящик!', scrap: 'Каркас уберёт кран.', ship: 'Ящик можно отправлять.', done: 'Хорошо поработали.' }[p], 4.5);
    case 'sweeper': bot.poke(); return sfx.robot();
  }
}
const ray = new THREE.Raycaster(), nd = new THREE.Vector2();
function pick(e) {
  nd.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(nd, cam);
  if (S.phase === 'unload' && job) { const h = ray.intersectObjects(job.parts.filter((m) => !m.userData.gone), false)[0]; if (h) return { part: h.object }; }
  const list = [...W.hits.children, ...M.root.children, ...M.hood.children, ...M.panel.children, ...op.g.children, ...bot.g.children, ...crate.children].filter((o) => o.userData.hit); const h = ray.intersectObjects(list, false)[0]; return h && { id: h.object.userData.hit };
}
const ptr = new Map(); let moved = 0, pinch = 0; const tip = document.getElementById('tip');
const maxD = () => Math.max(26, (15 * innerHeight) / (T2 * free.w));
const orbit = (dx, dy) => { manual = true; goal.az = Math.min(1.35, Math.max(-0.2, goal.az - dx * 0.005)); goal.el = Math.min(1.35, Math.max(0.12, goal.el + dy * 0.004)); };
const zoom = (k) => { manual = true; goal.d = Math.min(maxD(), Math.max(3.2, goal.d * k)); };
const pan = (dx, dy) => { manual = true; const s = (cur.d * T2) / innerHeight, c = Math.cos(cur.az), n = Math.sin(cur.az); goal.t.x = Math.min(6, Math.max(-6, goal.t.x - dx * s * c - dy * s * n)); goal.t.z = Math.min(4, Math.max(-4, goal.t.z + dx * s * n - dy * s * c)); };
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; else moved = 99; pinch = 0; unlock(); poke(); });
canvas.addEventListener('pointermove', (e) => {
  const p = ptr.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') hover = e; return; } const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); poke(); if (moved < 7) return;
  if (ptr.size === 1) (e.buttons & 6 || e.shiftKey ? pan : orbit)(dx, dy); else { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(pinch / d); pinch = d; pan(dx / 2, dy / 2); }
});
const up = (e) => { if (!ptr.delete(e.pointerId)) return; pinch = 0; if (e.type === 'pointerup' && !ptr.size && moved < 7) { const h = pick(e); if (h?.part) grab(h.part); else if (h) touch(h.id); } };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', (e) => e.preventDefault()); canvas.addEventListener('pointerleave', () => { hover = null; tip.classList.remove('show'); });
canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(Math.sign(e.deltaY) * Math.min(0.2, Math.abs(e.deltaY) * 0.0014))); poke(); }, { passive: false });
let hover = null; function doHover() { const e = hover; hover = null; const h = pick(e), t = h?.part ? 'В ящик' : h && TIPS[h.id]; canvas.style.cursor = t ? 'pointer' : 'grab'; tip.classList.toggle('show', !!t); if (t) { tip.textContent = t; tip.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`; } }
addEventListener('keydown', (e) => { if (e.target.closest('input,dialog') || e.ctrlKey || e.metaKey) return; const k = e.code; if (k === 'KeyN') act('night'); else if (k === 'KeyM') act('mute'); else if (k === 'KeyH') act('home'); else if (k === 'KeyP') act('pause'); });

/* ================= кадр ================= */
const MARK = { off: [-1.45, 2.35, -3.5], load: [-4.5, 1.05, -0.2], ready: [2.35, 2.0, 1.4], scrap: [-4.5, 0.95, 2.75], ship: [3.6, 1.35, 1.5] };
const v3 = new THREE.Vector3(); let clock = 0, camMoving = true, scrT = 0;
function screen(force) {
  const o = S.order; if (!S.on) return drawScreen(M, { on: false }); if (!force && !cut) return;
  if (cut?.main || S.phase === 'ready' || S.phase === 'unload') drawScreen(M, { on: true, title: S.paused ? 'ПАУЗА' : cut ? 'РЕЗКА' : S.phase === 'ready' ? 'ГОТОВ' : 'ГОТОВО', right: `${S.set.p.toFixed(1)} кВт  ${S.set.v.toFixed(1)} м/мин`, part: S.shape, items: S.items, sheet: L.SHEET, done: cut ? cut.n : S.phase === 'unload' ? 99 : 0, head: cut && [M.hx, M.hy], k: cut ? Math.min(1, cut.t / cut.plan.total) : null });
  else drawScreen(M, { on: true, title: 'ЛУЧ-7', right: cut ? 'проба' : 'готов', lines: o ? [o.who, `${L.MATERIALS[o.mat].name}, ${o.t} мм`, `${S.set.p.toFixed(1)} кВт, ${L.GASES[S.set.g].toLowerCase()}`, S.trial ? `Проба: ${S.trial.score}` : 'Нужна проба'] : ['Добрая смена!', 'Выберите заказ'], k: cut ? Math.min(1, cut.t / cut.plan.total) : null });
}
function update(dt) {
  clock += dt; tick(dt); updateCut(dt); if (job?.u && cut?.j !== job && job.u.uT.value < job.plan.total + 6) job.u.uT.value += dt;
  op.update(dt); bot.update(dt); for (const f of FX) f.u.uT.value = clock; turbo = Math.max(0, turbo - dt); if (S.on) W.fan.rotation.z -= dt * (turbo ? 26 : 9);
  const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60; W.hands[0].rotation.z = -((d.getHours() % 12) + m / 60) * Math.PI / 6; W.hands[1].rotation.z = -m * Math.PI / 30; W.hands[2].rotation.z = -s * Math.PI / 30;
  W.curtain.children.forEach((c, i) => { c.rotation.x = Math.sin(clock * 0.8 + i) * 0.02 - (gateT > 0 ? Math.sin(Math.min(1, gateT / 1.6) * 3.14) * (0.9 + 0.1 * Math.sin(i * 2 + clock * 9)) : 0) * -1; }); if (gateT > 0) gateT -= dt;
  W.gasLights.forEach((l, i) => l.material.color.setHex(S.on && GK[i] === S.set.g ? 0x7dff9a : 0x3a4a3a));
  const mk = !S.busy && MARK[S.phase]; marker.visible = !!mk; if (mk) { marker.position.set(mk[0], mk[1] + Math.abs(Math.sin(clock * 2.6)) * 0.14, mk[2]); marker.rotation.y = clock * 1.4; }
  if (bubT > 0 && (bubT -= dt) <= 0) bubble.classList.remove('show'); camMoving = moveCam(dt);
}
function render() {
  if (hover) doHover(); if ((active() || cut) && (shade < 1)) shade = 1; if (shade > 0) { R.shadowMap.needsUpdate = true; shade--; }
  R.render(scene, cam);
  if (bubT > 0) { v3.set(op.g.position.x, 1.75, op.g.position.z).project(cam); const w = bubble.offsetWidth / 2 + 8; bubble.style.transform = `translate(${Math.min(free.w - w, Math.max(w, (v3.x * 0.5 + 0.5) * innerWidth))}px,${Math.min(free.y + free.h - 8, Math.max(free.y + 74, (0.5 - v3.y * 0.5) * innerHeight))}px) translate(-50%,-100%)`; }
}
// Ограничитель: 60 к/с при действии, 24 в покое, 10 после 45 с без касаний, 0 в фоне.
let last = 0, due = 0, lastInput = 0, raf = 0, dpr = Math.min(devicePixelRatio || 1, 2), slow = 0, frames = 0; const poke = () => { lastInput = performance.now(); };
function fps(now) { if (ptr.size || camMoving || active() || cut) return 60; return now - lastInput < 45e3 ? 24 : 10; }
function frame(now) {
  raf = requestAnimationFrame(frame); const f = fps(now), I = 1000 / f; if (now - due < I - 1) return; due = now - due > I * 3 ? now : due + I; const el = now - last; last = now; update(Math.min(0.1, el / 1000)); render(); frames++;
  if (f === 60 && el < 200) { slow = lerp(slow, el, 0.05); if (slow > 25 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.82); R.setPixelRatio(dpr); layout(); slow = 14; } }
}
const run = () => { cancelAnimationFrame(raf); last = performance.now(); if (!TEST) raf = requestAnimationFrame(frame); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); suspend(true); } else { suspend(false); run(); } });
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); }); canvas.addEventListener('webglcontextrestored', () => { shade = 3; run(); });

R.setPixelRatio(TEST ? 1 : dpr); M.setTower(0); M.setHood(0); screen(true); light(S.save.night ? 1 : 0); document.documentElement.classList.toggle('night', S.save.night); W.switch.rotation.x = S.save.night ? 0.4 : -0.4; mute(S.save.mute); icons(); W.breaker.rotation.z = Math.PI / 2;
addEventListener('resize', () => { layout(); render(); }); phase('off', 'home'); layout(); update(0.016); render(); document.body.classList.add('ready'); poke(); run();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});

// Отладка и тесты: ?test выключает цикл кадров, время крутится через step().
window.__mlf = { S, cam, act, touch, look, R, cur, goal, info: () => ({ calls: R.info.render.calls, tris: R.info.render.triangles, frames, dpr }), job: () => job, cut: () => cut,
  async step(sec, dt = 1 / 30) { for (let t = 0; t < sec; t += dt) { update(dt); for (let i = 0; i < 6; i++) await null; } }, snap() { Object.assign(cur, { az: goal.az, el: goal.el, d: goal.d }); cur.t.copy(goal.t); moveCam(0); shade = 2; render(); render(); } };
