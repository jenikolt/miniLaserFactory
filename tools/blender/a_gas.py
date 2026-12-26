# a_gas.py — газ: рампа кислорода и криоцилиндр азота. Стрелки needle и маховики valve — узлы с осью в центре поворота.

def reducer(p, x, y, z, s=1, needle=None, a=60):
    """Редуктор: корпус-шестигранник, колокол с винтом, два манометра."""
    p.cyl('brass', .034 * s, .05 * s, x, y - .025 * s, z, seg=8)
    p.lathe('brass', [(.03 * s, 0), (.05 * s, .008 * s), (.052 * s, .02 * s), (.03 * s, .04 * s)], x, y, z + .02 * s, 18, 'z')
    p.cyl('zinc', .01 * s, .05 * s, x, y, z + .05 * s, seg=8, axis='z')
    p.box('zinc', .06 * s, .012 * s, .012 * s, x, y - .006 * s, z + .09 * s, r=.003)
    for q in (-1, 1):
        p.rod('brass', (x, y, z), (x + q * .06 * s, y + .07 * s, z), .009 * s, seg=6)
        gauge(p, .042 * s, x + q * .075 * s, y + .1 * s, z + .012 * s, node=needle if q > 0 else None, angle=a * q)

def handwheel(p, node, r, x, y, z, axis='z', mat='vermil'):
    """Маховик: обод, ступица, четыре спицы."""
    q = p.node(node, x, y, z)
    with q.at(x, y, z, rx=0 if axis == 'z' else -90):
        q.tube(mat, [(r * math.cos(a), r * math.sin(a), 0) for a in np.arange(18) * PI / 9], r * .14, 6, wrap=True)
        for i in range(4): q.rod(mat, (0, 0, 0), (r * math.cos(i * PI / 2), r * math.sin(i * PI / 2), 0), r * .09, seg=5)
        q.cyl(mat, r * .28, r * .36, 0, 0, -r * .18, seg=10, axis='z', b=.002)
        q.cyl('zinc', r * .12, r * .5, 0, 0, -r * .2, seg=6, axis='z', b=0)
    return q

@model('machine', 1.5, 1.75, .6)
def cylinder_rack(p):
    p.box('yellow', 1.5, .03, .56, 0, 0, 0, r=.006)
    for x in (-.72, .72):
        p.box('yellow', .05, 1.62, .05, x, .03, -.22, r=.006)
        p.box('yellow', .05, .6, .05, x, .03, .2, r=.006)
        p.box('yellow', .05, .05, .42, x, .58, -.01, r=.006)
    for y in (.6, 1.1, 1.58): p.box('yellow', 1.46, .05, .03, 0, y, -.235, r=.005)
    p.box('white', 1.0, .16, .012, 0, 1.52, -.205, r=.004)  # поле 1.0×0.16: «КИСЛОРОД · маслоопасно»
    for i in range(4):
        x = -.54 + i * .36
        p.lathe('blue', [(.12, .03), (.135, .045), (.135, 1.06), (.125, 1.13), (.09, 1.2), (.05, 1.235), (.045, 1.25)], x, 0, -.04, 26)
        p.lathe('dark', [(.136, .8), (.137, .802), (.137, .86), (.136, .862)], x, 0, -.04, 26, cap=False)
        p.lathe('zinc', [(.05, 1.24), (.052, 1.26), (.05, 1.28)], x, 0, -.04, 16)
        p.cyl('brass', .022, .09, x, 1.28, -.04, seg=10)
        p.cyl('brass', .014, .06, x, 1.32, -.1, seg=8, axis='z')
        p.lathe('dark', [(.03, 1.37), (.036, 1.375), (.036, 1.39), (.03, 1.395)], x, 0, -.04, 12)
        p.pipe('copper', [(x, 1.32, -.1), (x + .05, 1.36, -.15), (x + .05, 1.42, -.17), (x, 1.44, -.19)], .009, .04, 7)
    # цепь-ограждение, коллектор, редуктор
    for i in range(3): p.hose('zinc', [(-.72 + i * .48, .62, .225), (-.48 + i * .48, .52, .235), (-.24 + i * .48, .62, .225)], .01, 6, 5)
    p.box('yellow', 1.46, .04, .03, 0, .6, .2, r=.005)
    p.cyl('copper', .018, 1.32, -.66, 1.44, -.19, seg=12, axis='x')
    p.cyl('copper', .014, .1, .47, 1.36, -.18, seg=8, axis='z')
    p.pipe('copper', [(.6, 1.44, -.19), (.68, 1.44, -.19), (.68, 1.44, -.02), (.68, 1.7, -.02), (.68, 1.7, -.26)], .014, .04, 8)
    reducer(p, .47, 1.36, -.1, 1.45, 'needle', 60)
    handwheel(p, 'valve', .05, .68, 1.3, .05)
    p.cyl('brass', .03, .07, .68, 1.27, -.02, seg=8)
    p.cyl('brass', .012, .06, .68, 1.3, -.01, seg=8, axis='z')
    p.pipe('copper', [(.68, 1.44, -.02), (.68, 1.2, -.02), (.68, 1.1, -.18)], .014, .04, 8)

@model('machine', .9, 2, .9)
def dewar(p):
    for a in range(5):
        with p.at(ry=a * 72 + 18):
            p.box('dark', .06, .05, .1, 0, .06, .3, r=.006)
            p.cyl('rubber', .045, .03, -.015, .045, .32, seg=14, axis='x')
    p.lathe('zinc', [(.36, .1), (.4, .11), (.4, .13), (.37, .14)], seg=36)
    p.lathe('inox', [(.3, .13), (.37, .15), (.39, .19), (.39, 1.44), (.375, 1.52), (.32, 1.58), (.22, 1.62), (.08, 1.635)], seg=40)
    for y in (.4, 1.24): p.lathe('steel', [(.391, y), (.396, y + .004), (.396, y + .026), (.391, y + .03)], seg=40, cap=False)
    # поле под надпись «АЗОТ −196 °C»: гладкая рубашка y 0.70…1.00; киноварная полоса сверху
    p.lathe('green', [(.3915, 1.06), (.393, 1.062), (.393, 1.13), (.3915, 1.132)], seg=40, cap=False)
    # защитное кольцо на стойках
    p.tube('chrome', [(.34 * math.cos(a), 1.92, .34 * math.sin(a)) for a in np.arange(26) * PI / 13], [.02, .02], 7, wrap=True)
    # разрыв спереди, у вентилей
    p.tube('chrome', [(.36 * math.cos(a), 1.72, .36 * math.sin(a)) for a in np.linspace(2.05, 2 * PI + 1.1, 23)], [.014, .014], 6)
    for a in (40, 140, 220, 320): p.rod('chrome', (.33 * math.cos(a * D2R), 1.56, .33 * math.sin(a * D2R)),
        (.34 * math.cos(a * D2R), 1.92, .34 * math.sin(a * D2R)), .015, seg=8)
    # арматура
    p.cyl('brass', .04, .1, 0, 1.62, 0, seg=10)
    p.lathe('frost', [(.06, 1.625), (.075, 1.64), (.07, 1.66), (.045, 1.67)], seg=16)
    p.cyl('zinc', .02, .16, 0, 1.7, 0, seg=10)
    gauge(p, .075, .02, 1.82, .09, node='needle', angle=45)
    p.rod('brass', (0, 1.76, 0), (.02, 1.8, .06), .012, seg=8)
    handwheel(p, 'valve', .055, -.17, 1.8, .12)
    p.cyl('brass', .022, .1, -.17, 1.8, .01, seg=8, axis='z')
    p.pipe('copper', [(0, 1.68, 0), (-.17, 1.68, 0), (-.17, 1.8, .02)], .014, .05, 8)
    p.lathe('brass', [(.016, 0), (.024, .01), (.024, .05), (.014, .07)], .2, 1.7, -.02, 10)
    p.cyl('hoseBlue', .02, .03, .18, 1.8, -.12, seg=12)
    p.cyl('brass', .012, .14, .18, 1.66, -.12, seg=8)
    # испаритель: ряд оребрённых труб по правому боку; снизу, где азот входит, они в инее
    G = [((.425 * math.cos(a * D2R)), .425 * math.sin(a * D2R), a) for a in (-28, -8, 12, 32)]
    q = lambda x, z, k: (x * k, z * k)
    p.pipe('copper', [(0, 1.7, 0), (.24, 1.7, -.08), (.38, 1.62, -.17), (G[0][0], 1.5, G[0][1]), (G[0][0], 1.36, G[0][1])], .012, .06, 8)
    for i, (x, z, a) in enumerate(G):
        p.cyl('alu', .013, 1.02, x, .36, z, seg=8, b=0)
        for k in range(3): p.box('alu', .0025, .94, .052, x, .4, z, r=0, ry=-a + k * 60)
        for k in range(3): p.box('frost', .004, .3 + .08 * ((i + k) % 3), .054, x, .39, z, r=0, ry=-a + k * 60)
        if i:
            u, w = G[i - 1][:2]
            y = .36 if i % 2 else 1.38
            d = -.045 if i % 2 else .045
            p.pipe('alu', [(u, y, w), (u, y + d, w), (x, y + d, z), (x, y, z)], .013, .03, 8)
        for y in (.42, 1.3): p.rod('zinc', (x * .92, y, z * .92), (x, y, z), .009, seg=6)
    x, z = G[-1][:2]
    p.pipe('copper', [(x, 1.36, z), (x, 1.44, z), (x * .8, 1.6, z * .8), (x * .5, 1.78, z * .5)], .012, .05, 8)
    R = random.Random(8)
    for i in range(16):
        a = R.uniform(0, 2 * PI)
        p.ball('frost', R.uniform(.012, .03), .08 * math.cos(a) * R.uniform(.6, 2.2), 1.635 + R.uniform(0, .012),
            .08 * math.sin(a) * R.uniform(.6, 2.2), sy=.45, seg=6, n=3)
    for i in range(12):
        x, z, _ = G[i % 4]
        p.ball('frost', R.uniform(.018, .03), x + R.uniform(-.01, .01), R.uniform(.34, .7), z + R.uniform(-.01, .01), sy=1.4, seg=5, n=3)
