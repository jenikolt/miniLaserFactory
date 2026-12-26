// Сквозная проверка: заказ → … → отгрузка, перезагрузка на середине, музей, экскурсия. Время идёт через tick(), поэтому быстро.
// node qa/play.mjs [--size=390x844 --touch] [--part=game|views] [--quality=1] [--only=…]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { bundle, ROOT } from '../tools/bundle.mjs';
import { attach, slot } from '../tools/page.mjs';
const a = Object.fromEntries(
    process.argv
      .slice(2)
      .map(s => s.replace(/^--/, '').split('='))
      .map(([k, v]) => [k, v ?? '1']),
  ),
  [w, h] = (a.size ?? '1280x720').split('x').map(Number),
  tag = `play-${w}x${h}`,
  out = path.join(ROOT, 'qa/shots'),
  errors = [],
  t0 = Date.now();
mkdirSync(out, { recursive: true });
const built = await bundle({ only: a.only?.split(',') }),
  free = await slot();
let b;
const must = (ok, text) => {
  console.log(ok ? '  да ' : '  НЕТ', text);
  if (!ok) errors.push('не выполнено: ' + text);
};
try {
  b = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'],
  });
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: !!a.touch, isMobile: !!a.touch });
  p.setDefaultTimeout(6000);
  p.on('pageerror', e => errors.push(e.stack?.slice(0, 500)));
  p.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 400)));
  p.on('response', r => r.status() >= 400 && errors.push(r.status() + ' ' + r.url()));
  await attach(p, built);
  const open = async () => {
      await p.goto(`http://qa.local/?qa&quality=${a.quality ?? 1}`);
      await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
    },
    /** Прокрутить sec секунд сцены или до условия. */
    run = (sec, until = '') =>
      p.evaluate(
        async ([sec, until]) => {
          const f = until ? new Function('g', 'return ' + until) : null;
          for (let i = 0; i < sec * 30; i++) {
            __mlf.tick(1 / 30);
            if (i % 5 === 0) await new Promise(r => setTimeout(r));
            if (f && f(__mlf.ctx.game)) return true;
          }
          return !f;
        },
        [sec, until],
      ),
    shot = async n => {
      await p.evaluate(() => __mlf.step(1 / 60, 1));
      await p.screenshot({ path: path.join(out, `${tag}-${n}.png`) });
    },
    click = (text, scope = '#panel') => p.locator(`${scope} button:visible`, { hasText: text }).first().click(),
    title = () => p.locator('#body h2').first().textContent(),
    step = () => p.evaluate(() => __mlf.ctx.game.save.run?.step ?? 'order'),
    settle = (sec = 40) => run(sec, '!g.locked'),
    small = () =>
      p.evaluate(() =>
        [...document.querySelectorAll('button:not(#grip)')]
          .filter(e => e.offsetParent && e.getBoundingClientRect().width && getComputedStyle(e).visibility !== 'hidden')
          .map(e => ({ t: e.textContent.trim().slice(0, 20), r: e.getBoundingClientRect() }))
          .filter(e => e.r.height < 26 || e.r.width < 38)
          .map(e => `${e.t} ${e.r.width | 0}×${e.r.height | 0}`),
      ),
    wide = () =>
      p.evaluate(() =>
        [...document.querySelectorAll('#body, dialog')]
          .filter(e => e.scrollWidth > e.clientWidth + 1)
          .map(e => `${e.id || 'dialog'} ${e.scrollWidth}>${e.clientWidth}`),
      ),
    look = async n => {
      const s = await small(),
        o = await wide();
      must(!s.length && !o.length, `${n}: кнопки и ширина ${[...s, ...o].join('; ')}`);
      await shot(n);
    };
  await open();
  await shot('00-title');
  if ((a.part ?? 'game') === 'game') {
    await click('Начать смену', '#starts');
    await run(2);
    await look('01-orders');
    await p.locator('#panel .card').first().click();
    await look('02-letter');
    await click('Взять заказ');
    await run(1.5);
    await look('03-cam');
    await click('Программа готова');
    must((await step()) === 'start', 'первая смена начинается с запуска цеха');
    await run(2);
    await p.locator('.checks button').nth(2).click();
    must(await p.evaluate(() => __mlf.ctx.game.save.on.length === 0), 'неверный порядок запуска не проходит');
    for (let i = 0; i < 5; i++) {
      await p.locator('.checks button').nth(i).click();
      must(await settle(10), `устройство ${i + 1} включилось`);
      if (i === 2) await look('04-start');
    }
    await run(1);
    must(await p.evaluate(() => __mlf.ctx.env.power === 1), 'питание подано');
    await click('К режущей голове');
    await run(2);
    // сопло по подсказке модели, стекло новое, центровка винтами
    await p.evaluate(() => {
      const g = __mlf.ctx.game;
      g.save.head.off = [0.2, -0.14];
    });
    await look('05-nozzle');
    await click('Стекло');
    await look('06-glass');
    await click('Поставить новое');
    await click('Центровка');
    await click('Импульс');
    await run(0.5);
    await look('07-center');
    await click(/Голова готова|Оставить как есть/);
    must((await step()) === 'load', 'после головы идём за металлом');
    await run(3);
    await look('08-rack');
    const good = await p.evaluate(() => {
      const g = __mlf.ctx.game;
      return [...document.querySelectorAll('.checks button')].length === 5 && g.spec;
    });
    must(!!good, 'пять кассет на выбор');
    for (let i = 0; i < 5; i++) {
      await p.locator('.checks button').nth(i).click();
      await settle(20);
      if (i === 0) await look('09-cassette');
      await click('Берём этот');
      if (await p.evaluate(() => __mlf.ctx.game.locked || __mlf.ctx.game.run.step !== 'load')) break;
      await click('Задвинуть');
      await settle(20);
    }
    await run(6);
    await shot('10-crane');
    must(await run(90, "g.save.run.step === 'trial'"), 'кран положил лист, стол въехал');
    await run(3);
    await look('11-tune');
    // лучший режим берём у модели и ставим через сохранённый рецепт
    await click('Пробный рез');
    must(await settle(60), 'проба закончилась');
    await run(2);
    await look('12-trial');
    must(await p.evaluate(() => !!__mlf.ctx.game.run.trial), 'результат пробы записан');
    // замечания переживают правку режима, а неполадки головы исправляются прямо отсюда
    const tips = () => p.evaluate(() => [...document.querySelectorAll('.advice li')].map(e => e.textContent).join('|')),
      before = await tips();
    must(before.length > 0, 'замечания пробы видны');
    await p.locator('#body input[type=range]').first().focus();
    await p.keyboard.press('ArrowRight');
    must((await tips()) === before, 'замечания остаются после правки режима');
    must(await p.locator('#foot button', { hasText: 'Пробный рез' }).isVisible(), 'после правки нужна новая проба');
    await look('12-tuned');
    await click('Спросить режим у мастера');
    must(
      await p.evaluate(() => {
        const g = __mlf.ctx.game,
          i = __mlf.sim.ideal(g.order.mat, g.order.t);
        return Object.keys(i).every(k => g.run.set[k] === i[k]) && __mlf.sim.evaluate(g.order.mat, g.order.t, g.run.set).score >= 90;
      }),
      'мастер подставляет хороший режим',
    );
    must((await tips()) === before, 'после подсказки мастера замечания на месте');
    await click('Отцентровать луч');
    must((await step()) === 'head' && (await p.locator('#panel', { hasText: 'Винт X' }).count()) === 1, 'кнопка открывает центровку');
    await run(2);
    await look('12-fix');
    await p.evaluate(() => (__mlf.ctx.game.save.head.off = [0, 0]));
    await click('Вернуться к пробе');
    must((await step()) === 'trial' && (await tips()).length > 0, 'возврат к пробе, замечания на месте');
    must((await p.locator('.advice li.done').count()) > 0, 'исправленное отмечено');
    await run(2);
    await look('12-back');
    await p.evaluate(() => {
      const g = __mlf.ctx.game;
      g.save.head.glass = 0.35;
      g.open('trial');
    });
    await click('Заменить стекло');
    await click('Поставить новое стекло');
    must(await p.evaluate(() => __mlf.ctx.game.save.head.glass === 0), 'стекло меняется прямо с пробы');
    await click('Вернуться к пробе');
    must((await p.locator('#panel button', { hasText: 'Заменить стекло' }).count()) === 0, 'после замены стекло чистое');
    await p.evaluate(
      ideal => {
        const g = __mlf.ctx.game;
        g.save.head = { glass: 0, off: [0, 0], ...ideal.nozzle(g.order.mat, g.order.t) };
        g.save.recipes[g.order.mat + g.order.t] = ideal.set(g.order.mat, g.order.t);
        g.open('trial');
      },
      await p.evaluateHandle(() => ({ set: __mlf.sim.ideal, nozzle: __mlf.sim.bestNozzle })),
    );
    await click('Взять режим из журнала');
    await click('Пробный рез');
    await settle(60);
    const score = await p.evaluate(() => __mlf.ctx.game.run.trial.score);
    must(score >= 90, `хороший режим даёт три звезды (${score})`);
    await p.evaluate(() => {
      const g = __mlf.ctx.game;
      g.run.cam.comp = Math.round((g.run.trial.kerf / 2) * 100) / 100;
    });
    await look('13-good');
    await click('Резать лист');
    await run(2);
    await look('14-ready');
    await click('Пуск');
    must(await run(20, 'g.cutter.running'), 'рез начался');
    await run(6);
    await look('15-cut');
    const eye = () =>
        p.evaluate(() =>
          __mlf.ctx.camera.position
            .toArray()
            .map(v => v.toFixed(3))
            .join(),
        ),
      eye0 = await eye();
    await run(3);
    must((await eye()) === eye0, 'камера при резе стоит на месте');
    await click('×16');
    for (let i = 0; i < 4; i++) {
      await run(120, "g.save.run.step !== 'cut' || document.querySelector('.choices')");
      if ((await step()) !== 'cut') break;
      await look('16-incident');
      await p.locator('.choices button').first().click();
      await click('Продолжить рез');
      await click('×16');
    }
    must((await step()) === 'unload', 'лист вырезан');
    await settle(30);
    // перезагрузка посреди смены
    await open();
    await click('Начать смену', '#starts');
    await settle(30);
    must((await step()) === 'unload' && (await p.evaluate(() => __mlf.ctx.entities.sheet.left() > 0)), 'после перезагрузки лист на месте');
    await look('17-unload');
    await click('Выбить все');
    must(await run(60, "document.querySelector('#body h2').textContent.includes('каркас')"), 'детали выбиты');
    await shot('18-frame');
    await click('Каркас в лом');
    must(await run(90, "g.save.run.step === 'check'"), 'каркас в ломе');
    await run(2);
    await look('19-dross');
    await click('На шлифовку');
    await settle(60);
    await run(2);
    await p.locator('#body input[type=range]').evaluate(i => {
      i.value = '100';
      i.dispatchEvent(new Event('input'));
    });
    await run(1);
    await look('20-qc');
    await click('Принять партию');
    await run(2);
    await click('Упаковать');
    await run(4);
    await shot('21-ship');
    must(await settle(120), 'заказ уехал');
    await run(1);
    await look('22-bill');
    must(
      await p.evaluate(() => {
        const s = __mlf.ctx.game.save;
        return s.done === 1 && s.cash > 0 && !s.run && Object.values(s.stars)[0] === 3;
      }),
      'заказ оплачен, три звезды',
    );
    await click('Следующий заказ');
    await run(2);
    must((await title()) === 'Выберите заказ', 'можно брать следующий');
  } else {
    await click('Экскурсия', '#starts');
    let n = 0;
    for (; n < 60 && (await p.locator('#foot button').count()); n++) {
      await run(2.2);
      if (n % 4 === 0) await look('t' + String(n).padStart(2, '0'));
      const last = await p.locator('#foot button', { hasText: 'К работе' }).count();
      await p.locator('#foot button').last().click();
      if (last) break;
    }
    must((await title()) === 'Выберите заказ', `экскурсия из ${n + 1} кадров пройдена`);
    await p.locator('#nav button').nth(1).click();
    for (const [i, name] of ['Источник', 'Голова', 'Рез', 'Привод'].entries()) {
      await p.locator('#panel .seg').first().locator('button', { hasText: name }).click();
      await run(3);
      await look(`x${i}`);
    }
    await click('Вернуться в цех');
    await run(2);
    await p.locator('#nav button').nth(2).click();
    await look('j0');
    await p.locator('.cardrow').first().click();
    await look('j1');
    await p.keyboard.press('Escape');
    await p.locator('#nav button').nth(5).click();
    await look('m0');
    await p.keyboard.press('Escape');
    await click('Свой эскиз');
    const c = await p.locator('.pad').boundingBox();
    await p.mouse.move(c.x + c.width * 0.3, c.y + c.height * 0.5);
    await p.mouse.down();
    for (let i = 0; i <= 40; i++)
      await p.mouse.move(c.x + c.width * (0.5 - 0.2 * Math.cos((i / 40) * 6.2)), c.y + c.height * (0.5 - 0.3 * Math.sin((i / 40) * 6.2)));
    await p.mouse.up();
    await look('s0');
    must(await p.locator('#foot .main').isEnabled(), 'эскиз принят');
  }
} catch (e) {
  errors.push(String(e.stack ?? e).slice(0, 700));
} finally {
  await b?.close();
  free();
}
const list = [...new Set(errors)];
console.log(list.length ? 'ОШИБКИ:\n' + list.join('\n') : 'Проверка пройдена.', `${((Date.now() - t0) / 1000).toFixed(0)} с`);
process.exit(list.length ? 1 : 0);
