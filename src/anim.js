// Твины на симуляционных часах: в тестах время можно прокрутить без рендера.
const live = new Set();
export const ease = {
  io: (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  out: (k) => 1 - Math.pow(1 - k, 3), in: (k) => k * k, lin: (k) => k,
  back: (k) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2),
  bounce: (k) => { const n = 7.5625, d = 2.75; if (k < 1 / d) return n * k * k; if (k < 2 / d) return n * (k -= 1.5 / d) * k + 0.75; if (k < 2.5 / d) return n * (k -= 2.25 / d) * k + 0.9375; return n * (k -= 2.625 / d) * k + 0.984375; },
};
export const tween = (d, fn, e = ease.io) => new Promise((r) => live.add({ t: 0, d, fn, e, r }));
export const wait = (d) => tween(d, () => {}, ease.lin);
export function tick(dt) {
  for (const a of [...live]) {
    a.t += dt; const k = Math.min(1, a.t / a.d); a.fn(a.e(k));
    if (k >= 1) { live.delete(a); a.r(); }
  }
}
export const active = () => live.size > 0;
export const lerp = (a, b, k) => a + (b - a) * k;
