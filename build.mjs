// Сборка: один app.js без модулей, чтобы index.html открывался и через file://.
import { build } from 'esbuild'; import sharp from 'sharp'; import { createHash } from 'node:crypto';
import { readFileSync as rd, writeFileSync as wr, copyFileSync, existsSync } from 'node:fs';
const W = [['sofia-sans-condensed', 'Sofia Sans Condensed', [600, 700, 800]], ['sofia-sans', 'Sofia Sans', [500, 600]]]; const fonts = []; let css = '';
for (const [p, n, ws] of W) for (const w of ws) for (const s of ['cyrillic', 'latin']) { const f = `${p}-${s}-${w}-normal.woff2`; copyFileSync(`node_modules/@fontsource/${p}/files/${f}`, `assets/fonts/${f}`); fonts.push(`assets/fonts/${f}`); css += `@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(assets/fonts/${f}) format("woff2");unicode-range:${s === 'latin' ? 'U+0000-00FF,U+2000-206F,U+2212' : 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+20BD,U+2116'}}\n`; }
for (const p of ['sofia-sans', 'sofia-sans-condensed']) copyFileSync(`node_modules/@fontsource/${p}/LICENSE`, `assets/fonts/LICENSE-${p}.txt`);
wr('style.css', rd('src/style.css', 'utf8').replace('/*FONTS*/', css));
const r = await build({ entryPoints: ['src/entry.js'], bundle: true, minify: true, format: 'iife', target: ['safari16', 'chrome110', 'firefox115'], outfile: 'app.js', legalComments: 'eof', metafile: true }).catch((e) => { console.error(e.message); process.exit(1); });
const I = 'assets/icons/', svg = rd(I + 'icon.svg');
if (!existsSync(I + 'icon-512.png') || process.argv.includes('--icons')) { for (const [f, s] of [['icon-192', 192], ['icon-512', 512], ['apple-touch-icon', 180]]) await sharp(svg, { density: 200 }).resize(s).flatten({ background: '#2c4a40' }).png().toFile(`${I}${f}.png`); const m = await sharp(svg, { density: 200 }).resize(410).png().toBuffer(); await sharp({ create: { width: 512, height: 512, channels: 3, background: '#2c4a40' } }).composite([{ input: m }]).png().toFile(I + 'icon-maskable-512.png'); }
export const site = ['index.html', 'style.css', 'app.js', 'manifest.webmanifest', ...fonts, I + 'icon.svg', I + 'icon-192.png', I + 'icon-512.png', I + 'icon-maskable-512.png', I + 'apple-touch-icon.png'];
const h = createHash('sha256'); site.forEach((f) => h.update(rd(f))); const hash = h.digest('hex').slice(0, 10);
wr('sw.js', rd('src/sw.js', 'utf8').replace('__HASH__', hash).replace('__FILES__', JSON.stringify(['./', ...site.slice(1)])));
console.log(`app.js ${(r.metafile.outputs['app.js'].bytes / 1024) | 0} KB, version ${hash}`);
