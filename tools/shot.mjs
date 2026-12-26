// Снимок игры в Chrome на видеокарте. Цикл не крутится: кадры считает step(), поэтому CPU почти не занят. Очередь — два браузера на команду.
// node tools/shot.mjs --name=art-hall --pose="home;office;xCut" --night=0 --power=1 --only=world,shop --t=1 --size=1280x720 --quality=2 --eval="__mlf.ctx.env"
// --pose — позы из layout.ts через «;» (несколько → name-home.png …). --cam=x,y,z,tx,ty,tz[;…] — свободная камера (--fov=26); --area=exhibit — показать музей вместо цеха
// --t — сколько секунд прожить до снимка; --frames="0.4;1.2;2" — серия через столько секунд (накопительно)
// --js=код до съёмки (async; P=__mlf, c=ctx); --after=код перед каждым кадром; --touch — телефон; --hud — игра начата, виден интерфейс
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { bundle, ROOT } from './bundle.mjs';
import { attach, slot } from './page.mjs';
const a = Object.fromEntries(
    process.argv.slice(2).map(s => {
      const m = s.match(/^--([^=]+)=?([\s\S]*)$/);
      return [m[1], m[2] || '1'];
    }),
  ),
  [w, h] = (a.size ?? '1280x720').split('x').map(Number),
  name = a.name ?? 'shot';
const { js, css } = await bundle({ only: a.only?.split(',') });
const free = await slot();
let b;
try {
  b = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'],
  });
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: !!a.touch, isMobile: !!a.touch });
  p.on('pageerror', e => console.log('ОШИБКА', e.stack?.slice(0, 900)));
  p.on('console', m => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text().slice(0, 700)));
  await attach(p, { js, css });
  await p.goto(`http://qa.local/?qa&quality=${a.quality ?? 2}`);
  await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
  await p.evaluate(
    ({ hud, night, power }) => {
      const P = window.__mlf;
      P.set(+(night ?? 0), +(power ?? 1));
      if (hud) document.getElementById('go').click();
      else {
        document.body.classList.add('bare');
        P.stage.free = { x: 0, y: 0, w: innerWidth, h: innerHeight };
        P.rig.reframe();
      }
    },
    { hud: a.hud, night: a.night, power: a.power },
  );
  const shots = a.cam
    ? a.cam.split(';').map((cam, i, l) => ({ cam, tag: l.length > 1 ? '-' + (i + 1) : '' }))
    : (a.pose ?? (a.hud ? '' : 'home')).split(';').map((pose, i, l) => ({ pose, tag: l.length > 1 ? '-' + pose : '' }));
  mkdirSync(path.join(ROOT, 'qa/shots'), { recursive: true });
  let first = true;
  for (const s of shots) {
    await p.evaluate(
      async ({ cam, pose, fov, area }) => {
        const P = window.__mlf,
          c = P.ctx;
        if (pose) await c.rig.go(pose, { instant: true });
        if (cam) {
          const [x, y, z, tx, ty, tz] = cam.split(',').map(Number);
          await c.rig.go(area === 'exhibit' ? 'xHead' : 'home', { instant: true });
          c.rig.update = () => {
            const q = c.camera;
            q.clearViewOffset();
            q.near = 0.05;
            q.far = 200;
            q.fov = fov;
            q.position.set(x, y, z);
            q.lookAt(tx, ty, tz);
            q.updateProjectionMatrix();
            q.updateMatrixWorld();
          };
        }
      },
      { cam: s.cam, pose: s.pose, fov: +(a.fov ?? 26), area: a.area },
    );
    if (a.js && first) await p.evaluate(`(async()=>{const P=__mlf,c=P.ctx;${a.js}})()`);
    first = false;
    const times = a.frames ? a.frames.split(';').map(Number) : [+(a.t ?? 0.7)];
    for (const [i, t] of times.entries()) {
      if (a.after) await p.evaluate(`(async()=>{const P=__mlf,c=P.ctx;${a.after}})()`);
      const info = await p.evaluate(async t => {
        const n = Math.max(1, Math.round(t * 30));
        for (let k = 0; k < n - 1; k += 6) {
          for (let j = 0; j < Math.min(6, n - 1 - k); j++) window.__mlf.tick(1 / 30);
          await new Promise(r => setTimeout(r)); // обещания игры успевают выполниться
        }
        return window.__mlf.step(1 / 30, 1);
      }, t);
      const out = path.join(ROOT, 'qa/shots', `${name}${s.tag}${times.length > 1 ? '-f' + (i + 1) : ''}.png`);
      await p.screenshot({ path: out });
      console.log(out, JSON.stringify(info));
    }
  }
  if (a.eval) console.log('eval →', JSON.stringify(await p.evaluate(a.eval)));
} catch (e) {
  console.log('СБОЙ', e.message.slice(0, 900));
  process.exitCode = 1;
} finally {
  await b?.close();
  free();
}
