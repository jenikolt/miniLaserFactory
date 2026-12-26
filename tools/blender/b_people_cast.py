# b_people_cast.py — люди цеха: оператор, технолог, кладовщик, упаковщица, водитель. Общая схема узлов — b_people_body.py.

def b_vest(mat='vest', y0=.505, y1=.95):
    """Маска жилета: корпус между y0 и y1, спереди застёжка и V-вырез."""
    def m(V):
        X, Y, Z = V.T
        open_ = np.where(Z > 0, np.abs(X) - .006 - np.maximum(Y - .8, 0) * .55, .05)
        return np.minimum(np.minimum(Y - y0, y1 - Y), np.minimum(open_, .15 - np.abs(X) + 2 * np.maximum(.76 - Y, 0)))
    return m

@model('people')
def operator(p):
    v = b_vest()
    def vest_push(c):
        c.ell((0, .515, .002), (.158, .03, .118), .03)
        c.push(lambda X, Y, Z: .0085 * (np.clip(np.minimum(Y - .505, .955 - Y) / .004, 0, 1)) * np.where((Z > 0) & (np.abs(X) < .006 + np.maximum(Y - .8, 0) * .55), 0, 1))
    strip = lambda y: [v, lambda V, y=y: V[:, 1] - y, lambda V, y=y: y + .03 - V[:, 1]]
    vert = [v, lambda V: np.abs(V[:, 0]) - .076, lambda V: .106 - np.abs(V[:, 0]), lambda V: V[:, 1] - .7]
    b, c = b_torso(p, 'denim', [(v, 'vest'), (strip(.69), 'white'), (strip(.575), 'white'), (vert, 'white')], 1000, 1.02, .022, extra=vest_push, seed=2)
    b_collar(b, c, 'denim')
    b.tube('zinc', [(0, y, c_z(c, 0, y) + .0015) for y in np.linspace(.52, .9, 8)], .0035, 4)
    b_decal(b, c, 'vest', .078, .64, .062, .058, .006)
    b_decal(b, c, 'vest', -.078, .64, .062, .058, .006)
    b_decal(b, c, 'white', -.068, .775, .05, .034, .004)
    b.rod('yellow', (.07, .65, c_z(c, .07, .66) + .008), (.072, .705, c_z(c, .072, .7) + .007), .0048, seg=6)
    b.rod('dark', (.088, .65, c_z(c, .088, .66) + .007), (.089, .695, c_z(c, .089, .69) + .007), .0042, seg=5)
    b_legs(p, 'denim', 'dark', 'rubber', 1.0, stripe=('white', .15, .178), seed=3)
    b_arms(p, b, 'denim', 'leather', stripe=('white', .775, .8), seed=4)
    h, k = b_head(b, 'skin', 'hair', 'short', 860, 1.03, nose=1.22, brow=1.25, brow_y=-.006, brow_tilt=.002, hat=.05, smile=.012, mouth_w=.03)
    b_mustache(h, k, 'hair')
    b_helmet(h)
    b_goggles(h, k)

def c_z(c, x, y): return b_on(c, x, y)[0][2]

@model('people')
def engineer(p):
    """Технолог: женщина в свитере, каре, круглые очки, бейдж, карандаш за ухом, планшет в левой руке."""
    hemy = .515
    def ext(c):
        c.ell((0, .53, .0), (.146, .035, .112), .04)
        c.push(lambda X, Y, Z: .009 * np.clip((Y - hemy) / .004, 0, 1) + .0016 * np.sin(np.arctan2(X, Z) * 46) * (Y > hemy) * (Y < hemy + .04))
        c.push(lambda X, Y, Z: .0012 * np.sin(Y * 420) * (Y > hemy + .05))
    b, c = b_torso(p, 'clothRed', [(lambda V: hemy - V[:, 1], 'denim')], 1300, .93, bust=.012, hips=1.06, extra=ext, collar='clothRed', seed=6, fold=.0022)
    b_legs(p, 'denim', 'leather', 'white', .94, (450, 540), seed=7, lace='white', k=.95)
    b_arms(p, b, 'clothRed', None, 'skin', .9, cuff='clothRed', seed=8)
    for s in (-1, 1):   # лента бейджа лежит на свитере
        Q = c.snap(spline([(s * .062, .945, .05), (s * .058, .91, .1), (s * .036, .84, .14), (s * .008, .768, .15)], 5), 6); b.tube('blue', Q + c.normals(Q) * .002, [.0045, .0045], 4)
    with b.at(0, .735, c_z(c, 0, .74) + .008, rx=-3): b.box('white', .052, .068, .005, 0, -.034, 0, r=.002); b.box('blue', .044, .014, .002, 0, .012, .0032, r=0); b.box('skin', .018, .022, .002, -.01, -.016, .0032, r=0)
    h, k = b_head(b, 'skin', 'hair', 'bob', 1900, .92, nose=.82, brow=.7, brow_y=-.007, female=True, mouth='clothRed', mouth_w=.028, smile=.012, eye=1.12, cheeks=.7)
    b_round_specs(h, k)
    h.rod('yellow', HC + (-.192, .045, -.07), HC + (-.186, .03, .07), .0058, seg=6); h.rod('wood', HC + (-.186, .03, .07), HC + (-.1852, .028, .088), .0058, .001, 6)
    f, q = b_arm_of(b, 'L')
    with f.at(q[0] + .012, q[1] - .002, q[2] + .01, rz=6): f.box('dark', .012, .19, .145, 0, -.05, 0, r=.005); f.box('glowScreen', .002, .165, .12, .0065, -.0375, 0, r=0)

def b_arm_of(b, n):
    f = next(k for k in next(k for k in b.kids if k.name == 'arm' + n).kids if k.name == 'fore' + n)
    return f, np.array(JNT['wr']) * (1 if n == 'L' else -1, 1, 1) + np.array((-.006 if n == 'L' else .006, -.078, .004))

@model('people')
def storeman(p):
    """Кладовщик: пожилой, зелёная спецовка, вязаная шапка, седая борода, рулетка на поясе, папка-планшет."""
    b, c = b_torso(p, 'green', [(b_band(.53, .562), 'leather'), ], 1300, 1.06, .055, 0, 1.02, seed=11, fold=.0036)
    b_collar(b, c, 'green')
    for y in np.linspace(.6, .88, 5): P, N = b_on(c, 0, y); b.lathe('dark', [(.0085, 0), (.007, .003), (0, .003)], seg=8, cap=False, M=Matrix.Translation(Vector(P)) @ rot(rx=90))
    b.tube('green', [(.018, y, c_z(c, .018, y) + .001) for y in np.linspace(.57, .905, 8)], .004, 4)
    for s in (-1, 1): b_decal(b, c, 'green', s * .07, .8, .068, .062, .0065); b_decal(b, c, 'green', s * .07, .823, .072, .02, .01, ny=1)
    b_decal(b, c, 'labelYellow', -.07, .795, .04, .018, .0085, ny=1)
    b_decal(b, c, 'brass', 0, .546, .04, .03, .007, ny=1, nx=2)
    with b.at(-.145, .53, .03, ry=-80): b.box('yellow', .05, .05, .028, 0, -.02, 0, r=.01); b.cyl('dark', .014, .003, 0, .005, .014, seg=10, b=0, axis='z')
    b_legs(p, 'green', 'leather', 'rubber', 1.05, (450, 540), seed=12, pad='dark', lace='dark')
    b_arms(p, b, 'green', 'cloth', 'skin', 1.05, seed=13)
    h, k = b_head(b, 'skin', 'hairGrey', 'short', 1400, 1.04, .008, nose=1.35, brow=1.7, brow_y=-.004, brow_tilt=-.004, beard=.016, hat=.04, smile=.008, eye=.92, mouth_w=.024, mouth='leather')
    b_mustache(h, k, 'hairGrey', .055, .018, -.056, .02, 130)
    b_beanie(h, 'blue')
    f, q = b_arm_of(b, 'R')
    with f.at(q[0] - .01, q[1] - .0, q[2] + .012, rz=-5):
        f.box('wood', .008, .22, .16, 0, -.06, 0, r=.003); f.box('paper', .003, .19, .14, -.0055, -.05, 0, r=0)
        with f.at(-.0075, .045, 0, ry=-90): b_lines(f, .12, .17, 0, 6)
        f.box('zinc', .012, .02, .06, -.005, .145, 0, r=.003)

@model('people')
def packer(p):
    """Упаковщица: крупная, косынка в горох, фартук, рукава закатаны, рулончик ленты на запястье."""
    ap = lambda V: np.minimum(np.minimum(.885 - V[:, 1], V[:, 1] - .39), np.minimum(V[:, 2] - .0 - .02, np.where(V[:, 1] > .72, .082 - np.abs(V[:, 0]) + .25 * np.maximum(.76 - V[:, 1], 0), .2)))
    def ext(c):
        def f(X, Y, Z):
            X, Y, Z = np.broadcast_arrays(X, Y, Z); V = np.stack([X.ravel(), Y.ravel(), Z.ravel()], 1)
            return .007 * np.clip(ap(V) / .004, 0, 1).reshape(X.shape)
        c.push(f)
    b, c = b_torso(p, 'cloth', [(ap, 'yellow'), (b_band(.615, .64), 'yellow'), (lambda V: .5 - V[:, 1], 'denim'), (ap, 'yellow')], 1400, 1.08, .035, .03, 1.06, extra=ext, collar='cloth', seed=21, fold=.003)
    for s in (-1, 1):   # лямки фартука через плечи, накрест на спине
        Q = c.snap(spline([(s * .07, .83, .16), (s * .074, .88, .12), (s * .078, .95, .05), (s * .078, .97, -.02), (s * .06, .93, -.12), (s * .0, .8, -.17), (-s * .06, .64, -.17)], 3), 6)
        b.tube('yellow', Q + c.normals(Q) * .003, .009, 5, flat=.5)
    b_decal(b, c, 'yellow', 0, .565, .16, .07, .008, nx=6); b_decal(b, c, 'white', .045, .592, .05, .03, .012, ny=1)
    with b.at(0, .628, c_z(c, 0, .628, ) - .27):   # бант фартука сзади
        for s in (-1, 1): b.ball('yellow', .034, s * .034, .0, 0, 1, .55, .4, seg=8, n=5, rz=s * 14); b.tube('yellow', [(s * .008, -.01, 0), (s * .02, -.05, -.008), (s * .028, -.1, -.004)], [.009, .012], 4, .4)
    b_legs(p, 'denim', 'leather', 'white', 1.02, (450, 540), seed=22, lace='white', k=.94)
    b_arms(p, b, 'cloth', None, 'skin', 1.02, short=.755, seed=23)
    f, q = b_arm_of(b, 'R')
    W = np.array(JNT['wr']) * (-1, 1, 1)
    f.lathe('labelYellow', [(.038, -.014), (.054, -.014), (.054, .014), (.038, .014)], W[0], W[1] + .016, W[2], 14, 'y')
    h, k = b_head(b, 'skin', 'hair', 'crop', 1500, 1.05, nose=.95, brow=.85, brow_y=-.01, female=True, mouth='clothRed', mouth_w=.036, smile=.017, eye=1.08, cheeks=1.6, hat=.03)
    b_kerchief(h, k)
    for s in (-1, 1): h.ball('brass', .009, *(HC + (s * .158, -.05, -.008)), seg=7, n=5)

@model('people')
def driver(p):
    """Водитель: рослый, тёмная кожа, кепка, кожаная куртка, джинсы, ключи на поясе."""
    hem = .52
    jk = lambda V: np.minimum(V[:, 1] - hem, np.where(V[:, 2] > 0, np.abs(V[:, 0]) - .012 - .1 * np.maximum(V[:, 1] - .6, 0), .1))
    def ext(c):
        c.ell((0, .535, .0), (.158, .03, .12), .04)
        c.push(lambda X, Y, Z: .012 * np.clip((Y - hem) / .004, 0, 1) * np.where((Z > 0) & (np.abs(X) < .012 + .1 * np.maximum(Y - .6, 0)), 0, 1))
        c.push(lambda X, Y, Z: .003 * np.sin((Y - hem) * 330) * (Y < hem + .04) * (Y > hem))
    b, c = b_torso(p, 'white', [(jk, 'leather'), (lambda V: hem - V[:, 1], 'denim'), (b_band(.488, .512), 'dark')], 1500, 1.04, .02, extra=ext, neck='skinDark', seed=31, fold=.0034)
    b_collar(b, c, 'leather', 34, tip=.04, out=.036)
    b_collar(b, c, 'white', 0, .062, .94, .012, 0, .012)
    for s in (-1, 1): b_decal(b, c, 'leather', s * .085, .63, .07, .016, .006, rz=s * 24, ny=1); b_decal(b, c, 'leather', s * .082, .83, .062, .05, .006)
    b_decal(b, c, 'brass', 0, .5, .034, .026, .006, ny=1, nx=2)
    b.tube('zinc', [(.12, .5, .075), (.13, .47, .085), (.128, .44, .08)], .004, 4); b.box('brass', .018, .035, .004, .128, .41, .082, r=0, rz=12); b.box('zinc', .016, .035, .004, .138, .412, .078, r=0, rz=-14)
    b_legs(p, 'denim', 'wood', 'rubber', 1.02, (450, 540), seed=32, lace='ivory')
    b_arms(p, b, 'leather', None, 'skinDark', 1.06, seed=33)
    h, k = b_head(b, 'skinDark', 'hair', 'crop', 1100, 1.06, .006, nose=1.2, brow=1.35, brow_y=.004, hat=.045, smile=.018, mouth=None, ears=1.1)
    b_grin(h, k)
    b_cap(h, 'blue', 'blue')
