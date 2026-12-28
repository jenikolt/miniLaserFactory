"""Карты цеха: python tools/textures/gen.py [имена функций]. Всё рисуется numpy, плитки бесшовные.
Служебные карты серые и общие для многих материалов: в каждом канале своё, цвет даёт материал (src/art/materials.ts)."""
import sys
import numpy as np
from util import blur, field, grid, norm, reseed, rng, save, smooth, u01


def lines(n, count, length, width, spread=.25, soft=.6):
    """Царапины: тонкие периодические отрезки с лёгкой дугой, мягкие концы."""
    a = np.zeros((n, n))
    for _ in range(count):
        x, y = rng.random(2) * n
        t, L = rng.normal(0, spread) + (rng.random() < .3) * rng.random() * 3.1, length * n * rng.uniform(.3, 1)
        m = int(L * 2)
        s = np.linspace(0, 1, m)
        bend = rng.normal(0, .12)
        px, py = x + np.cos(t + bend * s) * L * s, y + np.sin(t + bend * s) * L * s
        w, k = rng.uniform(.5, 1) * width, rng.uniform(.25, 1) * np.sin(np.pi * s) ** .5
        for d in np.arange(-1, 2):
            xi, yi = (px + d * np.sin(-t)).astype(int) % n, (py + d * np.cos(t)).astype(int) % n
            np.maximum.at(a, (yi, xi), k * np.exp(-(d / w) ** 2))
    return blur(a, soft)


def detail():
    """R — пятна и потёки, G — мелкое зерно, B — царапины."""
    n = 1024
    r = u01(field(n, .16, .16, 2.2) * .7 + field(n, .05, .05) * .45 + field(n, .02, .02) * .25)
    g = u01(field(n, .0045, .0045) * .7 + field(n, .011, .011) * .6)
    b = np.clip(lines(n, 330, .16, .8) * 1.5, 0, 1)
    save('detail', np.stack([r, g, b], -1), 62)


def relief():
    """RG — нормаль «апельсиновой корки» краски, B — её высота (годится и литью, и штукатурке)."""
    n = 512
    h = field(n, .016, .016) + field(n, .034, .034) * .6
    v = norm(h * .0016, .32)
    save('relief', np.stack([v[..., 0], v[..., 1], u01(h)], -1), 88)


def brush():
    """Волокно проката вдоль U: R — тонкая шлифовка, G — широкие полосы валка, B — пятна окалины."""
    n = 1024
    r = u01(field(n, .35, .0012) * .8 + field(n, .12, .0008) * .7 + field(n, .5, .005) * .5)
    g = u01(field(n, .8, .02) + field(n, .3, .05) * .5)
    cl = u01(field(n, .10, .045, 1.8) + field(n, .02, .012) * .55)
    b = np.clip(smooth(.35, .75, cl) * .75 + u01(field(n, .006, .004)) * .3, 0, 1)
    save('brush', np.stack([r, g, b], -1), 80)


def fiber():
    """R — волокно бумаги и картона, G — саржа, B — кожа и резина (морщины)."""
    n = 512
    r = u01(np.maximum(field(n, .03, .0025), field(n, .0035, .022)) + field(n, .004, .004) * .5)
    x, y = grid(n)
    c = 32
    u, v = x / n * c, y / n * c
    warp, weft = np.abs(np.sin(np.pi * u)), np.abs(np.sin(np.pi * v))
    over = ((np.floor(u) + np.floor(v)) % 4) < 2
    g = np.clip(np.where(over, .45 + .55 * warp, .2 + .55 * weft) + field(n, .004, .004) * .06, 0, 1)
    cr = np.abs(field(n, .022, .022)) * .7 + np.abs(field(n, .009, .009)) * .4
    b = smooth(.02, .5, cr)
    save('fiber', np.stack([r, g, b], -1), 80)


def wood():
    """Доска, волокно вдоль U; средняя яркость приведена к 0.8 (в материале делится обратно)."""
    n = 1024
    x, y = grid(n)
    x, y = x / n, y / n
    warp = field(n, .42, .13) * .017 + field(n, .16, .05) * .0045
    ring = np.zeros((n, n))
    for f, k in ((13, .5), (29, .32), (61, .18)):
        ring += k * np.sin(2 * np.pi * (f * (y + warp) + .5 * np.sin(2 * np.pi * (y + warp) * 2)))
    late = smooth(.1, .95, u01(ring))
    pore = smooth(1.3, 2.6, field(n, .035, .0011))
    fine = field(n, .2, .0016)
    a = .92 - .19 * late - .13 * pore + fine * .028 + field(n, .3, .12) * .025
    warm = np.stack([a, a - .035 * late, a - .085 * late], -1)
    warm *= .8 / warm.mean()
    save('wood', warm, 80)


def ply():
    """Фанера и доски подставки: крупный рисунок лущёного шпона, вдоль U."""
    n = 512
    t = field(n, .40, .14) * .8 + field(n, .15, .04) * .07
    a = .86 - .15 * smooth(.2, .9, np.abs(np.sin(t * 5.2))) + field(n, .06, .0025) * .03
    c = np.stack([a, a * .985, a * .95], -1)
    save('ply', c * .8 / c.mean(), 80)


def brick():
    """Кладка в полкирпича: плитка 1.0 × 1.0 м, 4 × 12 рядов. Цвет относительный, швы светлые."""
    n = 1024
    x, y = grid(n)
    rows, cols = 12, 4
    v = y / n * rows
    row = np.floor(v)
    u = x / n * cols + (row % 2) * .5
    wob = field(n, .03, .03)
    fx, fy = u - np.floor(u), v - row
    ex = np.minimum(fx, 1 - fx) * (n / cols) + wob * 1.1
    ey = np.minimum(fy, 1 - fy) * (n / rows) + wob * 1.1
    m = smooth(3.5, 7.5, np.minimum(ex, ey))
    tone = rng.random((rows, cols))[row.astype(int) % rows, np.floor(u).astype(int) % cols]
    face = .62 + .26 * tone + field(n, .006, .006) * .045 + field(n, .05, .05) * .03
    br = np.stack([face, face * (.93 + .05 * tone), face * (.9 + .08 * tone)], -1)
    mor = np.stack([1.02 + 0 * m, 1.16 + 0 * m, 1.2 + 0 * m], -1) * (.86 + field(n, .004, .004) * .03)[..., None]
    save('brick', mor * (1 - m[..., None]) + br * m[..., None], 80, 768)
    save('brick_n', norm(blur(m, 1.2) * .006 + field(n, .006, .006) * .00025 * m, 1.), 84, 512)


ALL = [detail, relief, brush, fiber, wood, ply, brick]
if __name__ == '__main__':
    for f in ALL:
        if len(sys.argv) < 2 or f.__name__ in sys.argv[1:]:
            reseed()
            f()
