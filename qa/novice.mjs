// Новичок: делает только то, что видно на панели, — жмёт главную кнопку, перебирает список, двигает ползунок. Должен сдать заказ.
// node qa/novice.mjs [--size=390x844 --touch] [--quality=0]
import { chromium } from 'playwright-core';
import { bundle } from '../tools/bundle.mjs';
import { attach, slot } from '../tools/page.mjs';
const a = Object.fromEntries(process.argv.slice(2).map(s => (m => [m[1], m[2] || '1'])(s.match(/^--([^=]+)=?(.*)$/)))),
  [w, h] = (a.size ?? '1280x720').split('x').map(Number),
  errors = [],
  way = [];
const built = await bundle({}),
  free = await slot(),
  b = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'],
  });
try {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: !!a.touch, isMobile: !!a.touch });
  p.setDefaultTimeout(5000);
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 300)));
  await attach(p, built);
  await p.goto(`http://qa.local/?qa&quality=${a.quality ?? 0}`);
  await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
  const live = sec =>
      p.evaluate(async sec => {
        for (let i = 0; i < sec * 30; i++) {
          __mlf.tick(1 / 30);
          if (i % 5 === 0) await new Promise(r => setTimeout(r));
        }
      }, sec),
    press = l => (a.touch ? l.tap() : l.click()),
    title = () => p.locator('#body h2').first().textContent(),
    tried = {};
  await press(p.locator('#go'));
  let done = false;
  for (let i = 0; i < 160 && !done; i++) {
    await live(1.5);
    if (await p.evaluate(() => __mlf.ctx.game.locked)) continue;
    const t = await title();
    if (way.at(-1) !== t) way.push(t);
    if ((done = t === 'Заказ сдан')) break;
    const n = (tried[t] = (tried[t] ?? -1) + 1),
      list = p.locator('#body .card:visible, #body .choices button:visible, #body .checks button:enabled:visible'),
      count = await list.count(),
      main = p.locator('#foot button.main:enabled:visible').last(),
      ask = p.locator('#body button:visible', { hasText: 'Спросить режим у мастера' }),
      slide = p.locator('#body input[type=range]:visible').first();
    if (t === 'Идёт рез') {
      await press(p.locator('#foot button', { hasText: '×16' }));
      await live(6);
    } else if (t === 'Проверьте размер' && !(await p.locator('#foot button').count()))
      await slide.evaluate(q => ((q.value = '100'), q.dispatchEvent(new Event('input'))));
    else if (t === 'Подберите режим' && n % 2 === 1 && (await main.textContent()) === 'Пробный рез') {
      await press(ask);
      await press(main);
    } else if (/^Кассета/.test(t)) {
      await press(main);
      await live(1);
      if (!(await p.evaluate(() => __mlf.ctx.game.locked)) && (await title()) === t)
        await press(p.locator('#foot button', { hasText: 'Задвинуть' }));
    } else if (await main.count()) await press(main);
    else if (count) await press(list.nth(n % count));
    else if (await p.locator('#foot button:enabled:visible').count()) await press(p.locator('#foot button:enabled:visible').last());
  }
  if (!done) errors.push('новичок застрял: ' + (await title()));
  else console.log(await p.evaluate(() => `звёзды ${Object.values(__mlf.ctx.game.save.stars)}, касса ${__mlf.ctx.game.save.cash}`));
} catch (e) {
  errors.push(String(e.stack ?? e).slice(0, 500));
} finally {
  await b.close();
  free();
}
console.log(way.join(' → '));
console.log(errors.length ? 'ОШИБКИ:\n' + [...new Set(errors)].join('\n') : 'Новичок дошёл до конца.');
process.exit(errors.length ? 1 : 0);
