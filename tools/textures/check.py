"""Проверка карт: python tools/textures/check.py [папка для картинок 3×3].
Рисует исходники генератором в памяти, сжимает как в игре и сравнивает каналы после распаковки: средняя ошибка (из 255), сохранённый контраст
в полном размере и на уровне 1/4: в самых близких позах точка экрана крупнее четырёх точек карты,
для нормалей — ошибка угла. Шов: перепад через край готовой плитки против наибольшего перепада между соседними рядами внутри неё; до 1 — шва нет."""
import io
import os
import sys
import numpy as np
from PIL import Image
import gen
import util

raw, Q = {}, {}


def keep(name, a, q=84, size=None):
    im = Image.fromarray((np.clip(a if a.ndim == 3 else np.repeat(a[..., None], 3, -1), 0, 1) * 255 + .5).astype('uint8'))
    raw[name], Q[name] = im.resize((size, size), Image.LANCZOS) if size else im, q
    return a


def err(a, b, i):
    return f'{np.abs(a[..., i] - b[..., i]).mean():.1f}/{b[..., i].std() / a[..., i].std():.2f}'


gen.save = keep
for f in gen.ALL:
    util.reseed()
    f()
for name, im in raw.items():
    out = io.BytesIO()
    im.save(out, 'WEBP', quality=Q[name], method=6, exact=True)
    a, b = np.asarray(im, float), np.asarray(Image.open(out).convert('RGB'), float)
    n = im.size[0] // 4
    a4, b4 = (v.reshape(n, 4, n, 4, 3).mean((1, 3)) for v in (a, b))
    line = [f'{c} {err(a, b, i)}, 1/4 {err(a4, b4, i)}' for i, c in enumerate('RGB')]
    if name in ('relief', 'brick_n'):
        u, v = a[..., :2] / 127.5 - 1, b[..., :2] / 127.5 - 1
        line.append(f'угол {np.degrees(np.hypot(*(u - v).transpose(2, 0, 1))).mean():.1f}° при среднем наклоне {np.degrees(np.hypot(u[..., 0], u[..., 1])).mean():.1f}°')
    p = Image.open(os.path.join(util.OUT, name + '.webp')).convert('RGB')
    t = np.asarray(p, float)
    seam = max(np.abs(t[0] - t[-1]).mean() / np.abs(np.diff(t, axis=0)).mean((1, 2)).max(),
               np.abs(t[:, 0] - t[:, -1]).mean() / np.abs(np.diff(t, axis=1)).mean((0, 2)).max())
    print(f'{name:8} {im.size[0]} q{Q[name]} {len(out.getvalue()) // 1024} КБ | ' + ' | '.join(line) + f' | шов {seam:.2f}')
    if len(sys.argv) > 1:
        s = 300
        q = p.resize((s, s), Image.LANCZOS)
        g = Image.new('RGB', (s * 3, s * 3))
        for i in range(9):
            g.paste(q, (i % 3 * s, i // 3 * s))
        g.save(os.path.join(sys.argv[1], f'tile-{name}.png'))
