// Весь звук синтезируется: ни одного аудиофайла.
let ac, master, noise, on = true; const loops = {};
export const audio = { get ready() { return !!ac; }, get on() { return on; } };
export function unlock() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); master = ac.createGain(); master.gain.value = on ? 0.5 : 0; const cp = ac.createDynamicsCompressor(); master.connect(cp).connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state !== 'running') ac.resume();
}
export const suspend = (v) => { if (ac) v ? ac.suspend() : ac.resume(); };
export function mute(v) { on = !v; if (ac) master.gain.setTargetAtTime(on ? 0.5 : 0, ac.currentTime, 0.05); }
function env(g, a, d, v) { const t = ac.currentTime; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
export function tone(f, d = 0.12, v = 0.15, type = 'sine', to, when = 0) {
  if (!ac || !on) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when; o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(master); o.start(t); o.stop(t + d + 0.02);
}
export function hiss(d = 0.2, v = 0.15, f = 2000, q = 0.7) { if (!ac || !on) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; env(g, 0.01, d, v); s.connect(b).connect(g).connect(master); s.start(); s.stop(ac.currentTime + d + 0.05); }
export const sfx = {
  click: () => tone(900, 0.04, 0.08, 'square'), beep: () => tone(1320, 0.09, 0.09, 'square'), bad: () => { tone(220, 0.18, 0.12, 'sawtooth'); tone(165, 0.3, 0.12, 'sawtooth', 0, 0.16); },
  clank: (k = 1) => { for (const [f, v] of [[523, 0.1], [1187, 0.07], [1903, 0.05], [2870, 0.03]]) tone(f * k * (0.97 + Math.random() * 0.06), 0.18 + Math.random() * 0.25, v, 'sine'); hiss(0.05, 0.12, 3500); },
  thud: () => { tone(110, 0.22, 0.3, 'sine', 45); hiss(0.08, 0.1, 500); }, whoosh: () => hiss(0.35, 0.1, 900, 0.5), puff: () => hiss(0.9, 0.22, 2600, 0.4),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 0.11, 'triangle', 0, i * 0.11)), breaker: () => { tone(70, 0.25, 0.35, 'square', 40); hiss(0.05, 0.25, 1500); }, robot: () => [880, 1320, 990, 1560].forEach((f, i) => tone(f, 0.08, 0.07, 'square', 0, i * 0.09)),
};
/** Непрерывные звуки: hum — цех, laser — рез, motor — кран. */
export function loop(name, v) {
  if (!ac) return; let l = loops[name];
  if (!l) {
    if (v <= 0) return; const g = ac.createGain(); g.gain.value = 0; g.connect(master); l = loops[name] = { g };
    const osc = (f, t, a) => { const o = ac.createOscillator(), q = ac.createGain(); o.type = t; o.frequency.value = f; q.gain.value = a; o.connect(q).connect(g); o.start(); }; const ns = (f, q, a, t = 'bandpass') => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), z = ac.createGain(); s.buffer = noise; s.loop = true; b.type = t; b.frequency.value = f; b.Q.value = q; z.gain.value = a; s.connect(b).connect(z).connect(g); s.start(); };
    if (name === 'hum') { osc(50, 'sine', 0.5); osc(100.4, 'triangle', 0.16); ns(320, 0.6, 0.22, 'lowpass'); } if (name === 'laser') { ns(5200, 0.8, 0.7); ns(1500, 2, 0.35); osc(118, 'sawtooth', 0.1); } if (name === 'motor') { osc(86, 'sawtooth', 0.25); osc(173, 'triangle', 0.3); ns(700, 1.5, 0.15); }
  }
  if (l.v === v) return; l.v = v; l.g.gain.setTargetAtTime(v, ac.currentTime, 0.06);
}
/* радио: ленивый четырёхаккордный вальс */
let timer, step = 0; const CH = [[220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7], [164.8, 207.7, 246.9]], SC = [440, 493.9, 523.3, 587.3, 659.3, 784, 880];
export function radio(v) { clearInterval(timer); timer = 0; if (v) { unlock(); timer = setInterval(() => { if (document.hidden) return; const b = step % 3, c = CH[(step / 6 | 0) % 4]; if (!b) tone(c[0] / 2, 0.5, 0.1, 'triangle'); else c.forEach((f) => tone(f, 0.16, 0.026, 'triangle')); if (Math.random() < 0.55) tone(SC[Math.random() * 7 | 0], 0.45, 0.045, 'sine'); step++; }, 330); } }
export const radioOn = () => !!timer;
