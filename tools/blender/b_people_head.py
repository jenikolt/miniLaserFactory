# b_people_head.py — голова: череп, лицо, причёски, борода, усы; каска, очки, кепка, шапка, косынка. Координаты лица — от середины черепа HC.

def b_head(b, skin='skin', hair='hair', style='short', tris=1500, jaw=1.0, long=0.0, nose=1.0, cheeks=1.0, beard=0, female=False, brow=1.0, brow_y=0.0,
    brow_tilt=0.0, smile=.012, mouth_w=.036, mouth='leather', eye=1.0, wrinkles=False, hat=None, ears=1.0):
    """Узел head с лицом. style: short, bob, bun, bald, crop; hat — сколько прижать волосы (y, выше которой головной убор)."""
    h = b.node('head', *JNT['head'])
    h.stack[0] = move(*JNT['head']) @ Matrix.Scale(HEAD_K, 4) @ move(*[-v for v in JNT['head']])
    c = Clay(HC + (-.225, -.235, -.225), HC + (.225, .2, .225), .0052)
    q = lambda x, y, z: HC + np.array((x, y, z))
    c.ell(q(0, .012, -.008), (.147, .142, .147))
    c.ell(q(0, -.062 - long * .5, .02), (.118 * jaw, .088 + long, .112), .05)
    for s in (-1, 1):
        c.ell(q(s * .068 * jaw, -.05, .072), (.05, .046, .046 + .008 * cheeks), .04)
        c.ell(q(s * .05, .008, .152), (.032, .026, .012), .03, op='-')
        c.ell(q(s * .152, -.012, -.012), (.018 * ears, .036 * ears, .024 * ears), .008, ry=s * 24, rx=-10)
        c.ell(q(s * .167, -.01, -.002), (.01, .02, .013), .006, ry=s * 24, rx=-10, op='-')
    c.ell(q(0, -.128 - long, .064), (.04 * jaw, .024, .034), .035)
    c.cap(q(0, .0, .128), q(0, -.026, .15), .013, .017 * nose, .02)
    c.ell(q(0, -.032, .154), (.0235 * nose, .02 * nose, .021 * nose), .01)
    for s in (-1, 1): c.ell(q(s * .017 * nose, -.036, .146), (.012 * nose, .011 * nose, .012 * nose), .008)
    if not beard and mouth: c.chain([q(-mouth_w, -.075 + smile, .125), q(0, -.079, .142), q(mouth_w, -.075 + smile, .125)], .0035, .012, 3, op='-')
    L = lambda V: V - HC
    def hairline(V):
        X, Y, Z = L(V).T
        t = np.clip((Z + .02) / .13, 0, 1)
        front = lerp(-.035 if style != 'crop' else .0, .088 if not female else .075, t ** .55)
        back = -.035 - .075 * np.clip((-.02 - Z) / .06, 0, 1)
        y = np.where(Z > -.02, front, back)
        side = np.where((np.abs(X) > .1) & (Z > .02) & (Z < .062), .05, 0)   # виски
        return Y - y + side * (not female) + .004 * wave(V, 45, 2)
    masks = [hairline]
    if style == 'bald': masks = [lambda V: np.minimum(hairline(V), .045 - L(V)[:, 1])]
    if style == 'bob':
        masks.append(lambda V: np.minimum(np.minimum(L(V)[:, 1] + .15, .072 - L(V)[:, 2] - .5 * np.maximum(L(V)[:, 1] - .0, 0)), np.abs(L(V)[:, 0]) - .06 - .5 * np.maximum(-L(V)[:, 2], 0)))
        masks.append(lambda V: np.minimum(L(V)[:, 1] + .15, -.05 - L(V)[:, 2]))
        masks.append(lambda V: np.minimum(np.abs(L(V)[:, 0]) - .098, np.minimum(.088 - L(V)[:, 2], L(V)[:, 1] + .15)))
        for s in (-1, 1): c.chain([q(s * .118, .07, .02), q(s * .15, -.01, .012), q(s * .146, -.09, .02), q(s * .122, -.128, .036)], [.04, .044, .044, .026], .02)
        c.chain([q(-.1, -.08, -.08), q(0, -.09, -.11), q(.1, -.08, -.08)], [.05, .055, .05], .03)
        # чёлка набок
        c.chain([q(.05, .12, .085), q(-.02, .1, .128), q(-.085, .055, .118), q(-.125, .0, .07)], [.03, .031, .027, .02], .016)
        masks.append(lambda V: np.minimum(.052 - np.abs(L(V)[:, 1] - .092 - .62 * np.minimum(L(V)[:, 0] + .02, 0) ), np.minimum(L(V)[:, 2] - .04, L(V)[:, 1] + .02)))
    vol = dict(short=.012, bob=.014, bun=.011, bald=.007, crop=.007, none=0)[style]
    def puff(X, Y, Z):
        X, Y, Z = np.broadcast_arrays(X, Y, Z); V = np.stack([X.ravel(), Y.ravel(), Z.ravel()], 1)
        g = np.max([m(V) for m in masks], 0)
        g = np.clip(g / .02 + .3, 0, 1)
        if hat is not None: g = g * np.clip((hat + .02 - (V - HC)[:, 1]) / .03, 0, 1)
        a = np.arctan2(V[:, 0], V[:, 2] - HC[2])
        return (g * (vol + .0022 * np.sin(a * 17 + 2.5 * np.sin((V[:, 1] - HC[1]) * 22 + 1)))).reshape(X.shape)
    if vol: c.push(puff)
    if style == 'bun':
        c.ell(q(0, .1, -.125), (.062, .058, .055), .008)
        masks.append(lambda V: 1 - (((L(V) - (0, .1, -.125)) / (.075, .07, .068)) ** 2).sum(1))
    paint = [((lambda m: lambda V: m(V))(m), hair) for m in masks]
    if beard:
        def bm(V):
            X, Y, Z = L(V).T
            low = np.maximum(-.048 - Y - .5 * np.maximum(.035 - np.abs(X), 0), np.minimum(.1 - np.abs(Z - .03) - .055, .0 - Y) * (np.abs(X) > .1) - .02 * (np.abs(X) <= .1))
            return np.minimum(low, Z + .03) + .003 * wave(V, 50, 4)
        def bp(X, Y, Z):
            X, Y, Z = np.broadcast_arrays(X, Y, Z); V = np.stack([X.ravel(), Y.ravel(), Z.ravel()], 1)
            return (np.clip(bm(V) / .02 + .2, 0, 1) * (beard + .0025 * np.sin(np.arctan2(V[:, 0], V[:, 1] - HC[1] - .05) * 22))).reshape(X.shape)
        c.push(bp); paint.append((bm, hair))
    c.build(h, skin, tris, paint, fine=0)
    # глаза: белок, зрачок, блик
    for s in (-1, 1):
        P, N = b_on(c, HC[0] + s * .05, HC[1] + .0)
        e = .0165 * eye
        with h.at(*(P - N * .003), ry=s * 13, rx=-3):
            h.ball('white', e, 0, 0, 0, 1.12, 1.28, .46, seg=10, n=6)
            h.ball('dark', e * .74, -s * e * .1, -e * .02, e * .27, .95, 1.12, .42, seg=9, n=5)
            h.ball('white', e * .22, e * .26, e * .36, e * .56, 1, 1, .5, seg=5, n=3)
            lid = [(-e * 1.2, e * .55, e * .1), (-e * .55, e * 1.22, e * .3), (e * .55, e * 1.22, e * .3), (e * 1.2, e * .55, e * .1)]
            h.tube('hair' if female else skin, spline(lid, 2), [e * .12, e * .24, e * .12] if female else [e * .2, e * .34, e * .2], 4)
            if female: h.tube('hair', [(s * e * 1.1, e * .7, e * .15), (s * e * 1.65, e * 1.05, e * .05)], [e * .2, e * .06], 3)
        y = .046 + brow_y
        b_stroke(h, c, hair, [(HC[0] + s * .024, HC[1] + y - brow_tilt), (HC[0] + s * .05, HC[1] + y + .009), (HC[0] + s * .079, HC[1] + y - .004 + brow_tilt)], .0066 * brow, 5, .5)
        if wrinkles: b_stroke(h, c, skin, [(s * .035, HC[1] - .03), (s * .055, HC[1] - .034), (s * .072, HC[1] - .022)], .0035, 4, .2)
    if beard < .5 and mouth:
        m = 0 if not beard else -.004
        b_stroke(h, c, mouth, [(-mouth_w, HC[1] - .078 + smile + m), (-mouth_w * .5, HC[1] - .083 + smile * .3 + m), (mouth_w * .5, HC[1] - .083 + smile * .3 + m), (mouth_w, HC[1] - .078 + smile + m)], .0042 if not female else .006, 5, .15)
    return h, c

def b_grin(h, c, w=.044, y=-.074, d=.02, up=.014, line='leather'):
    """Широкая улыбка: полоска зубов и тонкая линия губ вокруг."""
    U = np.linspace(-1, 1, 11)
    top = [(u * w, HC[1] + y + up * u * u) for u in U]; bot = [(u * w, HC[1] + y - d * (1 - u * u) ** .8 + up * u * u) for u in U]
    R = []
    for v in (0, .5, 1):
        A = np.array(top) * (1 - v) + np.array(bot) * v; P, N = b_on(c, A[:, 0], A[:, 1]); R.append(P + N * .0022)
    surf(h, 'white', R, HC)
    b_stroke(h, c, line, top[::2], .0034, 4, .5); b_stroke(h, c, line, bot[::2], .0042, 4, .5)

def b_mustache(h, c, mat='hair', w=.062, r=.017, y=-.056, droop=.014, tris=150):
    k = Clay(HC + (-.12, -.12, .07), HC + (.12, .0, .21), .0036)
    P, _ = b_on(c, np.array([0, w * .5, w]), HC[1] + np.array([y, y - .003, y - droop]))
    for s in (-1, 1):
        k.chain([P[0] * (0, 1, 1) + (s * .008, .002, .002), P[1] * (s, 1, 1) + (0, 0, .004), P[2] * (s, 1, 1) + (0, 0, .002)], [r * .82, r, r * .25], .004, 4)
    k.push(lambda X, Y, Z: .0014 * np.sin(np.abs(X) * 420 + Y * 260))
    k.build(h, mat, tris)

def b_helmet(h, mat='vermil', k=1.0, y=.042, tilt=-7, seg=26):
    """Строительная каска: купол с рёбрами, козырёк, оголовье; спереди ровное место под эмблему."""
    with h.at(HC[0], HC[1] + y, HC[2] - .006, rx=tilt, k=k):
        A = np.arange(seg) * 2 * PI / seg
        prof = [(.163, -.012), (.172, -.004), (.197, -.012), (.2, -.006), (.196, 0), (.174, .009), (.168, .03), (.163, .062), (.147, .1), (.118, .132), (.076, .153), (.032, .162), (.0, .163)]
        R = []
        for r, v in prof:
            f = np.clip((r - .172) / .028, 0, 1)
            R.append([(r * .97 * math.sin(a), v - f * .012 * max(0, math.cos(a)) , r * 1.04 * math.cos(a) + f * .042 * max(0, math.cos(a)) ** 1.6) for a in A])
        h.loft(mat, R, True, False)
        for x, w, t in ((0, .03, .011), (-.055, .015, .007), (.055, .015, .007)):   # рёбра
            V = np.array([.03, .062, .1, .132, .1505]); Q = np.interp(V, [v for _, v in prof[5:]], [r for r, _ in prof[5:]])
            z = 1.04 * np.sqrt(np.maximum(Q ** 2 - (x / .97) ** 2, 1e-4)); top = np.interp(abs(x), [0, .032, .076], [.163, .162, .153])
            P = np.array([*[(x, v, q) for v, q in zip(V, z)], (x, top, 0), *[(x, v, -q) for v, q in zip(V[::-1], z[::-1])]])
            N = unit(P * (.8, 1.0, .9) - (0, .02, 0))
            h.loft(mat, [[q + n * -.004 + (-w / 2, 0, 0), q + n * t * .8 + (-w / 2 + .003, 0, 0), q + n * t + (0, 0, 0), q + n * t * .8 + (w / 2 - .003, 0, 0), q - n * .004 + (w / 2, 0, 0)] for q, n in zip(P, N)])
        h.tube('dark', [(.158 * math.sin(a), -.016, .166 * math.cos(a)) for a in np.linspace(0, 2 * PI, 20)[:-1]], .0085, 5, wrap=True)
        with h.at(0, .034, .182, rx=-6): h.prism('white', rrect(.052, .036, .008, 1), .012, axis='z', b=.002)

def b_goggles(h, c, frame='dark', lens='glass', y=.0, w=.108, hh=.031):
    """Защитные очки: единое гнутое стекло, оправа, дужки за уши."""
    X = np.linspace(-1, 1, 17)
    def pt(u, v, o=0):
        x = u * w; z = .172 + o - .055 * abs(u) ** 2.6 - .008 * abs(v)
        bot = -hh * (1 - .42 * math.exp(-(u / .26) ** 4))
        return HC + (x, y + (hh * .9 if v > 0 else bot) * abs(v), z)
    surf(h, lens, [[pt(u, v) for u in X] for v in (-1, 0, 1)], HC)
    loop = [pt(u, 1, .001) for u in X] + [pt(u, -1, .001) for u in X[::-1]]
    h.tube(frame, loop, .0052, 5, wrap=True)
    for s in (-1, 1): h.tube(frame, [pt(s, .5), HC + (s * .142, y + .012, .085), HC + (s * .158, y + .012, .0), HC + (s * .158, y - .006, -.03)], [.007, .006, .0055, .004], 5)

def b_round_specs(h, c, frame='dark', lens='glass', r=.036, y=-.002):
    for s in (-1, 1):
        o = HC + (s * .053, y, .166)
        with h.at(*o, ry=s * 14):
            h.tube(frame, [(r * math.cos(a), r * .95 * math.sin(a), 0) for a in np.arange(16) * PI / 8], .0042, 5, wrap=True)
            disc(h, lens, r * .97, seg=14, sy=.95)
        h.tube(frame, [o + (s * r * .97, .004, -.008), HC + (s * .15, y + .008, .07), HC + (s * .16, y + .008, .0)], .0038, 4)
    h.tube(frame, spline([HC + (-.018, y + .004, .172), HC + (0, y + .01, .176), HC + (.018, y + .004, .172)], 2), .004, 4)

def b_cap(h, mat='denim', visor='denim', y=.045, tilt=-6, puff=1.0, k=1.0, button=True, back=False):
    """Кепка или бейсболка."""
    with h.at(HC[0], HC[1] + y, HC[2] - .004, rx=tilt, k=k):
        prof = [(.158, -.012), (.163, -.01), (.165, .0), (.166 * (1 + .03 * (puff - 1)), .04), (.158 * (1 + .1 * (puff - 1)), .085), (.128, .125), (.075, .148), (.02, .155), (0, .155)]
        A = np.arange(24) * 2 * PI / 24
        h.loft(mat, [[(r * .97 * math.sin(a), v, r * 1.02 * math.cos(a)) for a in A] for r, v in prof], True, False)
        U, V = np.linspace(-1, 1, 11), np.linspace(0, 1, 4)
        def pt(u, v, o):
            a = u * 62 * D2R
            r = .16 + v * .085 * max(0, math.cos(u * PI / 2)) ** 1.1
            return (r * .97 * math.sin(a), .004 - .02 * v ** 1.5 - .014 * u * u * v + o, r * 1.02 * math.cos(a))
        top = [[pt(u, v, .005) for u in U] for v in V]; bot = [[pt(u, v, -.004) for u in U] for v in V[::-1]]
        surf(h, visor, top + bot, (0, 0, .2))
        if button: h.ball(mat, .011, 0, .156, 0, sy=.6, seg=8, n=4)

def b_beanie(h, mat='blue', y=.03, tilt=-10, fold='blue'):
    """Вязаная шапка с отворотом."""
    with h.at(HC[0], HC[1] + y, HC[2] - .006, rx=tilt):
        S = 36; A = np.arange(S) * 2 * PI / S
        prof = [(.152, 0), (.172, .002), (.177, .012), (.176, .05), (.17, .058), (.163, .056), (.166, .075), (.155, .115), (.122, .15), (.07, .172), (0, .178)]
        h.loft(mat, [[(r * .96 * (1 + .012 * (i % 2)) * math.sin(a), v, r * 1.0 * (1 + .012 * (i % 2)) * math.cos(a)) for i, a in enumerate(A)] for r, v in prof], True, False)
        h.ball('ivory', .032, 0, .19, 0, seg=9, n=6)

def b_kerchief(h, c0, mat='clothRed', spots='white', tris=700):
    """Косынка узлом надо лбом: облегает волосы, кончики торчат."""
    c = Clay(HC + (-.2, -.13, -.21), HC + (.2, .27, .23), .0055)
    q = lambda x, y, z: HC + np.array((x, y, z))
    c.ell(q(0, .02, -.012), (.168, .156, .166))
    c.ell(q(0, .02, -.012), (.153, .142, .152), .004, op='-')
    # край: лоб — над ушами — затылок
    a, b = np.array((0, .054, .16)), np.array((0, -.075, -.13))
    n = unit(np.array((0, (a - b)[2], -(a - b)[1])))
    c.put(lambda X, Y, Z: -((X - HC[0]) * 0 + (Y - HC[1] - a[1]) * n[1] + (Z - HC[2] - a[2]) * n[2]), HC - .24, HC + .28, .008, '-') if False else None
    d = c.zone(HC - 1, HC + 1)[1]
    pl = (d[1] - HC[1] - a[1]) * n[1] + (d[2] - HC[2] - a[2]) * n[2]
    c.d = np.broadcast_to(np.maximum(c.d, -pl.astype(np.float32)), c.d.shape).copy()
    c.push(lambda X, Y, Z: .0022 * np.sin(np.arctan2(X, Y - HC[1] + .05) * 13 + Z * 40) * np.clip((Z - HC[2]) / .1, 0, 1))
    c.ell(q(0, .098, .15), (.022, .019, .019), .008)
    for s in (-1, 1):   # узел «ушками»
        c.ell(q(s * .046, .128, .143), (.021, .046, .012), .008, rz=-s * 48, rx=-18)
        c.ell(q(s * .05, .131, .155), (.009, .026, .006), .005, rz=-s * 48, rx=-18, op='-')
        c.chain([q(s * .01, .088, .158), q(s * .03, .062, .163), q(s * .046, .04, .158)], [.008, .012, .009], .006, 3, flat=((0, .2, 1), 1.8))
    P = []
    R = random.Random(3)
    for i in range(34):
        t, u = i * 2.4, (i + .5) / 34
        y = 1 - 1.25 * u; r = math.sqrt(max(0, 1 - y * y)); P.append(HC + np.array((.17 * r * math.cos(t), .02 + .158 * y, -.012 + .168 * r * math.sin(t))))
    P = np.array(P)
    c.build(h, mat, tris)
    P = c.snap(P, 6); P = P[(P[:, 1] - HC[1] - a[1]) * n[1] + (P[:, 2] - HC[2] - a[2]) * n[2] > .017]; N = c.normals(P); K = np.sqrt(((P[:, None] - P[None]) ** 2).sum(2)) + np.eye(len(P))
    for i, (a, n) in enumerate(zip(P, N)):   # горох
        if K[i].min() < .03 or (a - HC)[2] > .13 and (a - HC)[1] > .05: continue
        h.lathe(spots, [(.0125, -.002), (.0125, .0012), (0, .0022)], seg=8, cap=False, M=Matrix.Translation(Vector(a)) @ Vector((0, 1, 0)).rotation_difference(Vector(n)).to_matrix().to_4x4())
