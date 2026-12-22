// Публикация: собирает сайт и кладёт только его файлы отдельным коммитом в ветку gh-pages.
import { execFileSync } from 'node:child_process'; import { rmSync } from 'node:fs'; import { site } from './build.mjs';
const env = { ...process.env, GIT_INDEX_FILE: '.git/index-pages' }, git = (...a) => execFileSync('git', a, { env, encoding: 'utf8' }).trim();
const files = [...site, 'sw.js', '.nojekyll', 'assets/fonts/LICENSE-sofia-sans.txt', 'assets/fonts/LICENSE-sofia-sans-condensed.txt'];
rmSync(env.GIT_INDEX_FILE, { force: true }); git('add', '-f', '--', ...files); const tree = git('write-tree'); rmSync(env.GIT_INDEX_FILE, { force: true });
let parent = []; try { git('fetch', 'origin', 'gh-pages'); parent = ['-p', git('rev-parse', 'FETCH_HEAD')]; } catch { /* первая публикация */ }
const c = git('commit-tree', tree, ...parent, '-m', `Публикация ${git('rev-parse', '--short', 'HEAD')}`); git('push', 'origin', `${c}:refs/heads/gh-pages`); console.log('gh-pages →', c.slice(0, 8));
