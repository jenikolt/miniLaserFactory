"""Картинки модели → webp: python tools/textures/prints.py <папка с PNG>. Надписи набраны шрифтом игры, не моделью."""
import os
import sys
from fontTools.ttLib import TTFont
from PIL import Image, ImageChops, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, ROOT = sys.argv[1], os.path.join(HERE, '..', '..')
OUT = os.path.join(ROOT, 'assets', 'textures')
FILES = os.path.join(ROOT, 'node_modules', '@fontsource', 'sofia-sans-condensed', 'files')
IVORY, VERMIL, DEEP, OCHRE, INK = (238, 230, 210), (207, 66, 42), (38, 72, 60), (236, 184, 46), (34, 38, 38)
CACHE = {}


def font(part, weight, size):
    """Шрифт разбит на кириллицу и латиницу с цифрами: PIL нужен ttf."""
    p = os.path.join(SRC, f'{part}{weight}.ttf')
    if not os.path.exists(p):
        t = TTFont(os.path.join(FILES, f'sofia-sans-condensed-{part}-{weight}-normal.woff2'))
        t.flavor = None
        t.save(p)
    return CACHE.setdefault((p, size), ImageFont.truetype(p, size))


def text(im, xy, s, size, fill, weight=800, track=0):
    """Строка по центру xy; лёгкая неровность краски, как у литографии."""
    mask = Image.new('L', im.size, 0)
    d = ImageDraw.Draw(mask)
    fonts = [font('cyrillic' if 'Ѐ' <= c <= 'ӿ' else 'latin', weight, size) for c in s]
    w = [f.getlength(c) + track for c, f in zip(s, fonts)]
    x = xy[0] - (sum(w) - track) / 2
    for c, f, k in zip(s, fonts, w):
        d.text((x, xy[1]), c, fill=255, font=f, anchor='ls')
        x += k
    noise = Image.effect_noise(im.size, 60).point(lambda v: 255 if v > 60 else 214)
    im.paste(fill, mask=ImageChops.multiply(mask, noise))


def save(im, name, size, q=80):
    im = im.resize(size, Image.LANCZOS)
    p = os.path.join(OUT, name + '.webp')
    im.save(p, quality=q, method=6)
    print(name, im.size, os.path.getsize(p) // 1024, 'КБ')


def load(name):
    return Image.open(os.path.join(SRC, name + '.png')).convert('RGB')


a = load('poster_a')
text(a, (512, 1370), 'БЕРЕГИ ГЛАЗА', 164, IVORY, track=4)
text(a, (512, 1470), 'НАДЕЛ ОЧКИ — ПОДХОДИ К СТАНКУ', 60, OCHRE, 700, 4)
save(a, 'poster_a', (512, 768))
b = load('poster_b')
text(b, (512, 230), 'ПОРЯДОК', 232, IVORY, track=8)
text(b, (512, 380), 'ЭКОНОМИТ ЧАСЫ', 122, IVORY, 800, 6)
save(b, 'poster_b', (512, 768))
c = load('poster_c')
text(c, (512, 1376), 'ДЕЛАЙ ТОЧНО', 168, VERMIL, track=4)
text(c, (512, 1478), 'ЧТОБЫ НЕ СТЫДНО ПОДПИСАТЬ', 68, DEEP, 700, 4)
save(c, 'poster_c', (512, 768))

# перекидной календарь: картина сверху, сетка месяца снизу, пружина
k = Image.new('RGB', (1024, 1536), IVORY)
p = load('calendar').resize((1080, 720), Image.LANCZOS).crop((28, 0, 1052, 720))
k.paste(p, (0, 70))
d = ImageDraw.Draw(k)
for x in range(40, 1024, 48):
    d.ellipse((x - 9, 22, x + 9, 40), fill=(70, 70, 66))
    d.rounded_rectangle((x - 5, -10, x + 5, 34), 5, fill=(150, 152, 150))
text(k, (512, 940), 'МАЙ', 170, VERMIL, track=26)
for i, s in enumerate(['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС']):
    text(k, (116 + i * 132, 1030), s, 56, VERMIL if i > 4 else DEEP, 700)
d.line((60, 1052, 964, 1052), fill=DEEP, width=5)
for n in range(1, 32):
    q = n + 3
    text(k, (116 + q % 7 * 132, 1134 + q // 7 * 88), str(n), 78, VERMIL if q % 7 > 4 or n in (1, 9) else INK, 700)
d.ellipse((116 + 4 * 132 - 58, 1134 + 2 * 88 - 82, 116 + 4 * 132 + 58, 1134 + 2 * 88 + 26), outline=VERMIL, width=8)
save(k, 'calendar', (512, 768))
save(load('view_day'), 'view_day', (1024, 683), 76)
