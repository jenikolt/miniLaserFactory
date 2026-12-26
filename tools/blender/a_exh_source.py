# a_exh_source.py — музей: волоконный источник в разрезе. Путь луча — точки FIBER, они же в docs/MODELS.md для света.
FY = .46  # высота волокна над плитой
COIL = (.42, .92, -.22, 62)  # середина катушки и наклон её плоскости к полу (градусы)

def coil_pt(r, a):
    """Точка на диске катушки: a — угол в плоскости диска, 0 — вправо, 90 — к верху."""
    t = COIL[3] * D2R
    return (COIL[0] + r * math.cos(a), COIL[1] + r * math.sin(a) * math.sin(t), COIL[2] - r * math.sin(a) * math.cos(t))
def coil_n(k=1): 
    t = COIL[3] * D2R
    return np.array((0, math.cos(t), math.sin(t))) * k
def spiral(r0, r1, a0, turns, n=26):
    N = int(turns * n)
    return [tuple(np.array(coil_pt(lerp(r0, r1, i / N), a0 + 2 * PI * turns * i / N)) + coil_n(.045)) for i in range(N + 1)]

def fbg(p, name, x, z, mirror):
    """Волоконная решётка ×крупно: призма-держатель, стеклянный цилиндр с насечкой, зажимы."""
    q = p.node(name, x, FY, z)
    q.box('alu', .4, .17, .22, x, .15, z, r=.012)
    q.prism('dark', [(-.09, .32), (.09, .32), (.09, .4), (.05, .4), (0, .36), (-.05, .4), (-.09, .4)], .36, x, 0, z, axis='x', b=.004)
    q.cyl('glassLens', .045, .34, x - .17, FY, z, seg=22, axis='x', b=.01)
    n = 13 if mirror else 7  # глухое зеркало — насечка гуще, выходное — реже
    for i in range(n): q.cyl('glowBlue', .034, .007, x - .11 + .22 * i / (n - 1) - .0035, FY, z, seg=16, b=0, axis='x')
    for s in (-1, 1):
        q.box('brass', .035, .06, .2, x + s * .165, .4, z, r=.006)
        q.box('brass', .035, .04, .13, x + s * .165, .49, z, r=.008)
        for k in (-1, 1): q.cyl('zinc', .012, .012, x + s * .165, .46, z + k * .08, seg=6, b=0)
    q.box('white', .22, .06, .004, x, .2, z + .111, r=.002)
    return q

@model('exhibit', 4.4, 1.6, 1.6)
def x_source(p):
    # --- водоохлаждаемая плита: левый передний угол срезан, видны каналы
    b = p.node('plate', 0, 0, 0)
    b.box('deep', 4.4, .03, 1.6, 0, 0, 0, r=.01)
    out = [(-1.5, -.75), (2.15, -.75), (2.15, .75), (-2.15, .75), (-2.15, -.35)]
    b.prism('alu', out, .11, 0, .085, 0, axis='y', b=.008) if False else b.prism('alu', [(x, -z) for x, z in out], .11, 0, .087, 0, axis='y', b=.008)
    d = unit(np.array((-.65, .4)))  # срез идёт из (−1.5, .75) в (−2.15, .35)
    n = np.array((-.4, .65)) / math.hypot(.4, .65)
    ang = math.degrees(math.atan2(n[0], n[1]))
    with b.at(-1.825 + n[0] * .003, .087, .55 + n[1] * .003, ry=ang):
        b.panel('vermil', .74, .094)
        for i in range(4): 
            b.cyl('copper', .034, .004, -.27 + i * .18, 0, 0, seg=18, axis='z', b=0)
            b.cyl('hoseBlue' if i % 2 else 'hoseRed', .024, .006, -.27 + i * .18, 0, 0, seg=16, axis='z', b=0)
    for i, m in enumerate(('hoseBlue', 'hoseRed')):
        z = -.5 + i * .25
        fitting(b, .035, -2.16, .087, z, 'x')
        b.hose(m, [(-2.13, .087, z), (-2.19, .087, z), (-2.2, .07, z - .02)], .034, 10, 3)
    for x in (-1.0, 0, 1.0, 2.05):
        for z in (-.67, .67): b.cyl('zinc', .022, .012, x, .142, z, seg=6, b=0)
    # --- шесть модулей накачки: корпуса без крышек, ступеньки с лазерными диодами
    D = p.node('diodes', -1.62, .14, 0)
    for i in range(6):
        x, z = -1.86 + (i % 2) * .46, -.5 + (i // 2) * .4
        y = .142 + (.0 if i % 2 else .12)
        if not i % 2: D.box('alu', .4, .12, .3, x, .142, z, r=.006)
        D.box('brass', .4, .03, .3, x, y, z, r=.005)
        for s in (-1, 1):
            D.box('brass', .4, .1, .016, x, y + .03, z + s * .142, r=.003)
            D.box('brass', .016, .1, .27, x + s * .192, y + .03, z, r=.003)
        for k in range(5):  # лестница диодов: каждый луч выше соседнего
            xx = x - .14 + k * .06
            D.box('copper', .05, .02 + k * .012, .09, xx, y + .03, z - .07, r=.002)
            D.box('dark', .03, .006, .05, xx, y + .05 + k * .012, z - .07, r=0)
            D.box('glowBlue', .02, .004, .006, xx, y + .053 + k * .012, z - .043, r=0)
            D.box('glassLens', .036, .024, .016, xx, y + .045 + k * .012, z - .012, r=.003)
            D.box('chrome', .034, .06, .006, xx, y + .035, z + .05, r=0, ry=45)
        D.cyl('glassLens', .034, .02, x + .14, y + .08, z + .05, seg=16, axis='x', b=.004)
        D.cyl('chrome', .024, .05, x + .19, y + .08, z + .05, seg=14, axis='x')
        for s in (-1, 1): D.cyl('vermil' if s > 0 else 'dark', .01, .03, x - .22, y + .06, z + s * .05, seg=8, axis='x', b=0)
        # пучок накачки к объединителю
        a = (i - 2.5) / 2.5
        yy, zz = FY + .034 * math.sin(i * PI / 3), .4 + .034 * math.cos(i * PI / 3)
        D.hose('glassFrost', [(x + .24, y + .08, z + .05), (max(x + .34, -1.12), y + .16, z + .08), (-1.0, lerp(y + .14, FY, .6), lerp(z + .05, .4, .55)), (-.93, FY + (yy - FY) * 1.6, .4 + (zz - .4) * 1.6), (-.84, yy, zz)], .014, 7, 5)
    # --- объединитель: семь волокон сплавлены в конус, трубка-держатель разрезана
    c = p.node('combiner', -.66, FY, .4)
    for i in range(6): c.rod('glassFrost', (-.86, FY + .034 * math.sin(i * PI / 3), .4 + .034 * math.cos(i * PI / 3)), (-.7, FY + .024 * math.sin(i * PI / 3), .4 + .024 * math.cos(i * PI / 3)), .014, .011, seg=8)
    c.lathe('glassLens', [(.04, -.72), (.038, -.7), (.018, -.52), (.016, -.46)], 0, FY, .4, 20, 'x')
    cut(c, 'inox', [(.07, -.84), (.1, -.84), (.1, -.48), (.07, -.48)], 90, 300, 0, FY, .4, 'x', seg=36)
    cut(c, 'brass', [(.1, -.8), (.116, -.8), (.116, -.76), (.1, -.76)], 90, 300, 0, FY, .4, 'x', seg=36)
    cut(c, 'brass', [(.1, -.56), (.116, -.56), (.116, -.52), (.1, -.52)], 90, 300, 0, FY, .4, 'x', seg=36)
    for x in (-.78, -.54): c.box('alu', .05, .22, .16, x, .142, .4, r=.006)
    fbg(p, 'fbgA', -.24, .4, True)
    # --- катушка активного волокна на наклонном охлаждаемом диске
    k = p.node('coil', *COIL[:3])
    with k.at(*COIL[:3], rx=COIL[3]):
        cut(k, 'alu', [(.12, -.05), (.68, -.05), (.7, -.035), (.7, .02), (.68, .03), (.12, .03)], -30, 270, seg=64,
            holes=[(.24, -.01, .022, 'hoseBlue'), (.38, -.01, .022, 'hoseBlue'), (.52, -.01, .022, 'hoseBlue'), (.63, -.01, .022, 'hoseBlue')])
        k.lathe('dark', [(.13, -.07), (.13, .05), (.1, .07), (0, .075)], seg=28)
        k.lathe('chrome', [(.05, .07), (.05, .085), (.04, .095), (0, .096)], seg=6)
        for a in (20, 110, 200): k.box('brass', .4, .012, .03, .45 * math.cos(a * D2R), .062, -.45 * math.sin(a * D2R), r=.004, ry=a)
    T = 5.5
    k.tube('glassFrost', spiral(.63, .3, -PI * .62, T), .0225, 8, cap=False)
    for s in (-1, 1): k.prism('ivory', [(-.62, .142), (.18, .142), (.12, .2), (-.3, .95), (-.44, .98), (-.5, .9)], .05, COIL[0] + s * .34, 0, 0, axis='x', b=.012)
    k.rod('zinc', (COIL[0] - .4, .8, -.34), (COIL[0] + .4, .8, -.34), .03, seg=12)
    a = spiral(.63, .3, -PI * .62, T)
    # волокно: решётка А → внешний виток; внутренний виток → решётка Б → выход
    k.hose('glassFrost', [(-.5, FY, .4), (-.42, FY, .4)], .014, 8)
    k.hose('glassFrost', [(-.06, FY, .4), (.02, FY, .4), (.1, FY - .02, .36), a[0], a[1]][:4], .02, 8, 6)
    e = np.array(a[-1])
    k.hose('glassFrost', [tuple(e), tuple(e + coil_n(.05) + (.05, -.04, 0)), (e[0] + .25, e[1] - .12, e[2] + .25), (1.06, .62, .34), (1.18, FY, .4)], .02, 8, 6)
    fbg(p, 'fbgB', 1.36, .4, False)
    # --- вывод: сброс света оболочки в медный блок с рёбрами, разрезан сверху
    o = p.node('output', 1.76, FY, .4)
    o.box('copper', .34, .22, .26, 1.76, .142, .4, r=.006)
    for s in (-1, 1): o.box('copper', .34, .18, .07, 1.76, .362, .4 + s * .095, r=.004)
    o.box('vermil', .336, .002, .068, 1.76, .5415, .305, r=0)
    o.box('vermil', .336, .002, .068, 1.76, .5415, .495, r=0)
    for i in range(6): o.box('copper', .012, .26, .05, 1.62 + i * .056, .2, .545, r=.002)
    o.rod('glassFrost', (1.52, FY, .4), (1.95, FY, .4), .02, seg=8)
    for i in range(5): o.cyl('glowRed', .024, .006, 1.66 + i * .05, FY, .4, seg=12, axis='x', b=0)
    # --- транспортный кабель: бронерукав со звеньями и кварцевым разъёмом, конец лежит в ложементе
    w = p.node('cable', 1.95, FY, .4)
    w.lathe('chrome', [(.05, 1.94), (.06, 1.946), (.06, 1.99), (.05, 2.0)], 0, FY, .4, 20, 'x')
    P = [(1.98, FY, .4), (2.1, FY + .03, .38), (2.14, .7, .2), (2.08, .98, -.1), (1.9, 1.05, -.38), (1.62, .96, -.5), (1.42, .76, -.42), (1.38, .62, -.2), (1.42, .56, -.02)]
    S = spline(P, 10)
    w.tube('cableYellow', S, .042, 10)
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(S, axis=0), axis=1))]
    for i in range(38):  # витки брони
        s = L[-1] * (i + .5) / 38
        q = np.array([np.interp(s, L, S[:, j]) for j in range(3)])
        t = unit(np.array([np.interp(s + .01, L, S[:, j]) - np.interp(s - .01, L, S[:, j]) for j in range(3)]))
        w.rod('yellow', tuple(q - t * .006), tuple(q + t * .006), .047, seg=12, bev=.003)
    with w.at(1.42, .56, -.02, rx=0):
        w.box('dark', .2, .34, .1, 0, -.418, .1, r=.01)
        cut(w, 'chrome', [(.045, .0), (.075, .0), (.075, .1), (.085, .11), (.085, .16), (.06, .17), (.06, .24), (.045, .24)], 60, 300, 0, 0, 0, 'z', seg=30)
        w.lathe('glassLens', [(.036, .12), (.04, .126), (.04, .22), (.036, .226)], 0, 0, 0, 18, 'z')
        w.cyl('glassFrost', .012, .13, 0, 0, 0, seg=8, axis='z', b=0)
