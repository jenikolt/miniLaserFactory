# b_people_pets.py — кот Шайба (сидит и спит) и робот-уборщик. Полосы — кольцами вокруг тела, лапы и грудка белые.

def b_cat_head(p, at, tris=1100, asleep=False, k=1.0, rx=0, ry=0, rz=0):
    h = p.node('head', *at[0])
    with h.at(*at[1], rx=rx, ry=ry, rz=rz, k=k):
        c = Clay((-.09, -.075, -.08), (.09, .1, .1), .0028)
        c.ell((0, .002, -.004), (.056, .05, .052)).ell((0, -.012, .014), (.05, .036, .044), .02)
        c.cap((0, -.01, -.02), (0, -.06, -.035), .038, .04, .025)
        for s in (-1, 1):
            c.ell((s * .014, -.018, .05), (.0165, .013, .013), .008)
            c.chain([(s * .032, .03, -.004), (s * .041, .056, -.006), (s * .047, .078, -.008)], [.021, .0135, .004], .01, 2, flat=((0, 0, 1), 1.7))
            c.chain([(s * .035, .042, .012), (s * .044, .066, .006)], [.011, .004], .004, 1, '-', flat=((0, 0, 1), 1.6))
            if not asleep: c.ell((s * .022, .006, .048), (.0125, .0115, .008), .005, op='-')
        c.ell((0, -.03, .04), (.016, .01, .014), .01)
        c.cap((0, .01, .046), (0, -.008, .058), .011, .008, .01)
        def st(V):
            X, Y, Z = V.T
            on = lambda c: np.where(c, 0, -1)
            top = (np.cos(X * 215) - .3 - 6 * np.maximum(np.abs(X) - .03, 0)) * .006 + on((Y > .014) & (Z > -.03))      # буква «М» на лбу
            side = (np.sin((Y + .35 * np.abs(X) - .1 * Z) * 235 + 1) - .35) * .005 + on((np.abs(X) > .03) & (Y < .018) & (Y > -.045) & (Z > -.03))
            back = (np.sin(Z * 190 + 1.2 + 6 * np.abs(X)) - .35) * .005 + on(Z < -.022)
            return np.maximum(np.maximum(top, side), back)
        paint = [(st, 'asphalt'), (lambda V: np.minimum(-.006 - V[:, 1] + .4 * np.maximum(.03 - np.abs(V[:, 0]), 0) * (V[:, 2] > .02), np.minimum(V[:, 2] - .012, .034 - np.abs(V[:, 0]))), 'white'),
            (lambda V: 1 - (((np.abs(V) * (1, 0, 0) + V * (0, 1, 1) - (.041, .06, .012)) / (.011, .018, .014)) ** 2).sum(1) - 50 * np.maximum(-V[:, 2] + .001, 0), 'skin')]
        c.build(h, 'concrete', tris, paint, fine=1)
        h.ball('skin', .0062, 0, -.0055, .0655, 1.15, .75, .6, seg=8, n=5)
        for s in (-1, 1):
            if asleep: h.tube('dark', c.snap(spline([(s * .011, .003, .052), (s * .022, -.0025, .05), (s * .034, .005, .042)], 3), 5), .0016, 4)
            else:
                with h.at(s * .0222, .006, .0435, ry=s * 18):
                    h.ball('glowYellow' if False else 'brass', .0118, sz=.5, seg=12, n=6); h.ball('dark', .0088, 0, 0, .0036, .5, 1.05, .35, seg=8, n=5)
                    h.ball('white', .0024, .0032, .0042, .0062, seg=5, n=3)
            for i in range(3):
                a = np.array((s * .017, -.014 - .004 * i, .058)); h.tube('white', spline([a, a + (s * .03, .004 - .004 * i, -.002), a + (s * .058, .002 - .009 * i, -.014)], 2), [.0009, .0004], 3)
        h.tube('dark', c.snap(np.array([(-.011, -.021, .06), (-.004, -.0235, .064), (0, -.018, .066), (.004, -.0235, .064), (.011, -.021, .06)]), 4), .0012, 3)
    return h

def b_along(S):
    """Длина вдоль ломаной до ближайшей её точки — непрерывно, без ступенек."""
    S = np.array(S, float); D = np.diff(S, axis=0); W = (D ** 2).sum(1); L = np.concatenate([[0], np.cumsum(np.sqrt(W))])
    def f(V):
        t = np.clip(((V[:, None] - S[None, :-1]) * D[None]).sum(2) / W, 0, 1)
        i = ((V[:, None] - S[None, :-1] - t[..., None] * D[None]) ** 2).sum(2).argmin(1); k = np.arange(len(V))
        return L[i] + t[k, i] * np.sqrt(W[i])
    return f
def b_tabby(al, L, n, seed=1, th=.3, ph=0.0, side=None):
    """Полосы поперёк тела: n штук на метр, к концам линии сходят на нет; side(V) — изгиб полос, радианы; > 0 — полоса."""
    def f(V):
        a = al(V); q = a * n * 2 * PI + ph + .55 * wave(V, 13, seed) + (side(V) if side else 0)
        return np.minimum((np.sin(q) - th) / (n * 2 * PI), np.minimum(a - .008, L - .008 - a) * .5)
    return f

def b_cat_tail(p, P, r, tris=260):
    t = p.node('tail', *P[0]); S = spline(P, 8); A = np.array(P)
    c = Clay(A.min(0) - .05, A.max(0) + .05, .0036)
    c.chain(S, np.interp(np.linspace(0, 1, len(S)), np.linspace(0, 1, len(r)), r), 0, 1); c.floor(.001)
    al = b_along(S); L = al(S[-1:])[0]
    c.build(t, 'concrete', tris, [(lambda V: (np.sin(al(V) * 118 + 1) - .25) * .008, 'asphalt'), (lambda V: al(V) - L + .03, 'asphalt')], fine=1)
    return t

@model('people')
def cat(p):
    """Сидит, лицом к +Z."""
    c = Clay((-.14, -.02, -.2), (.14, .3, .14), .0036)
    S = spline([(0, .06, -.12), (0, .13, -.085), (0, .19, -.035), (0, .245, .01)], 6)
    c.ell((0, .08, -.055), (.083, .083, .09), rx=-12)
    c.chain([(0, .07, -.1), (0, .13, -.075), (0, .19, -.035), (0, .235, .0)], [.056, .062, .055, .043], .03)
    c.ell((0, .15, .0), (.062, .088, .062), .03, rx=12)
    for s in (-1, 1):
        c.ell((s * .066, .068, -.03), (.038, .066, .074), .014, rx=-20, rz=-s * 8)
        c.ell((s * .066, .013, .068), (.019, .0145, .032), .01).cap((s * .07, .016, -.01), (s * .066, .013, .06), .018, .013, .012)
        c.chain([(s * .038, .17, .03), (s * .034, .09, .05), (s * .028, .02, .057)], [.028, .02, .0155], .014)
        c.ell((s * .028, .013, .07), (.018, .0145, .025), .008)
    c.push(lambda X, Y, Z: .0011 * wave((X, Y * .5, Z), 180, 1)).floor(0, .006)
    al = b_along(S)
    tab = b_tabby(al, al(S[-1:])[0], 19, 2, .25, .6, lambda V: -11 * np.abs(V[:, 0]))
    st = lambda V: np.minimum(np.minimum(tab(V), (.05 - .1 * V[:, 1] - V[:, 2]) * .2), (V[:, 1] - .035) * .2)
    legs = lambda V: np.minimum((np.sin(V[:, 1] * 165) - .4) * .005, np.minimum(np.minimum(V[:, 2] - .04, .125 - V[:, 1]), V[:, 1] - .04) * .3)
    chest = lambda V: np.minimum(V[:, 2] - .03 - .25 * np.abs(V[:, 0]), np.minimum(.042 - np.abs(V[:, 0]), V[:, 1] - .11))
    c.build(p, 'concrete', 1900, [(st, 'asphalt'), (legs, 'asphalt'), (chest, 'white'), (lambda V: np.minimum(.032 - V[:, 1], V[:, 2] - .03), 'white')], fine=1)
    p.tube('vermil', [(.047 * math.cos(a), .243 + .008 * math.sin(a), .006 + .047 * math.sin(a)) for a in np.arange(16) * PI / 8], .0065, 5, wrap=True)
    with p.at(0, .235, .06, rx=8): p.lathe('zinc', [(.006, -.0015), (.0135, -.0015), (.0135, .0015), (.006, .0015)], seg=12, axis='z')   # шайба на ошейнике
    b_cat_head(p, ((0, .255, .006), (0, .295, .03)))
    b_cat_tail(p, [(0, .04, -.14), (.06, .026, -.175), (.12, .024, -.14), (.145, .023, -.06), (.125, .022, .02), (.085, .02, .06)], [.021, .023, .022, .021, .019, .013])

@model('people')
def cat_sleep(p):
    """Спит клубком, голова к +Z."""
    c = Clay((-.2, -.02, -.19), (.2, .17, .19), .004)
    R = [(.105 * math.cos(a), .058, -.012 + .088 * math.sin(a)) for a in np.linspace(-30, 250, 10) * D2R]
    c.chain(R, [.05, .058, .064, .068, .07, .07, .068, .064, .058, .045], .03, 3)
    c.ell((0, .05, -.02), (.08, .05, .07), .03)
    c.ell((-.07, .06, -.06), (.062, .062, .06), .02)
    c.chain([(-.06, .02, .08), (-.01, .018, .115), (.05, .018, .125)], [.024, .02, .017], .012)
    c.push(lambda X, Y, Z: .0013 * wave((X, Y, Z), 150, 1)).floor(0, .008)
    al = b_along(spline(R, 4))
    q = spline(R, 4); tab = b_tabby(al, al(q[-1:])[0], 17, 5, .2, 0, lambda V: 7 * np.maximum(.06 - V[:, 1], 0))
    st = lambda V: np.minimum(tab(V), (V[:, 1] - .022) * .2)
    c.build(p, 'concrete', 1700, [(st, 'asphalt'), (lambda V: 1 - (((V - (.055, .015, .125)) / (.035, .03, .035)) ** 2).sum(1), 'white')], fine=1)
    b_cat_head(p, ((.085, .07, .05), (.075, .07, .088)), 1000, True, rx=16, ry=-32, rz=-16)
    b_cat_tail(p, [(-.12, .03, -.02), (-.145, .026, .05), (-.115, .025, .115), (-.05, .026, .148), (.02, .026, .152)], [.022, .023, .022, .02, .012])

@model('people', .52, .2, .52)
def sweeper(p):
    """Робот-уборщик: лицо к +Z, щётка справа спереди торчит из-под корпуса."""
    p.lathe('dark', [(.2, .018), (.235, .024), (.25, .036), (.25, .06)], seg=30)
    p.lathe('ivory', [(.25, .056), (.258, .066), (.257, .1), (.245, .124), (.215, .137), (.13, .143), (0, .144)], seg=30)
    p.lathe('rubber', [(.252, .044), (.262, .05), (.262, .064), (.252, .07)], seg=30, cap=False)
    p.lathe('green', [(.112, .138), (.112, .15), (.1, .157), (.05, .16), (0, .16)], seg=22)
    p.lathe('dark', [(.045, .157), (.045, .176), (.052, .179), (.052, .192), (.042, .199), (0, .199)], seg=16)   # лидар
    with p.at(0, .095, .2475, rx=-9):   # «лицо»: тёмный щиток с глазами
        p.prism('plasticBlack', rrect(.17, .052, .024, 4), .03, 0, 0, -.003, axis='z', b=.004)
        for s in (-1, 1): p.ball('glowGreen', .0135, s * .04, .002, .0125, 1, 1.25, .35, seg=10, n=6)
        p.tube('glowGreen', [(-.014, -.01, .0128), (0, -.0145, .0128), (.014, -.01, .0128)], .0022, 4)
    for s in (-1, 1): b_wheel(p, s * .16, .035, -.02, .035, .03, seg=10)
    b_wheel(p, 0, .025, .15, .025, .02, seg=8)
    p.box('vermil', .06, .012, .03, 0, .139, -.17, r=.004); p.cyl('glowGreen', .006, .003, .1, .1415, -.13, seg=8, b=0)
    b_plate(p, 'yellow', .13, .035, 0, .095, -.254, ry=180, t=.004)
    b = p.node('brush', .175, .022, .165)
    b.cyl('vermil', .026, .014, .175, .016, .165, seg=10)
    for i in range(3):
        a = i * 2 * PI / 3
        for q in (-.13, 0, .13):
            u = np.array((math.cos(a + q), 0, math.sin(a + q)))
            b.rod('yellow', np.array((.175, .02, .165)) + u * .02, np.array((.175, .004, .165)) + u * .085, .0035, .0022, 4)
