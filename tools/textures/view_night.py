"""Вид из окон ночью: python tools/textures/view_night.py <картинка модели>.
Приводит кадр к view_day, сверяет силуэты и сохраняет view_night.webp. Сдвиг контуров — отказ: день и ночь смешиваются на одном стекле."""
import os
import sys
import numpy as np
from PIL import Image, ImageOps
from util import OUT

day = Image.open(os.path.join(OUT, 'view_day.webp')).convert('RGB')
night = Image.open(sys.argv[1]).convert('RGB').resize(day.size, Image.LANCZOS)


def edges(im):
    g = np.asarray(ImageOps.autocontrast(im.convert('L')), float)
    gy, gx = np.gradient(g)
    m = np.hypot(gx, gy)
    return np.clip(m / np.percentile(m, 97), 0, 1)


def shift(a, b):
    c = np.real(np.fft.ifft2(np.fft.fft2(a - a.mean()) * np.conj(np.fft.fft2(b - b.mean()))))
    y, x = np.unravel_index(c.argmax(), c.shape)
    h, w = c.shape
    return (x + w // 2) % w - w // 2, (y + h // 2) % h - h // 2


a, b = edges(day), edges(night)
for name, (x0, y0, x1, y1) in {'труба': (150, 230, 250, 480), 'башня': (620, 300, 710, 400), 'кран': (770, 370, 1010, 560),
                               'цех': (170, 420, 720, 560), 'горизонт': (0, 310, 1024, 400), 'рельсы': (0, 550, 1024, 640)}.items():
    d = shift(a[y0:y1, x0:x1], b[y0:y1, x0:x1])
    print(f'{name:9} сдвиг {d[0]}, {d[1]}')
    if max(map(abs, d)) > 1:
        sys.exit('Силуэты разошлись: картинка не подходит')
p = os.path.join(OUT, 'view_night.webp')
night.save(p, quality=76, method=6)
print('view_night', night.size, os.path.getsize(p) // 1024, 'КБ')
