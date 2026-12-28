// Цена игры: живой цикл в готовой сборке dist/site, общий вид, рез и зона реза в музее. node qa/profile.mjs [--quality=2] [--touch] [--cpu=4] [--dpr=3]
// Сначала node tools/build.mjs. --cpu — замедление процессора средствами Chrome (телефон ≈ 4).
import { chromium } from 'playwright-core';
import { serve } from '../tools/serve.mjs';
const a = Object.fromEntries(process.argv.slice(2).map(s => (m => [m[1], m[2] || '1'])(s.match(/^--([^=]+)=?(.*)$/)))),
  s = await serve(),
  b = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'],
  });
try {
  const ctx = await b.newContext({
      viewport: a.touch ? { width: 844, height: 390 } : { width: 1600, height: 900 },
      deviceScaleFactor: +(a.dpr ?? (a.touch ? 3 : 1)),
      hasTouch: !!a.touch,
      isMobile: !!a.touch,
    }),
    p = await ctx.newPage(),
    bad = [];
  p.on('pageerror', e => bad.push(e.message));
  p.on('console', m => m.type() === 'error' && bad.push(m.text()));
  p.on('requestfailed', r => bad.push('запрос ' + r.url()));
  const t0 = Date.now();
  await p.goto(`http://127.0.0.1:${s.address().port}/?live&quality=${a.quality ?? (a.touch ? 1 : 2)}`);
  const cdp = await ctx.newCDPSession(p);
  if (a.cpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: +a.cpu });
  await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
  console.log(`загрузка ${((Date.now() - t0) / 1000).toFixed(1)} с`);
  await p.locator('#go').click();
  await p.waitForTimeout(1500);
  await cdp.send('Performance.enable');
  const busy = async () => (await cdp.send('Performance.getMetrics')).metrics.find(m => m.name === 'TaskDuration').value,
    part = async (name, act) => {
      const f0 = await p.evaluate(() => [__mlf.frames, __mlf.perf.cpu, performance.now()]),
        c0 = await busy();
      await act();
      await p.waitForTimeout(6000);
      const f1 = await p.evaluate(() => [__mlf.frames, __mlf.perf.cpu, performance.now(), __mlf.stage.scale]),
        c1 = await busy(),
        sec = (f1[2] - f0[2]) / 1000,
        n = f1[0] - f0[0];
      console.log(
        `${name}: ${(n / sec).toFixed(0)} к/с, ${((f1[1] - f0[1]) / n).toFixed(1)} мс процессора на кадр, поток занят ${(((c1 - c0) / sec) * 100).toFixed(0)}%, масштаб ${f1[3].toFixed(2)}`,
      );
    };
  const pose = v => p.evaluate(v => __mlf.ctx.rig.go(v, { instant: true }), v);
  await part('общий вид', () => pose('home'));
  await part('ночь, цех работает', () => p.evaluate(() => __mlf.set(1, 1)));
  await part('рез листа', () =>
    p.evaluate(async () => {
      const g = __mlf.ctx.game,
        o = {
          id: 'x',
          who: 'Проверка',
          what: '',
          letter: '',
          part: 'gear',
          mat: 'steel',
          t: 6,
          n: 12,
          pay: 1,
          tol: 0.3,
          edge: 0,
          cards: [],
          from: 0,
        },
        set = __mlf.sim.ideal('steel', 6);
      __mlf.set(0, 1);
      g.save.on = ['breaker', 'chiller', 'filter', 'source', 'gas'];
      g.save.run = {
        step: 'cut',
        order: o,
        cam: { gap: 12, joints: 1, order: 'spread', comp: 0.18 },
        set,
        tested: '',
        trial: __mlf.sim.evaluate('steel', 6, set),
        trials: 1,
        extra: [],
        loss: 0,
        misfit: null,
        job: null,
        dross: 0,
        accepted: false,
        loaded: true,
      };
      g.open('cut');
      [...document.querySelectorAll('#foot button')].at(-1).click();
      for (let i = 0; i < 80 && !g.cutter.running; i++) await new Promise(r => setTimeout(r, 100));
    }),
  );
  await part('зона реза в музее', async () => {
    await p.evaluate(() => (__mlf.ctx.game.cutter.stop(), __mlf.ctx.game.open('trial')));
    await pose('xCut');
  });
  const bytes = await p.evaluate(() => performance.getEntriesByType('resource').reduce((n, r) => n + r.transferSize, 0));
  console.log(
    `передано ${(bytes / 1048576).toFixed(1)} МБ; сервис-воркер: ${await p.evaluate(async () => !!(await navigator.serviceWorker?.getRegistration()))}`,
  );
  if (bad.length) console.log('ОШИБКИ', [...new Set(bad)].slice(0, 6));
} finally {
  await b.close();
  s.close();
}
