# b_shop_wheels.py — транспорт: грузовик с тентом, погрузчик, рохля.

def b_shell(p, mat, secs, back=None, **k):
    """Полотнище по сечениям: наружная сторона mat, изнанка back."""
    R = np.asarray(secs, float); c = R.mean((0, 1))
    surf(p, mat, R, c, True); surf(p, back or mat, R + unit(c - R) * .006, c, False)

@model('shop', 2.1, 2.4, 5.4)
def truck(p):
    """Кабина к −Z, кузов открыт к +Z. Пол кузова y = 0.62, просвет ворот 1.86×1.62."""
    # рама и низ
    for s in (-1, 1): p.box('dark', .1, .14, 4.9, s * .42, .4, .1, r=.012)
    for z in (-.6, .3, 1.1, 2.3): p.box('dark', 1.9, .06, .08, 0, .5, z, r=.004)
    p.box('dark', 1.95, .1, .07, 0, .36, 2.62, r=.01)
    for s in (-1, 1):
        p.box('dark', .06, .3, .06, s * .62, .3, 2.6, r=.004)
        p.box('dark', .26, .1, .05, s * .8, .47, 2.665, r=.01)   # фонари
        for i, m in enumerate(('vermil', 'yellow', 'white')): p.box(m, .07, .06, .02, s * (.88 - i * .08), .49, 2.69, r=.006)
        p.box('zinc', .05, .2, 1.3, s * .92, .22, .1, r=.008); p.box('zinc', .05, .05, 1.3, s * .93, .34, .1, r=.008)   # боковая защита
        p.cyl('rubber', .05, .05, s * .7, .52, 2.67, seg=10, axis='z')
    p.cyl('alu', .17, .7, .8, .42, -.75, seg=18, axis='z', b=.02)   # бак
    for z in (-.6, -.25): p.tube('dark', [(.8 + .175 * math.cos(a), .42 + .175 * math.sin(a), z) for a in np.arange(14) * PI / 7], .012, 4, wrap=True)
    p.box('plasticBlack', .3, .3, .5, -.8, .28, -.55, r=.02)
    b_plate(p, 'white', .42, .1, 0, .45, 2.66, t=.008)
    # пол, борта, углы, тент
    p.box('plywood', 1.92, .04, 3.6, 0, .58, .87, r=0)
    p.box('dark', 2.04, .07, 3.68, 0, .515, .87, r=.01)
    for s in (-1, 1):
        for i in range(3): p.box('ivory', .045, .34, 1.17, s * 1.005, .6, -.32 + i * 1.2, r=.01)
        for z in (-.93, .28, 1.48, 2.66): p.box('zinc', .055, .42, .05, s * 1.007, .56, z, r=.004)
        for i in range(6): p.box('dark', .012, .05, .03, s * 1.035, .86, -.75 + i * .6, r=0)
    p.box('ivory', 2.02, 1.72, .05, 0, .6, -.955, r=.012)
    Z = np.linspace(-.98, 2.66, 19)
    def sec(z):
        q = abs(math.sin((z + .98) / 3.64 * 6 * PI))   # провис между дугами
        A = [(1.045 - .014 * q, y) for y in (.84, 1.3, 1.8, 2.16)] + [(1.0 - .01 * q, 2.27 - .012 * q), (.86, 2.335 - .018 * q), (.45, 2.378 - .024 * q), (0, 2.395 - .026 * q)]
        A[0] = (1.05 + .004 * math.sin(z * 40), .84)
        return [(x, y, z) for x, y in A] + [(-x, y, z) for x, y in A[-2::-1]]
    b_shell(p, 'cloth', [sec(z) for z in Z], 'paper')
    for z in np.linspace(-.98, 2.66, 7)[1:-1]: p.tube('zinc', [(x * .985, y - .012, z) for x, y, _ in sec(-.98)], .014, 5)
    for s in (-1, 1):
        for i in range(12): p.box('dark', .006, .26, .02, s * 1.052, .72, -.8 + i * .3, r=0)
        p.box('green', .006, .3, 3.5, s * 1.049, 1.35, .84, r=0)     # полоса под надпись
    # рама ворот
    for s in (-1, 1): p.box('ivory', .07, 1.76, .07, s * 1.0, .6, 2.655, r=.01)
    p.box('ivory', 2.07, .08, .07, 0, 2.3, 2.655, r=.01)
    for s, n in ((1, 'doorL'), (-1, 'doorR')):   # ось — петли на стойке
        d = p.node(n, s * 1.03, .6, 2.69)
        d.box('ivory', 1.0, 1.7, .035, s * .515, .62, 2.707, r=.01)
        d.box('dark', .97, .02, .037, s * .515, .605, 2.707, r=0)
        for y in (.8, 1.12, 1.44, 1.76, 2.08): d.box('white', .86, .03, .012, s * .54, y, 2.73, r=.004) if y != 1.44 else None
        d.rod('zinc', (s * .1, .66, 2.745), (s * .1, 2.28, 2.745), .013, seg=6)
        for y in (.72, 1.46, 2.2): d.box('zinc', .06, .05, .03, s * .1, y - .025, 2.73, r=.004)
        d.box('vermil', .2, .025, .02, s * .19, 1.2, 2.752, r=.005)
        for y in (.78, 1.46, 2.12): d.box('zinc', .12, .05, .014, s * .97, y, 2.727, r=.004); d.cyl('zinc', .016, .09, s * 1.03, y - .02, 2.722, seg=7, b=0)
        b_plate(d, 'yellow', .34, .16, s * .56, .92, 2.725, t=.004)
    # кабина
    P = [(-1.06, .42), (-1.06, 1.74), (-1.16, 1.86), (-2.02, 1.88), (-2.24, 1.8), (-2.62, 1.12), (-2.68, .98), (-2.68, .42)]
    p.prism('blue', P, 1.9, 0, 0, 0, 'x', .05)
    p.box('dark', 1.94, .2, .24, 0, .28, -2.6, r=.03); p.box('ivory', 1.96, .05, .26, 0, .45, -2.6, r=.015)
    with p.at(0, 1.47, -2.432, rx=-119.2 + 90, ry=180):
        pass
    n = unit(np.array((0, .38, -.68))); u = unit(np.array((0, .68, .38)))
    m = np.array((0, 1.46, -2.43))
    def pane(w, h, o, mat): q = m + n * o; p.add([q + u * h * b + np.array((w * a, 0, 0)) for a, b in ((-1, -1), (-1, 1), (1, 1), (1, -1))], [[0, 1, 2, 3]], mat)
    pane(.82, .32, .003, 'dark'); pane(.8, .3, .007, 'glass')
    for s in (-1, 1):
        for mat, k, o in (('dark', 0, .952), ('glass', .012, .956)):
            Q = [(-1.42 - k, 1.14 + k), (-1.42 - k, 1.7 - k), (-2.12, 1.7 - k), (-2.42 + k, 1.14 + k)]
            Q = Q if s > 0 else Q[::-1]
            p.add([(s * o, y, z) for z, y in Q][::-1], [[0, 1, 2, 3]], mat)
        p.box('blue', .02, 1.2, .012, s * .953, .5, -1.38, r=0); p.box('dark', .006, 1.2, .012, s * .952, .52, -1.36, r=0)
        p.box('zinc', .02, .03, .13, s * .96, 1.02, -1.52, r=.004)
        p.box('dark', .05, .28, .16, s * 1.0, 1.32, -2.52, r=.02); p.rod('dark', (s * .93, 1.62, -2.36), (s * 1.0, 1.58, -2.5), .012, seg=5)
        p.box('dark', .1, .05, .36, s * .93, .32, -1.5, r=.01)
        p.lathe('chrome', [(.12, 0), (.12, .02), (.1, .025), (0, .012)], M=move(s * .68, .72, -2.675) @ rot(rx=-90), seg=16)
        p.box('yellow', .1, .06, .02, s * .87, .72, -2.685, r=.008)
    for i in range(5): p.box('dark', .84, .035, .02, 0, .62 + i * .07, -2.688, r=.004)
    p.box('white', .9, .07, .012, 0, 1.0, -2.69, r=.004)
    for x in (-.6, -.2, .2, .6): p.box('yellow', .07, .03, .04, x, 1.875, -1.95, r=.008)
    # крылья и колёса
    for z in (-1.9, 1.62):
        for s in (-1, 1):
            A = [(z + .37 * math.cos(a), .3 + .37 * math.sin(a)) for a in np.linspace(12, 168, 9) * D2R]
            surf(p, 'dark', [[(x, y, q) for q, y in A] for x in ((s * .62, s * 1.0) if z > 0 else (s * .7, s * .97))], (s * .8, .2, z)); surf(p, 'dark', [[(x, y, q) for q, y in A] for x in ((s * .62, s * 1.0) if z > 0 else (s * .7, s * .97))], (s * .8, .2, z), False)
    f = p.node('wheelF', 0, .3, -1.9); r = p.node('wheelR', 0, .3, 1.62)
    for s in (-1, 1):
        b_wheel(f, s * .84, .3, -1.9, .3, .2, hub='ivory', seg=20, side=s)
        b_wheel(r, s * .88, .3, 1.62, .3, .17, hub='ivory', seg=20, side=s); b_wheel(r, s * .69, .3, 1.62, .3, .17, hub='dark', seg=16, side=-s)
        for w, z, x in ((f, -1.9, .95), (r, 1.62, .97)):
            for i in range(6): w.cyl('zinc', .014, .016, s * x if s > 0 else -x - .016, .3 + .1 * math.sin(i * PI / 3), z + .1 * math.cos(i * PI / 3), seg=5, b=0, axis='x')
    for w, z in ((f, -1.9), (r, 1.62)): w.cyl('dark', .04, 1.4, -.7, .3, z, seg=8, b=0, axis='x')

@model('shop', 1, 1.7, 2.1)
def forklift(p):
    """Погрузчик вилами к +Z. mast — наклон вокруг X (±6°), fork — ход вверх до 1.1 м внутри mast."""
    # корпус с противовесом
    p.prism('yellow', [(.32, .2), (.32, .5), (.2, .56), (-.22, .56), (-.3, .84), (-.86, .84), (-.98, .72), (-1.04, .4), (-1.0, .2)], .8, 0, 0, 0, 'x', .035)
    p.prism('dark', [(-1.055, .3), (-1.0, .3), (-1.0, .62), (-1.03, .62)], .6, 0, 0, 0, 'x', .01)
    p.box('dark', .84, .14, 1.0, 0, .14, -.32, r=.02)
    for i in range(5): p.box('dark', .5, .018, .02, 0, .6 + i * .036, -1.03 + i * .012, r=0)
    b_plate(p, 'dark', .34, .12, 0, .44, -1.045, ry=180)
    for s in (-1, 1):
        b_plate(p, 'white', .4, .13, s * .4, .68, -.58, ry=s * 90)
        p.box('dark', .05, .03, .34, s * .42, .3, .02, r=.006)
        for z in np.linspace(-.9, .2, 5): p.box('dark', .004, .05, .07, s * .4025, .235, z, r=0, rx=0)
    # место водителя
    p.box('dark', .56, .03, .5, 0, .545, .02, r=.008)
    cushion(p, 'plasticBlack', .44, .12, .42, 0, .83, -.42); cushion(p, 'plasticBlack', .44, .1, .42, 0, 1.02, -.62, rx=78)
    p.rod('dark', (0, .56, .2), (0, .98, .08), .02, seg=7)
    with p.at(0, .99, .075, rx=-28 + 90):
        p.tube('dark', [(.13 * math.cos(a), .13 * math.sin(a), 0) for a in np.arange(16) * PI / 8], .012, 5, wrap=True); p.box('dark', .25, .025, .014, 0, -.0125, 0, r=.004); p.ball('yellow', .018, .09, .08, -.02, seg=7, n=5)
    p.box('dark', .5, .2, .08, 0, .56, .24, r=.02, rx=-12)
    for x in (.14, .19, .24): p.rod('zinc', (x, .74, .22), (x, .86, .2), .005, seg=4); p.ball('vermil' if x < .15 else 'dark', .012, x, .87, .198, seg=6, n=4)
    # защитная крыша
    for s in (-1, 1):
        p.pipe('dark', [(s * .36, .55, .27), (s * .36, 1.62, .06), (s * .36, 1.66, -.6), (s * .36, .82, -.8)], .024, .09, 7, 2)
    for i in range(7): p.box('dark', .72, .016, .035, 0, 1.652 + .0 * i, -.54 + i * .092, r=0)
    p.cyl('dark', .03, .03, .24, 1.66, -.62, seg=8); p.cyl('glowYellow', .032, .05, .24, 1.69 - .035, -.62, seg=10, b=.01) if False else p.cyl('yellow', .03, .04, .24, 1.66, -.62, seg=10, b=.01)
    for s in (-1, 1): p.cyl('dark', .045, .04, s * .3, 1.52, .1, seg=10, axis='z'); p.cyl('plasticWhite', .036, .004, s * .3, 1.52, .14, seg=10, b=0, axis='z')
    p.cyl('hoseRed', .035, .2, -.44, .62, -.72, seg=8) if False else None
    # мачта
    m = p.node('mast', 0, .3, .4)
    for s in (-1, 1):
        m.box('dark', .06, 1.44, .09, s * .27, .1, .43, r=.008); m.box('zinc', .035, 1.3, .06, s * .215, .16, .43, r=.004)
        m.cyl('chrome', .018, 1.0, s * .15, .3, .4, seg=8, b=0); m.cyl('dark', .028, .7, s * .15, .12, .4, seg=8)
        m.rod('chrome', (s * .3, .5, .39), (s * .3, .44, .16), .016, seg=6)
        for i in range(12): m.box('iron', .02, .035, .012, s * .09, .3 + i * .1, .432, r=0)
    for y in (.12, .8, 1.49): m.box('dark', .6, .06, .05, 0, y, .4, r=.006)
    f = m.node('fork', 0, .1, .48)
    for y in (.14, .42): f.box('dark', .84, .07, .045, 0, y, .5, r=.008)
    for x in (-.28, .28): f.box('dark', .04, .36, .035, x, .13, .485, r=0)
    for x in (-.4, -.2, 0, .2, .4): f.box('dark', .025, .5, .025, x, .46, .5, r=0)
    f.box('dark', .84, .03, .03, 0, .95, .5, r=.004)
    for s in (-1, 1):
        f.prism('iron', [(.52, .5), (.555, .5), (.555, .075), (1.05, .058), (1.05, .046), (.52, .042)], .1, s * .24, 0, 0, 'x', .006)
    a = p.node('wheelF', 0, .19, .2); b = p.node('wheelR', 0, .16, -.72)
    for s in (-1, 1):
        b_wheel(a, s * .41, .19, .2, .19, .15, hub='ivory', side=s, seg=16); b_wheel(b, s * .39, .16, -.72, .16, .13, hub='ivory', side=s, seg=14)
        for z, r in ((.2, .225), (-.72, .195)):
            A = [(z + r * math.cos(q), .17 + r * math.sin(q)) for q in np.linspace(8, 172, 8) * D2R]
            for o in (True, False): surf(p, 'dark', [[(x, y, w) for w, y in A] for x in (s * .36, s * .5)], (s * .43, .1, z), o)

@model('shop')
def pallet_jack(p):
    """Рохля: вилы к +Z, рукоять наклонена назад."""
    for s in (-1, 1):
        p.prism('vermil', [(-.32, .1), (.68, .1), (.76, .06), (.76, .045), (.68, .05), (-.32, .055)], .15, s * .19, 0, 0, 'x', .006)
        p.cyl('rubber', .035, .1, s * .19 - .05, .036, .6, seg=10, axis='x')
    p.box('vermil', .53, .09, .1, 0, .06, -.35, r=.012)
    p.prism('vermil', [(-.22, .15), (.22, .15), (.1, .4), (-.1, .4)], .05, 0, 0, -.36, 'z', .008)
    p.cyl('chrome', .035, .2, 0, .24, -.44, seg=10); p.cyl('vermil', .055, .16, 0, .12, -.44, seg=12)
    for s in (-1, 1): b_wheel(p, s * .055, .085, -.46, .085, .06, hub='ivory', side=s)
    b_plate(p, 'yellow', .16, .08, 0, .26, -.334)
    a = p.node('handle', 0, .22, -.48)
    a.tube('dark', [(0, .2, -.47), (0, .5, -.6), (0, 1.0, -.8)], .02, 7)
    a.pipe('dark', [(0, .98, -.79), (-.13, 1.06, -.83), (-.13, 1.18, -.88), (.13, 1.18, -.88), (.13, 1.06, -.83), (0, .98, -.79)], .015, .05, 7, 2)
    a.rod('vermil', (.02, 1.08, -.83), (.1, 1.12, -.84), .008, seg=5)
