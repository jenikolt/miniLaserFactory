// Звук без браузера: рецепты, края и громкость записей, характер металла, газа и реза, мелодии радио, поведение тракта на поддельном Web Audio.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
const root = fileURLToPath(new URL('..', import.meta.url)),
  out = await build({
    stdin: {
      contents: `export * from './audio/bank';export * from './audio/dsp';export * from './audio/tunes';export * from './audio/loops';
export { BEDS } from './audio/beds';export { Sound } from './audio/sound';export { Emitter } from './core/events';`,
      resolveDir: root + 'src',
    },
    bundle: true,
    write: false,
    format: 'esm',
    logLevel: 'error',
  }),
  A = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64')),
  types = readFileSync(root + 'src/core/types.ts', 'utf8'),
  union = n => [...types.match(new RegExp(`type ${n} =([\\s\\S]*?);`))[1].matchAll(/'(\w+)'/g)].map(m => m[1]),
  SOUNDS = union('SoundName'),
  LOOPS = union('LoopName');
const run = g => {
  for (;;) {
    const r = g.next();
    if (r.done) return r.value;
  }
};
const takes = new Map();
const cook = (n, i = 0) => {
  const k = n + i;
  if (!takes.has(k)) takes.set(k, run(A.cook(A.BOOK[n], A.seedOf(n), i)));
  return takes.get(k);
};
const peak = d => d.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
/** Сила на частоте f (алгоритм Гёрцеля) с окном Ханна. */
function power(d, sr, f, at = 0, n = 8192) {
  const c = 2 * Math.cos((2 * Math.PI * f) / sr);
  let a = 0,
    b = 0;
  for (let i = 0; i < n; i++) {
    const y = (d[at + i] ?? 0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / n)) + c * a - b;
    b = a;
    a = y;
  }
  return a * a + b * b - c * a * b;
}
/** Спектральные пики: частоты местных максимумов не слабее −34 дБ от главного. */
function peaks({ d, sr }, lo, hi) {
  const step = sr / 8192,
    s = [];
  for (let f = lo; f < hi; f += step) s.push([f, power(d, sr, f, 300)]);
  const top = Math.max(...s.map(x => x[1]));
  return s.filter((x, i) => i > 1 && i < s.length - 2 && x[1] > top * 4e-4 && x[1] > s[i - 1][1] && x[1] > s[i + 1][1]).map(x => x[0]);
}

test('у каждого имени контракта есть звук', () => {
  assert.ok(SOUNDS.length > 40);
  for (const n of SOUNDS) assert.ok(A.SHOTS[n], `нет звука ${n}`);
  for (const n of LOOPS) for (const b of A.LOOPS[n]?.beds ?? assert.fail(`нет петли ${n}`)) assert.ok(A.BEDS[b], b);
});
test('записи: без NaN, без щелчка на краях, громкость как задумана', () => {
  for (const [n, o] of Object.entries(A.SHOTS))
    for (let i = 0; i < (o.n ?? 1); i++) {
      const { d, sr } = cook(n, i),
        p = peak(d);
      assert.ok(d.every(Number.isFinite), `${n}: NaN`);
      assert.ok(p > 0.005 && p < 0.95, `${n}: пик ${p}`);
      assert.ok(Math.abs(d[0]) < p * 0.02 && Math.abs(d.at(-1)) < p * 0.002, `${n}: край ${d[0]} ${d.at(-1)}`);
      assert.ok(peak(d.subarray(-Math.round(sr * 0.01))) < p * 0.09, `${n}: хвост оборван`);
      assert.ok(Math.abs(A.loud(d, sr) - o.lv) < 2.5, `${n}: громкость ${A.loud(d, sr)}`);
    }
});
test('варианты одного звука различаются', () => {
  for (const [n, o] of Object.entries(A.SHOTS)) {
    if ((o.n ?? 1) < 2) continue;
    const a = cook(n, 0).d,
      b = cook(n, 1).d;
    let e = 0,
      q = 0;
    for (let i = 0; i < a.length; i++) {
      e += (a[i] - b[i]) ** 2;
      q += a[i] ** 2;
    }
    assert.ok(e > q * 0.02, n);
  }
});
test('петли бесшовны и ровные', () => {
  for (const n of Object.keys(A.BEDS)) {
    const { d, sr } = cook(n),
      p = peak(d);
    assert.ok(d.every(Number.isFinite), n);
    // стык не заметнее обычного хода сигнала
    let step = 0;
    for (let i = 1; i < d.length; i++) step = Math.max(step, Math.abs(d[i] - d[i - 1]));
    assert.ok(Math.abs(d[0] - d.at(-1)) <= step, `${n}: шов`);
    assert.ok(p < 0.95, `${n}: пик ${p}`);
    const half = d.length >> 1,
      k = A.loud(d.subarray(0, half), sr, true) - A.loud(d.subarray(half), sr, true);
    assert.ok(Math.abs(k) < 2.5, `${n}: перекос ${k}`);
  }
});
test('удар металла — негармонический ряд мод', () => {
  for (const [n, lo] of [
    ['clank', 250],
    ['partDrop', 350],
    ['slug', 1200],
    ['knock', 200],
  ]) {
    const f = peaks(cook(n), lo, 9000);
    assert.ok(f.length >= 5, `${n}: мод ${f.length}`);
    // доля пиков, далёких от целых кратных нижнего
    const odd = f.slice(1).filter(x => Math.abs(x / f[0] - Math.round(x / f[0])) > 0.06);
    assert.ok(odd.length >= f.length * 0.4, `${n}: ${f.map(Math.round)}`);
  }
});
/** Сколько треть-октав от 400 Гц до 12 кГц не слабее сильнейшей на 24 дБ. */
const width = ({ d, sr }) => {
  const b = [];
  for (let f = 400; f < 12000; f *= 1.26) {
    let e = 0;
    for (let k = 0; k < 24; k++) e += power(d, sr, f * 1.26 ** (k / 24), 8192 * (k % 6), 4096);
    b.push(e);
  }
  const top = Math.max(...b);
  return b.filter(x => x > top / 250).length / b.length;
};
test('газ и рез — широкая полоса', () => {
  for (const n of ['gas', 'silk', 'rough']) assert.ok(width(cook(n)) > 0.85, `${n} ${width(cook(n))}`);
});
test('рваный рез хлопает, чистый ровен', () => {
  const crest = ({ d, sr }) => {
    const w = Math.round(sr * 0.03),
      e = [];
    for (let i = 0; i + w < d.length; i += w) {
      let s = 0;
      for (let j = 0; j < w; j++) s += d[i + j] ** 2;
      e.push(10 * Math.log10(s / w));
    }
    e.sort((a, b) => a - b);
    return e[Math.floor(e.length * 0.95)] - e[Math.floor(e.length * 0.05)];
  };
  assert.ok(crest(cook('silk')) < 3.5, `чистый ${crest(cook('silk'))}`);
  assert.ok(crest(cook('rough')) > 8, `рваный ${crest(cook('rough'))}`);
});
test('мелодии: такты полные, сильная доля в аккорде, три разные станции', () => {
  assert.equal(A.STATIONS.length, 3);
  for (const st of A.STATIONS) {
    const s = A.score(st);
    assert.ok(s.bars.length >= 16 && s.bars.length <= 32, st);
    assert.equal(s.chords.length, s.bars.length, st);
    assert.ok(s.chords.every(Boolean), st);
    let off = 0,
      all = 0;
    s.bars.forEach((b, i) => {
      for (const q of b) {
        assert.ok(q.at >= i * s.beats && q.at + q.len <= (i + 1) * s.beats + 1e-6, `${st}, такт ${i + 1}`);
        assert.ok(q.n >= 58 && q.n <= 84, `${st}, такт ${i + 1}: нота ${q.n}`);
        if (q.at !== i * s.beats) continue;
        all++;
        const t = s.chords[i].map(n => n % 12),
          d = q.n % 12;
        if (!t.includes(d)) off++;
        assert.ok(t.includes(d) || !t.some(x => (x + 1) % 12 === d), `${st}, такт ${i + 1}: резкая нота ${q.n}`);
      }
    });
    assert.ok(off <= all * 0.35, `${st}: вне аккорда ${off} из ${all}`);
  }
});
test('проход радио: длина, сила, каждый раз новый, стык в тишине', () => {
  for (const st of A.STATIONS) {
    const a = run(A.play(st, 1, 0)),
      b = run(A.play(st, 2, 0));
    assert.ok(a.sec > 35 && a.sec < 60, st);
    assert.ok(a.d.length > a.sec * A.RSR && peak(a.d) < 0.95 && a.d.every(Number.isFinite), st);
    assert.ok(Math.abs(a.d.at(-1)) < 1e-3, st);
    assert.ok(
      a.d.some((x, i) => Math.abs(x - b.d[i]) > 0.05),
      st,
    );
  }
});

// ——— тракт на поддельном Web Audio
function fake() {
  const live = new Set();
  let sources = [];
  class Param {
    value = 0;
    setValueAtTime(v) {
      assert.ok(Number.isFinite(v));
      this.value = v;
    }
    setTargetAtTime(v, t, k) {
      assert.ok(Number.isFinite(v) && Number.isFinite(t) && k > 0);
      this.value = v;
    }
  }
  class Node {
    constructor(ac) {
      this.ac = ac;
      for (const p of ['gain', 'frequency', 'Q', 'pan', 'playbackRate', 'threshold', 'knee', 'ratio', 'attack', 'release'])
        this[p] = new Param();
    }
    connect(n) {
      live.add(this);
      return n;
    }
    disconnect() {
      live.delete(this);
    }
    start(t = 0) {
      this.from = Math.max(t, this.ac.currentTime);
      sources.push(this);
    }
    stop(t) {
      this.till = t;
    }
  }
  class AC {
    currentTime = 0;
    sampleRate = 48000;
    state = 'suspended';
    destination = new Node(this);
    calls = [];
    createBuffer(c, n, sr) {
      const ch = Array.from({ length: c }, () => new Float32Array(n));
      return { duration: n / sr, length: n, getChannelData: i => ch[i], copyToChannel: (d, i) => ch[i].set(d) };
    }
    async resume() {
      this.state = 'running';
      this.calls.push('resume');
    }
    async suspend() {
      this.state = 'suspended';
      this.calls.push('suspend');
    }
    go(dt) {
      if (this.state !== 'running') return;
      this.currentTime += dt;
      const end = sources.filter(
        s => Math.min(s.till ?? Infinity, s.loop ? Infinity : s.from + s.buffer.duration / s.playbackRate.value) <= this.currentTime,
      );
      sources = sources.filter(s => !end.includes(s));
      for (const s of end) s.onended?.();
    }
    get playing() {
      return sources.length;
    }
  }
  for (const n of ['Gain', 'BiquadFilter', 'StereoPanner', 'BufferSource', 'Convolver', 'WaveShaper', 'DynamicsCompressor'])
    AC.prototype['create' + n] = function () {
      return new Node(this);
    };
  return { AC, live };
}
function scene(qa = true) {
  const { AC, live } = fake(),
    on = {};
  let made = null;
  globalThis.window = {
    AudioContext: class extends AC {
      constructor() {
        super();
        made = this;
      }
    },
  };
  globalThis.document = { hidden: false, addEventListener: (n, f) => (on[n] = f) };
  globalThis.addEventListener = (n, f) => (on[n] = f);
  const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -9, 1],
    ctx = {
      camera: { matrixWorldInverse: { elements: I }, projectionMatrix: { elements: [2.4, 0, 0, 0, 0, 4.3] } },
      env: { night: 0, power: 1, powerTo: 1, studio: 0, arc: { pos: { x: 0.5, y: 0.9, z: -0.9 }, k: 0 } },
      events: new A.Emitter(),
      quality: { mobile: false },
      qa,
    },
    s = new A.Sound(ctx);
  while (s.bank.left) s.bank.work(100);
  const go = async (sec, f) => {
    for (let i = 0; i < sec * 30; i++) {
      f?.(i);
      s.update(1 / 30);
      made?.go(1 / 30);
      if (i % 30 === 0) await null;
    }
  };
  return { s, ctx, live, on, go, ac: () => made };
}
test('до первого касания контекста нет', async () => {
  const { s, go, ac } = scene();
  s.play('clank');
  s.loop('laser', 1);
  s.radio(true);
  await go(1);
  assert.equal(ac(), null);
  s.unlock();
  assert.equal(ac().state, 'running');
});
test('голосов не больше 24, после тишины узлы отпущены', async () => {
  const { s, live, go, ac } = scene();
  s.unlock();
  await go(0.2);
  const base = live.size;
  let most = 0;
  await go(4, i => {
    for (let q = 0; q < 6; q++) s.play(SOUNDS[(i * 6 + q) % SOUNDS.length], { pos: { x: 1, y: 1, z: 0 } });
    for (const l of LOOPS) s.loop(l, 1, 0.5);
    if (i === 5) s.radio(true);
    most = Math.max(most, s.engine.count + s.engine.held);
  });
  assert.ok(most <= 25, `голосов ${most}`);
  for (const l of LOOPS) s.loop(l, l === 'hall' ? 1 : 0);
  s.radio(false);
  s.next = { far: 1e9, bird: 1e9, cricket: 1e9, jet: 1e9 };
  await go(10);
  assert.equal(s.engine.count, 0);
  assert.equal(s.engine.held, 2);
  assert.equal(ac().playing, 2, 'лишние источники');
  assert.ok(live.size <= base, `узлы текут: ${base} → ${live.size}`);
});
test('скрытая вкладка и выключенный звук останавливают контекст', async () => {
  const { s, on, go, ac } = scene();
  s.unlock();
  await go(0.2);
  document.hidden = true;
  on.visibilitychange();
  assert.equal(ac().state, 'suspended');
  document.hidden = false;
  on.visibilitychange();
  assert.equal(ac().state, 'running');
  s.mute(true);
  assert.equal(s.engine.master.gain.value, 0);
  assert.equal(ac().state, 'running', 'сначала угасание');
  await go(0.3);
  assert.equal(ac().state, 'suspended');
  s.play('crash');
  assert.equal(s.engine.count, 0);
  s.mute(false);
  assert.equal(ac().state, 'running');
  assert.equal(s.engine.master.gain.value, 1);
});
test('события: звук есть, но игра не перебивается', async () => {
  const { s, ctx, go } = scene(),
    log = [];
  s.unlock();
  s.next = { far: 1e9, bird: 1e9, cricket: 1e9, jet: 1e9 };
  const shot = s.shot.bind(s);
  s.shot = (n, ...a) => (log.push(n), shot(n, ...a));
  ctx.events.emit('step', { id: 'x' });
  ctx.events.emit('pose', { from: 'home', to: 'bed' });
  await go(0.5);
  assert.deepEqual(log.sort(), ['paper', 'whoosh']);
  log.length = 0;
  s.play('win');
  ctx.events.emit('shop', { what: 'done' });
  await go(0.5);
  assert.deepEqual(log, ['win']);
});
test('радио: каждый раз следующая станция, проходы идут встык', async () => {
  const { s, go, ac } = scene();
  s.unlock();
  const seen = [];
  for (let i = 0; i < 4; i++) {
    s.radio(true);
    assert.ok(s.radioOn);
    seen.push(s.tuner.station);
    s.radio(false);
  }
  assert.deepEqual(seen, [0, 1, 2, 0]);
  s.radio(true);
  await go(55);
  assert.ok(ac().playing >= 3, 'музыка не продолжилась');
});
test('радио выключили при выключенном звуке — после включения тишина', async () => {
  const { s, go, ac } = scene();
  s.unlock();
  s.loop('hall', 0);
  s.next = { far: 1e9, bird: 1e9, cricket: 1e9, jet: 1e9 };
  s.radio(true);
  await go(3);
  s.mute(true);
  await go(0.5);
  s.radio(false);
  s.mute(false);
  await go(3);
  assert.equal(ac().playing, 0);
  assert.equal(s.engine.held, 0);
});
