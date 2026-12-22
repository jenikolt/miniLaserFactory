// Сначала шрифт (он нужен текстурам с надписями), затем сцена.
const F = ['800 40px', '700 40px', '600 40px'].map((f) => document.fonts.load(`${f} "Sofia Sans Condensed"`, 'Цех 7'));
Promise.race([Promise.all(F), new Promise((r) => setTimeout(r, 1500))]).catch(() => {}).then(() => import('./main.js')).catch((e) => { console.error(e); const b = document.querySelector('#boot p'); if (b) b.textContent = 'Не удалось открыть цех. Обновите страницу.'; });
