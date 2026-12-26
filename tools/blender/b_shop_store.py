# b_shop_store.py — склад металла, лом, разборка, упаковка: стеллаж, контейнер, столы, ящик, рольганг, коробки.
RACK_Y = [round(.36 + .41 * i, 3) for i in range(5)]   # низ листа в кассете; верх стопки на 0.05 выше (у c4 — 2.05)
RACK_M = ['steel', 'inox', 'alu', 'brass', 'copper']

@model('shop', 3.3, 2.3, 1.9)
def rack(p):
    for a in (-1, 1):
        for b in (-1, 1):
            p.box('blue', .1, 2.26, .1, a * 1.55, .02, b * .87, r=.012)
            p.box('blue', .2, .025, .2, a * 1.55, 0, b * .85, r=.006)
            p.bolts('zinc', [(a * 1.55 + q * .07, .025, b * .85 + e * .07) for q, e in ((-1, 1), (1, -1))], .014, .014, 'y')
            p.box('yellow', .108, .16, .108, a * 1.55, .2, b * .87, r=.01)
        p.box('blue', .09, .09, 1.7, a * 1.55, 2.21, 0, r=.012)
        p.box('blue', .07, .08, 1.7, a * 1.57, .08, 0, r=.01)
    for b in (-1, 1):
        p.box('blue', .08, 1.92, .07, 0, .02, b * .885, r=.01)
        p.box('blue', 3.02, .08, .06, 0, .08, b * .88, r=.01)
        for i, y in enumerate(RACK_Y):
            p.box('blue', 3.04, .05, .06, 0, y - .13, b * .875, r=.006)
            p.box('zinc', 3.0, .02, .05, 0, y - .08, b * .83, r=0)
            if b > 0: b_plate(p, 'ivory', .42, .1, -1.12, y - .075, .905, bolts=1)
    for i in (0, 1):   # раскосы сзади
        p.rod('zinc', (-1.5 + i * 1.5, .2, -.92), (0 + i * 1.5, 1.88, -.92), .012, seg=5)
        p.rod('zinc', (0 + i * 1.5, .2, -.925), (-1.5 + i * 1.5, 1.88, -.925), .012, seg=5)
    b_plate(p, 'yellow', .8, .2, .95, 2.17, .87, bolts=1)
    p.rod('blue', (.6, 2.0, .885), (.6, 2.1, .885), .012, seg=6); p.rod('blue', (1.3, 2.0, .885), (1.3, 2.1, .885), .012, seg=6)
    for i, y in enumerate(RACK_Y):
        c = p.node(f'c{i}', 0, y, 0)
        for b in (-1, 1):
            c.box('yellow', 3.02, .055, .05, 0, y - .062, b * .765, r=.008)
            for x in (-1.3, -.4, .5, 1.35): c.cyl('zinc', .022, .03, x, y - .038, b * .79 if b > 0 else -.82, seg=8, b=0, axis='z')
        for x in (-1.48, -.75, 0, .75, 1.48): c.box('yellow', .06, .04, 1.5, x, y - .042, 0, r=.005)
        for x in (-1.1, -.37, .37, 1.1): c.box('plywood', .05, .028, 1.42, x, y - .028, 0, r=0)
        c.box('yellow', .035, .12, 1.56, 1.52, y - .065, 0, r=.008)
        with c.at(1.538, y - .012, 0, ry=90):
            c.handle('zinc', .3, 0, .012, 0, .05, .011)
            for q in (-.52, .52): b_plate(c, 'white', .26, .07, q, .004, 0)
        k = c.node('stack', 0, y, 0); k.keep = 1
        b_sheets(k, RACK_M[i], SHEET_W, SHEET_D, y, (6, 5, 4, 3, 5)[i], (.05 / (6, 5, 4, 3, 5)[i]), i + 1)

SHEET_W, SHEET_D = 2.6, 1.4

@model('shop', 3, .6, 1.5)
def scrap_bin(p):
    b_tray(p, 'vermil', 2.92, .46, 1.42, y=.09, t=.03, r=.05, flare=.06, inner='iron')
    P = [(a, .565, -b) for a, b in rrect(2.93, 1.43, .06, 2)]
    p.tube('vermil', P, .032, 8, wrap=True)
    for b in (-1, 1):
        for x in (-1.15, -.58, 0, .58, 1.15): p.box('vermil', .07, .44, .05, x, .1, b * .71, r=.012, rx=b * 2.5)
        p.box('dark', 2.7, .07, .1, 0, .05, b * .5, r=.01)
    for a in (-1, 1):
        for z in (-.35, .35): p.box('vermil', .05, .44, .07, a * 1.46, .1, z, r=.012, rz=-a * 2.5)
        for z in (-.55, .55): b_castor(p, a * 1.2, z, .045, h=.1)
        for z in (-.5, .5):   # проушины для крана
            p.prism('yellow', [(-.05, .0), (.05, .0), (.03, .09), (-.03, .09)], .02, a * 1.42, .5, z, 'x', .004)
    b_plate(p, 'ivory', .9, .2, 0, .33, .735, rx=2.5, bolts=1)
    b_plate(p, 'yellow', .16, .16, -.86, .33, .735, rx=2.5)
    R = random.Random(5)
    for i in range(34):   # обрезь на дне
        m = R.choice(['steel', 'zinc', 'iron', 'inox', 'brass', 'copper', 'steel'])
        x, z = R.uniform(-1.2, 1.2), R.uniform(-.5, .5)
        y = .14 + .13 * (1 - (x / 1.4) ** 2) * R.random() + .02
        k = R.random()
        with p.at(x, y, z, R.uniform(-32, 32), R.uniform(0, 360), R.uniform(-32, 32)):
            if k < .45: p.box(m, R.uniform(.25, .6), .008, R.uniform(.03, .07), r=0)
            elif k < .75:
                w = R.uniform(.1, .2)
                p.prism(m, [(-w, -w * .6), (w * .4, -w * .7), (w, w * .1), (w * .2, w * .25), (w * .1, w * .8), (-w * .8, w * .5)], .008, axis='y', b=0)
            else: q = R.uniform(.07, .13); p.prism(m, circle(q, n=12), .008, axis='y', b=0)

@model('shop')
def sheet_pallet(p):
    for x in (-.75, .75): b_pallet(p, x, 0, 0, 1.3, 1.3, seed=int(x * 9))
    for x in (-1, 0, 1): p.box('wood', .07, .04, 1.36, x, .14, 0, r=0)
    b_sheets(p, 'steel', 2.6, 1.4, .18, 9, .009, 8, off=.018)
    for x in (-.8, .8):   # бандажная лента
        p.box('dark', .035, .003, 1.44, x, .262, 0, r=0)
        for b in (-1, 1): p.box('dark', .035, .1, .003, x, .165, b * .722, r=0)
        p.box('zinc', .05, .012, .05, x, .263, .3, r=.002)
    b_plate(p, 'paper', .2, .14, .25, .268, .45, rx=-90, ry=8, t=.002)

@model('shop', 1.6, 1.5, .7)
def offcut_rack(p):
    """Стойка деловых остатков: листы стоят на ребре между перегородками, лицо к +Z."""
    for a in (-1, 1):
        p.box('green', .06, 1.44, .06, a * .77, .03, -.3, r=.01)
        p.box('green', .06, .5, .06, a * .77, .03, .3, r=.01)
        p.rod('green', (a * .77, .5, .29), (a * .77, 1.32, -.28), .025, seg=8)
        p.box('green', .07, .06, .7, a * .77, 0, 0, r=.01)
    p.box('green', 1.52, .05, .05, 0, 1.43, -.3, r=.01)
    p.box('green', 1.52, .05, .05, 0, .9, -.31, r=.01)
    for z in (-.28, 0, .28): p.box('plywood', 1.5, .04, .08, 0, .06, z, r=.004)
    X = [-.77 + .22 * i for i in range(8)]
    for x in X[1:-1]:
        p.rod('zinc', (x, .1, .28), (x, .46, .28), .011, seg=6); p.rod('zinc', (x, .46, .28), (x, 1.44, -.3), .011, seg=6)
    R = random.Random(11)
    M = ['steel', 'steel', 'inox', 'alu', 'brass', 'copper', 'zinc']
    for i in range(7):
        for k in range(R.choice((2, 3))):
            h, d = R.uniform(.5, 1.12), R.uniform(.42, .56)
            x = X[i] + .06 + k * .045
            P = [(-d / 2, 0), (d / 2, 0), (d / 2, h * .55), (d / 2 - .1 * R.random(), h * .6), (d * .05, h * .8), (-d * .1, h), (-d / 2, h)]
            with p.at(x, .1, -.02, rz=R.uniform(-3, 3)): p.prism(M[i], P, .008, 0, 0, 0, 'x', 0)
    for i in range(7): b_plate(p, 'ivory', .15, .07, X[i] + .11, .075, .325, t=.004)
    p.box('green', 1.52, .1, .02, 0, .03, .315, r=.004)

@model('shop', 2.6, .86, 1.3)
def sort_table(p):
    for a in (-1, 1):
        for b in (-1, 1): p.box('green', .08, .76, .08, a * 1.18, .02, b * .54, r=.012); p.cyl('rubber', .045, .03, a * 1.18, 0, b * .54, seg=10, b=.004)
        p.box('green', .06, .06, 1.02, a * 1.18, .2, 0, r=.01)
        p.box('green', .06, .1, 1.02, a * 1.18, .68, 0, r=.01)
    for b in (-1, 1): p.box('green', 2.3, .1, .05, 0, .68, b * .54, r=.01)
    p.box('zinc', 2.34, .02, 1.06, 0, .24, 0, r=.004)
    p.box('wood', 2.56, .045, 1.26, 0, .78, 0, r=.01)
    p.box('rubber', 2.52, .035, 1.22, 0, .825, 0, r=.012)
    p.pipe('zinc', [(a, .823, -b) for a, b in rrect(2.56, 1.26, .04, 1)], .02, .02, 6, 1, True)
    # полка: ящики под детали, молоток-выколотка, перчатки
    for i, x in enumerate((-.82, -.38, .06)):
        b_tray(p, ('vermil', 'blue', 'yellow')[i], .38, .16, .5, x, .26, .1, .012, .02, .03)
    for i in range(5): p.prism('steel', circle(.09, n=8), .012, -.85 + .02 * i, .29 + .013 * i, .1 + .015 * (-1) ** i, 'y', 0)
    b_plate(p, 'ivory', .5, .08, 0, .73, .566, bolts=1)
    p.box('dark', .02, .1, .3, 1.27, .6, .1, r=.004)
    for q, z in ((0, .0), (1, .12)):   # молоток и лом-гвоздодёр на крюках справа
        p.rod('wood', (1.29, .74, z + .02), (1.29, .42, z + .02), .011, .014, 7)
    p.box('rubber', .05, .05, .13, 1.29, .72, .02, r=.012); p.box('iron', .04, .04, .11, 1.29, .73, .14, r=.006)
    p.cyl('wood', .03, .025, 0, 0, 0, seg=6) if False else None

@model('shop')
def parts_cart(p):
    """Тележка под готовые детали: два лотка, ручка к −X."""
    for y in (.18, .56):
        b_tray(p, 'green', .9, .1, .56, y=y, t=.014, r=.03, inner='rubber')
    for a in (-1, 1):
        for b in (-1, 1): p.cyl('zinc', .016, .62 if a > 0 else .84, a * .42, .13, b * .25, seg=8); b_castor(p, a * .38, b * .22, .055, ry=20 * a * b, brake=a < 0)
    p.pipe('zinc', [(-.42, .9, -.25), (-.5, .97, -.25), (-.5, .97, .25), (-.42, .9, .25)], .016, .05, 8, 2)
    p.tube('rubber', [(-.5, .97, -.16), (-.5, .97, .16)], .021, 8)
    R = random.Random(4)
    for i in range(9):
        with p.at(-.28 + .28 * (i % 3), .575 + .014 * (i // 3), -.02, ry=R.uniform(-20, 20)):
            p.prism('steel', [(math.cos(t) * (.1 if j % 2 else .125), math.sin(t) * (.1 if j % 2 else .125)) for j, t in enumerate(np.arange(16) * PI / 8)], .012, axis='y', b=0)
    for i in range(4): p.box('inox', .3, .012, .2, -.2 + i * .01, .2 + i * .013, .02, r=0, ry=R.uniform(-6, 6))
    b_plate(p, 'ivory', .3, .07, 0, .61, .28)

@model('shop', 1.1, .5, 1.1)
def crate(p):
    """Ящик заказа, открыт; дно внутри y = 0.07, полость 1.0×1.0."""
    R = random.Random(2)
    for i in range(7): p.box('wood', .146, .022, 1.06, -.46 + i * .1533, .05, 0, r=0)
    for z in (-.4, 0, .4): p.box('woodDark', 1.04, .05, .1, 0, 0, z, r=.004)
    for i in range(3):
        y = .075 + i * .143
        for s in (-1, 1):
            p.box('wood', 1.1, .128, .022, 0, y, s * .539, r=.004, rz=R.uniform(-.3, .3)); p.box('wood', .022, .128, 1.05, s * .539, y, 0, r=.004, rx=R.uniform(-.3, .3))
    for a in (-1, 1):
        for b in (-1, 1): p.box('woodDark', .05, .43, .05, a * .503, .07, b * .503, r=.004)
        p.box('zinc', .1, .06, .003, a * .5, .42, .5515, r=0); p.box('zinc', .1, .06, .003, a * .5, .08, .5515, r=0)
        for y in (.1, .16, .44): p.cyl('iron', .006, .004, a * .5, y, .552, seg=5, b=0, axis='z')
    b_plate(p, 'paper', .34, .16, 0, .285, .55, t=.003, r=.005)
    p.box('dark', .02, .025, .16, .551, .33, 0, r=0); p.box('dark', .02, .025, .16, -.551, .33, 0, r=0)

@model('shop', 1.2, .62, 1.5)
def conveyor_seg(p):
    for s in (-1, 1):
        p.box('green', .05, .13, 1.5, s * .575, .47, 0, r=.01)
        for z in (-.55, .55):
            p.box('green', .06, .47, .06, s * .55, .02, z, r=.008); p.box('rubber', .1, .025, .1, s * .55, 0, z, r=.005)
    for z in (-.55, .55): p.box('green', 1.06, .05, .04, 0, .18, z, r=.006)
    for i in range(13):
        z = -.692 + i * .11533
        p.cyl('chrome', .034, 1.09, -.545, .586, z, seg=10, b=0, axis='x')
        p.rod('zinc', (-.604, .586, z), (.604, .586, z), .009, seg=5)
    for s in (-1, 1): p.box('yellow', .012, .03, 1.5, s * .6, .53, 0, r=0)

@model('shop', 1.6, .95, .8)
def pack_table(p):
    """Стол упаковки: рулон плёнки на стойке слева, пузырчатая плёнка снизу, лента и нож."""
    b_legs4(p, 'green', 1.46, .66, .7, .05)
    p.box('wood', 1.6, .045, .8, 0, .695, 0, r=.01)
    p.box('plywood', 1.42, .025, .62, 0, .22, 0, r=.004)
    for b in (-1, 1): p.box('green', 1.4, .06, .035, 0, .63, b * .33, r=.005)
    for s in (-1, 1): p.box('zinc', .03, .2, .04, -.42 + s * .33, .74, -.27, r=.004)
    p.rod('zinc', (-.78, .845, -.27), (-.06, .845, -.27), .01, seg=6)
    p.lathe('plasticWhite', [(.03, 0), (.1, 0), (.1, .52), (.03, .52)], -.68, .845, -.27, 16, 'x')
    p.box('plasticWhite', .5, .003, .3, -.42, .742, -.05, r=0)
    p.lathe('cardboard', [(.032, -.01), (.034, -.01), (.034, .53), (.025, .53)], -.68, .845, -.27, 10, 'x', cap=False)
    p.lathe('plasticGrey', [(.04, 0), (.13, 0), (.13, .8), (.04, .8)], -.4, .375, -.05, 16, 'x')
    with p.at(.3, .74, .12, ry=25):   # диспенсер ленты
        p.box('vermil', .07, .03, .2, 0, 0, 0, r=.008)
        p.lathe('labelYellow', [(.025, -.022), (.055, -.022), (.055, .022), (.025, .022)], 0, .075, .02, 14, 'x')
        p.prism('vermil', [(-.08, .02), (.06, .02), (.03, .09), (.0, .09)], .008, .032, 0, 0, 'x', 0)
    b_carton(p, .32, .2, .26, .52, .74, -.16, 12)
    p.rod('yellow', (.1, .748, .25), (.23, .748, .2), .009, seg=6); p.rod('zinc', (.23, .748, .2), (.27, .748, .184), .005, seg=4)
    for i in range(3): p.box('cardboard', .8, .01, .5, .2, .245 + i * .011, 0, r=0, ry=i - 1)
    b_plate(p, 'ivory', .4, .055, .4, .66, .348)

@model('shop')
def box_flat(p):
    """Стопка сложенных коробок."""
    R = random.Random(9)
    for i in range(9): p.box('cardboard', .72, .012, .5, R.uniform(-.012, .012), i * .0135, R.uniform(-.01, .01), r=0, ry=R.uniform(-1.5, 1.5))
    p.box('paper', .03, .003, .52, .1, .1215, 0, r=0)

@model('shop')
def box_a(p): b_carton(p, .46, .34, .36)

@model('shop')
def box_b(p):
    """Открытая коробка с деталями в стружке."""
    b_tray(p, 'cardboard', .5, .26, .4, t=.008, r=.004, seg=1)
    for s in (-1, 1):
        p.box('cardboard', .49, .17, .006, 0, .25, s * .25, r=0, rx=s * 55); p.box('cardboard', .006, .17, .39, s * .3, .25, 0, r=0, rz=-s * 60)
    p.box('paper', .47, .02, .37, 0, .15, 0, r=.008)
    for i in range(4): p.prism('brass', [(math.cos(t) * (.06 if j % 2 else .075), math.sin(t) * (.06 if j % 2 else .075)) for j, t in enumerate(np.arange(16) * PI / 8)], .012, -.12 + i * .08, .185, .06 * (-1) ** i, 'y', 0, move() @ rot())

@model('shop', 1.2, .14, .8)
def pallet(p): b_pallet(p)

@model('shop')
def pallet_boxes(p):
    b_pallet(p, seed=8)
    B = [(.56, .3, .38, -.3, 0, -.19, 1), (.56, .3, .38, .3, 0, -.19, -2), (.4, .3, .36, -.36, 0, .2, 0), (.38, .24, .36, .04, 0, .2, 3), (.32, .3, .36, .42, 0, .2, 0),
        (.56, .26, .38, -.28, .3, -.18, 4), (.5, .3, .38, .3, .3, -.17, 0), (.42, .22, .34, -.3, .3, .2, -5), (.36, .2, .3, -.2, .56, -.15, 14)]
    for w, h, d, x, y, z, a in B: b_carton(p, w, h, d, x, .14 + y, z, a)
    for x in (-.2, .36): p.box('dark', .02, .002, .4, x, .7 if x < 0 else .741, -.17, r=0) if False else None
