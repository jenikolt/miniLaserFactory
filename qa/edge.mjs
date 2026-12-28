// Крайние случаи: перезагрузка посреди реза, отказ, скидка за размер, отмена переходов, разборка, клавиши, качество. Сохранение у каждого запуска своё.
// node qa/edge.mjs [--part=save|nav] [--size=390x844 --touch]
import { chromium } from 'playwright-core';
import { bundle } from '../tools/bundle.mjs';
import { attach, slot } from '../tools/page.mjs';
const a = Object.fromEntries(process.argv.slice(2).map(s => (m => [m[1], m[2] || '1'])(s.match(/^--([^=]+)=?(.*)$/)))),
  [w, h] = (a.size ?? '1280x720').split('x').map(Number),
  errors = [],
  t0 = Date.now(),
  must = (ok, text) => {
    console.log(ok ? '  да ' : '  НЕТ', text);
    if (!ok) errors.push(text);
  };
const built = await bundle({}),
  free = await slot(),
  b = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'],
  });
try {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: !!a.touch, isMobile: !!a.touch });
  p.setDefaultTimeout(6000);
  p.on('pageerror', e => errors.push(e.stack?.slice(0, 500)));
  p.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 400)));
  await attach(p, built);
  const open = async (q = 'quality=0', start = true) => {
      await p.goto(`http://qa.local/?qa&${q}`);
      await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
      if (start) await click('Начать смену', '#starts');
      if (start) await run(1);
    },
    run = (sec, until = '') =>
      p.evaluate(
        async ([sec, until]) => {
          const f = until ? new Function('g', 'return ' + until) : null;
          for (let i = 0; i < sec * 30; i++) {
            if (f && f(__mlf.ctx.game)) return true;
            __mlf.tick(1 / 30);
            if (i % 5 === 0) await new Promise(r => setTimeout(r));
          }
          return !f;
        },
        [sec, until],
      ),
    click = (text, scope = '#panel') => p.locator(`${scope} button:visible`, { hasText: text }).first().click(),
    title = () => p.locator('#body h2').first().textContent(),
    get = f => p.evaluate(f),
    /** Записать смену и перезагрузить страницу. */
    seed = async (id, o = {}, q) => {
      await p.evaluate(
        ([o, orders]) => {
          const S = __mlf.sim,
            order = orders,
            set = S.ideal(order.mat, order.t),
            head = { glass: 0, off: [0, 0], ...S.bestNozzle(order.mat, order.t), ...o.head },
            trial = S.evaluate(order.mat, order.t, set, head);
          localStorage.setItem(
            'mlf:game',
            JSON.stringify({
              cash: 20000,
              done: 1,
              on: ['breaker', 'chiller', 'filter', 'source', 'gas'],
              head,
              ...o.save,
              run: {
                step: 'cut',
                order,
                set,
                tested: '',
                trial,
                trials: 1,
                extra: [],
                loss: 0,
                dross: 0,
                accepted: false,
                loaded: true,
                ...o.run,
                cam: { gap: 12, joints: 1, order: 'spread', comp: Math.round(trial.kerf * 50) / 100, ...o.cam },
              },
            }),
          );
        },
        [o, ORDER[id]],
      );
      await open(q);
    };
  const base = { letter: '', cards: [], from: 0, who: 'Проверка', what: 'Проверка' },
    ORDER = {
      fish: { ...base, id: 'fish', part: 'fish', mat: 'inox', t: 1, n: 24, pay: 9000, tol: 0.3, edge: 40 },
      snow: { ...base, id: 'snow', part: 'snowflake', mat: 'inox', t: 1, n: 10, pay: 10800, tol: 0.3, edge: 40 },
    };
  await open('quality=0', false);
  if ((a.part ?? 'save') === 'save') {
    const loss = () => get(() => [__mlf.ctx.game.run.loss, __mlf.ctx.game.run.extra.reduce((s, l) => s - l.sum, 0)].join()),
      go = async text => {
        await click(text);
        must(await run(20, 'g.cutter.running'), 'программа идёт');
        await click('×16');
      },
      stop = () => run(120, "document.querySelector('.choices') || g.save.run.step !== 'cut'"),
      asked = () => p.locator('.choices').count();
    await seed('fish', { cam: { joints: 0 } });
    must((await title()) === 'Всё готово к резу', 'новый лист: обычный пуск');
    await go('Пуск');
    await stop();
    must((await asked()) === 1, 'деталь встала на ребро');
    await open();
    must((await title()) === 'Рез прервался' && (await loss()) === '0,0', 'перезагрузка до ответа ничего не списала');
    must((await p.locator('#foot button', { hasText: 'пробе' }).count()) === 0, 'режим начатого листа не сменить');
    await go('Продолжить рез');
    await stop();
    await click('Пусть едет');
    must((await loss()) === '14,1400', 'ответ стоит 14 баллов и 1400 ₽');
    await open();
    must((await loss()) === '14,1400' && (await title()) === 'Рез прервался', 'перезагрузка до «Продолжить рез»');
    must(/Готово [1-9]/.test(await p.locator('#body').textContent()), 'готовые детали видны');
    await go('Продолжить рез');
    await run(0.5);
    await open();
    await go('Продолжить рез');
    await stop();
    must((await get(() => __mlf.ctx.game.run.step)) === 'unload', 'второй раз не спросили, лист вырезан');
    must((await loss()) === '14,1400', 'после всех перезагрузок сумма та же');
    must((await get(() => __mlf.ctx.entities.sheet.left())) === 24, 'все детали на листе');
    await open();
    await run(20, '!g.locked');
    must((await get(() => __mlf.ctx.entities.sheet.left())) === 24 && (await loss()) === '14,1400', 'вырезанный лист загрузился');

    await seed('fish', { save: { cash: 5000 }, head: { glass: 0.5 }, run: { step: 'head', trial: null, trials: 0, loaded: false } });
    await click('Стекло');
    await click('Поставить новое');
    const refuse = async () => {
      await p.locator('#steps').click();
      await click('Отказаться от заказа', 'dialog');
    };
    await refuse();
    must(/900 ₽.*4.100/.test(await p.locator('dialog').textContent()), 'отказ показывает потери заранее');
    await click('Работать дальше', 'dialog');
    must((await get(() => __mlf.ctx.game.save.cash)) === 5000, 'передумали: касса прежняя');
    await refuse();
    await click('Отказаться', 'dialog');
    const cash = () => get(() => [__mlf.ctx.game.save.cash, JSON.parse(localStorage.getItem('mlf:game')).cash].join());
    must((await cash()) === '4100,4100' && (await title()) === 'Выберите заказ', 'списано 900 ₽');
    await open();
    must((await cash()) === '4100,4100' && /4.100/.test(await p.locator('#cash').textContent()), 'после перезагрузки 4100 ₽ и на экране');
    must(await get(() => !__mlf.ctx.game.save.run && __mlf.ctx.game.save.head.glass === 0), 'новое стекло осталось');

    const measure = async (comp, act) => {
      await seed('snow', { run: { step: 'check', accepted: true, loaded: false }, cam: comp ? { comp } : {} });
      await p.locator('#body input[type=range]').evaluate(i => ((i.value = '100'), i.dispatchEvent(new Event('input'))));
      await click(act);
      await open();
      await click('Упаковать');
      must(await run(120, "document.querySelector('#body h2').textContent === 'Заказ сдан'"), 'заказ уехал');
      return get(() => ({
        cash: __mlf.ctx.game.save.cash,
        rows: [...document.querySelectorAll('#body dl div')].map(e => [
          e.querySelector('dt').textContent,
          +e
            .querySelector('dd')
            .textContent.replace('−', '-')
            .replace(/[^\d-]/g, ''),
        ]),
      }));
    };
    const off = await measure(0.4, 'Отдать: −2'),
      fit = await measure(undefined, 'Принять партию'),
      cut = off.rows.find(r => r[0].startsWith('Скидка за размер'));
    must(cut?.[1] < 0 && !fit.rows.some(r => r[0].startsWith('Скидка')), `размер вне допуска: скидка ${cut?.[1]} ₽`);
    for (const r of [off, fit])
      must(
        r.rows.slice(0, -1).reduce((s, q) => s + q[1], 0) === r.rows.at(-1)[1] && r.cash === 20000 + r.rows.at(-1)[1],
        'строки сходятся с кассой',
      );
  } else {
    const state = () =>
        get(() => {
          const P = __mlf;
          return {
            pose: P.rig.pose,
            studio: P.ctx.env.studio,
            hall: P.stage.groups.get('hall').visible,
            dark: +getComputedStyle(document.getElementById('fade')).opacity,
            title: document.querySelector('#body h2')?.textContent,
          };
        }),
      pause = ms => p.waitForTimeout(ms),
      calm = async (text, ok) => {
        await pause(900);
        await run(0.3);
        const s = await state();
        must(
          s.dark === 0 && (s.studio === 1) === s.pose.startsWith('x') && s.hall === (s.studio === 0) && ok(s),
          `${text}: ${JSON.stringify(s)}`,
        );
      },
      key = k => p.keyboard.press(k);
    await key('Escape');
    must((await get(() => __mlf.rig.pose)) === 'title', 'на заставке Esc никуда не ведёт');
    await seed('fish', { run: { step: 'trial' } }, 'quality=0&fade');
    await calm('проба', s => s.pose === 'xCut');
    await click('Пробный рез');
    must(await run(90, '!g.locked'), 'пробный рез с настоящим затемнением');
    await calm('проба → стол → разрез', s => s.pose === 'xCut');
    await key('KeyH');
    await pause(80);
    await key('KeyH');
    await calm('H, H', () => true);
    await get(() => localStorage.removeItem('mlf:game'));
    await open('quality=0&fade');
    for (const [name, second] of [
      ['X, X', 'KeyX'],
      ['X, Esc', 'Escape'],
      ['X, H', 'KeyH'],
    ]) {
      await key('KeyX');
      await pause(60);
      await key(second);
      await calm(name, s => s.studio === 0 && s.title === 'Выберите заказ');
      await key('Escape');
      await run(0.5);
    }
    await key('KeyX');
    await pause(60);
    await get(() => void __mlf.rig.go('office', { instant: true }));
    await calm('X и мгновенный переход', s => s.pose === 'office');
    await key('KeyX');
    await calm('назад в цех', s => s.studio === 0);
    await key('KeyX');
    for (const n of ['Голова', 'Рез', 'Привод']) {
      await p.locator('#panel .seg').first().locator('button', { hasText: n }).click();
      await pause(50);
    }
    await calm('быстрая смена экспонатов', s => s.pose === 'xMotion');

    // ползунок и клавиши
    const slider = p.locator('#body input[type=range]').first(),
      az = () => get(() => __mlf.rig.goal.az);
    await slider.focus();
    const v0 = await slider.inputValue(),
      az0 = await az();
    await key('ArrowRight');
    await p.keyboard.down('ArrowRight');
    await run(0.5);
    await p.keyboard.up('ArrowRight');
    must((await slider.inputValue()) !== v0 && (await az()) === az0, 'стрелки двигают ползунок, а не камеру');
    await key('Escape');
    await calm('Esc с ползунка', s => s.studio === 0);
    await key('KeyX');
    await calm('X', s => s.studio === 1);
    await slider.focus();
    await key('Control+KeyX');
    await calm('Ctrl+X не команда', s => s.studio === 1);
    await p.locator('#nav button').nth(5).click();
    await p.locator('dialog input[type=range]').first().focus();
    await key('KeyH');
    must((await p.locator('dialog').count()) === 1, 'в окне команды игры молчат');
    await key('Escape');
    await calm('Esc закрыл только меню', s => s.studio === 1);
    must((await p.locator('dialog').count()) === 0, 'меню закрыто');

    // разрезы → экскурсия → назад к шагу
    const menu = async () => {
      await p.locator('#nav button').nth(5).click();
      return p.locator('dialog button', { hasText: 'Экскурсия' });
    };
    await (await menu()).click();
    must(/Экскурсия, 1/.test(await p.locator('#steps').textContent()), 'экскурсия открылась из разрезов');
    must(await (await menu()).isDisabled(), 'вторую экскурсию из первой не начать');
    await key('Escape');
    await click('Дальше');
    await key('Escape');
    await calm('после экскурсии', s => s.title === 'Выберите заказ');
    await seed('fish', { run: { step: 'cut' } });
    const keep = () => get(() => JSON.stringify([__mlf.ctx.game.save.cash, __mlf.ctx.game.save.run]));
    const was = await keep();
    await key('KeyX');
    await run(0.5);
    await (await menu()).click();
    for (let i = 0; i < 60 && !(await p.locator('#foot button', { hasText: 'К работе' }).count()); i++)
      await p.locator('#foot button').last().click();
    await click('К работе');
    await run(0.5);
    must((await keep()) === was && (await title()) === 'Всё готово к резу', 'экскурсия до конца: заказ прежний');
    await click('Пуск');
    await run(20, 'g.cutter.running');
    must(await (await menu()).isDisabled(), 'во время реза экскурсия закрыта');
    await key('Escape');

    // разборка: улетающая деталь не трогает чужую панель
    await seed('fish', { run: { step: 'unload' } });
    await run(30, "!g.locked && document.querySelector('#body h2').textContent === 'Выбейте детали'");
    await get(() => void document.querySelector('#foot button').click());
    await get(() => void document.querySelector('#foot button').click());
    await run(0.5);
    must(await p.locator('#foot button').first().isDisabled(), '«Выбить все» второй раз не нажать');
    await key('KeyX');
    await run(6);
    must((await title()) === 'Волоконный лазер', 'разрезы не перебиты разборкой');
    await key('KeyX');
    await run(30, "!g.locked && document.querySelector('#body h2').textContent === 'Выбейте детали'");
    const left = await get(() => __mlf.ctx.entities.sheet.left());
    must(left > 0 && left < 24 && (await p.locator('#body').textContent()).includes(`Осталось ${left} из`), `вернулись: осталось ${left}`);
    await click('Выбить все');
    await run(20, '__mlf.ctx.entities.sheet.left() === 0');
    await key('KeyX');
    await run(6);
    must((await title()) === 'Волоконный лазер', 'последняя деталь долетела, панель прежняя');
    await key('KeyX');
    must(await run(30, "document.querySelector('#body h2').textContent === 'Остался каркас'"), 'после возврата остался каркас');

    // качество
    const level = () => get(() => [__mlf.ctx.quality.level, __mlf.ctx.quality.shadow, __mlf.ctx.renderer.domElement.width > 0].join());
    await get(() => localStorage.setItem('mlf:quality', '1.5'));
    await open('quality=abc', false);
    must((await level()) === (a.touch ? '1,2048,true' : '2,4096,true'), 'мусор в адресе и настройках: авто');
    await p.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get: () => {
          throw new Error('закрыто');
        },
      }),
    );
    await open('quality=0');
    must((await level()) === '0,1024,true' && (await title()) === 'Выберите заказ', 'без хранилища игра запускается');
  }
} catch (e) {
  errors.push(String(e.stack ?? e).slice(0, 700));
} finally {
  await b.close();
  free();
}
const list = [...new Set(errors)];
console.log(list.length ? 'ОШИБКИ:\n' + list.join('\n') : 'Проверка пройдена.', `${((Date.now() - t0) / 1000).toFixed(0)} с`);
process.exit(list.length ? 1 : 0);
