# a_parts.py — общие узлы моделей А: решётки, петли, защёлки, кабель-канал звеньями, рейка и шестерни, манометры, штуцеры, опоры.

def grid(n, step): return [(i - (n - 1) / 2) * step for i in range(n)]

def louver(p, w, h, x, y, z, n=6, mat='dark', back='plasticBlack', ry=0, lip=.006):
    """Жалюзи лицом к +Z: тёмная ниша и наклонные ламели; (x, y) — центр."""
    with p.at(x, y, z, ry=ry):
        p.panel(back, w, h, 0, 0, .0015)
        for v in grid(n, h / n): p.prism(mat, [(.0, v - h / n * .3), (.013, v - h / n * .42), (.013, v - h / n * .3),
            (.002, v + h / n * .3)], w - .008, axis='x', b=0)
        for s in (-1, 1):
            p.box(mat, .012, h + .02, .012, s * (w / 2), -h / 2 - .01, lip, r=.003)
            p.box(mat, w + .024, .012, .012, 0, s * h / 2 - .006, lip, r=.003)

def hinge(p, x, y, z, h=.07, mat='zinc', ry=0):
    with p.at(x, y, z, ry=ry):
        p.cyl(mat, .009, h, 0, -h / 2, .006, seg=6, b=0)
        p.box(mat, .04, h * .8, .005, 0, -h * .4, .002, r=0)

def latch(p, x, y, z, mat='dark', ry=0):
    """Поворотный замок дверцы."""
    with p.at(x, y, z, ry=ry):
        p.cyl('zinc', .018, .006, seg=8, b=0, axis='z')
        p.box(mat, .014, .05, .012, 0, -.025, .01, r=.004)

def band(p, mat, w, h, d, x, y, z, r, k=.002):
    """Цветной пояс вокруг скруглённого корпуса: габарит и радиус — как у корпуса, y — низ, k — выступ."""
    p.prism(mat, [(a, b) for a, b in rrect(w + 2 * k, d + 2 * k, r + k, 2)], h, x, y + h / 2, z, axis='y', b=.0015)

def door(p, mat, w, h, x, y, z, ry=0, hinge_side=-1, t=.014, r=.012, lock=True):
    """Накладная дверца: щель-тень, полотно с фаской, две петли и замок; (x, y) — центр."""
    with p.at(x, y, z, ry=ry):
        p.box('plasticBlack', w + .014, h + .014, .003, 0, -h / 2 - .007, .001, r=0)
        p.box(mat, w, h, t, 0, -h / 2, t / 2 + .001, r=r * .6)
        for s in (-1, 1): hinge(p, hinge_side * (w / 2 + .004), s * h * .34, t * .6, min(.08, h * .2))
        if lock: latch(p, -hinge_side * (w / 2 - .035), 0, t)

def nameplate(p, w, h, x, y, z, mat='alu', ry=0, rx=0, bolt=True):
    """Ровная пластина под надпись (рисует код): лицо на z+0.004."""
    with p.at(x, y, z, ry=ry, rx=rx):
        p.box(mat, w, h, .004, 0, -h / 2, .002, r=.0015)
        if bolt: p.bolts('zinc', [(a * (w / 2 - .01), b * (h / 2 - .01), .004) for a in (-1, 1) for b in (-1, 1)], .004, .002)

def chain(p, P, w=.06, h=.034, pitch=.036, up=(0, 1, 0), mat='plasticBlack', side=None):
    """Гибкий кабель-канал: отдельные звенья вдоль пути; w — ширина поперёк (вдоль side), h — высота звена."""
    P = np.asarray(P, float)
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    n = max(2, int(round(L[-1] / pitch)))
    at = lambda s: np.array([np.interp(s, L, P[:, i]) for i in range(3)])
    side = np.array(side if side is not None else (0, 0, 1), float)
    for i in range(n):
        a, b = at(L[-1] * i / n), at(L[-1] * (i + 1) / n)
        t = unit(b - a)
        c = np.cross(side, t)
        M = Matrix(((t[0], c[0], side[0], (a[0] + b[0]) / 2), (t[1], c[1], side[1], (a[1] + b[1]) / 2),
            (t[2], c[2], side[2], (a[2] + b[2]) / 2), (0, 0, 0, 1)))
        p.stack.append(p.stack[-1] @ M)
        q = pitch * .94
        for s in (-1, 1): p.box(mat, q, h, .009, 0, -h / 2, s * (w / 2 - .0045), r=.004)
        p.box('dark', q * .55, h * .8, w - .014, 0, -h * .4, 0, r=0)
        p.stack.pop()

def rack_teeth(p, mat, L, x, y, z, pitch=.03, h=.012, w=.03, base=.014, M=None):
    """Зубчатая рейка вдоль X зубьями вверх; (x, y, z) — середина низа."""
    n = int(L / pitch)
    P = [(-L / 2, 0), (L / 2, 0), (L / 2, base)]
    for i in range(n):
        c = L / 2 - (i + .5) * L / n
        P += [(c + pitch * .4, base), (c + pitch * .16, base + h), (c - pitch * .16, base + h), (c - pitch * .4, base)]
    P += [(-L / 2, base)]
    return p.prism(mat, P, w, x, y, z, axis='z', b=0, M=M)

def gear_pts(r, n, h):
    """Контур шестерни: r — делительный радиус, h — высота зуба."""
    out = []
    for i in range(n):
        for a, q in ((-.28, r - h * .55), (-.14, r + h * .45), (.14, r + h * .45), (.28, r - h * .55)):
            t = 2 * PI * (i + a) / n
            out.append((q * math.cos(t), q * math.sin(t)))
    return out

def gauge(p, r, x, y, z, ry=0, rx=0, node=None, mat='chrome', angle=0):
    """Манометр лицом к +Z: корпус, белый циферблат (UV 0..1), деления; angle — наклон стрелки от вертикали.
    node — имя узла стрелки: при rotation.z = 0 она на нуле шкалы, полная шкала — −4.71 рад."""
    if node: angle = 135
    with p.at(x, y, z, ry=ry, rx=rx):
        p.lathe(mat, [(r * .85, -r * .45), (r, -r * .35), (r * 1.06, r * .1), (r * 1.0, r * .18), (r * .9, r * .18), (r * .88, r * .06)],
            seg=20, axis='z', cap=.5)
        disc(p, 'white', r * .9, 0, 0, r * .07, 20)
        for i in range(9):
            a = (225 - 270 * i / 8) * D2R
            p.box('labelYellow' if i == 7 else 'vermil' if i == 8 else 'dark', r * .05, r * .16, r * .02, r * .72 * math.cos(a),
                r * .72 * math.sin(a) - r * .08, r * .08, r=0, rz=a / D2R - 90)
    c = np.array(p.stack[-1] @ Vector((x, y, z)))
    q = p.node(node, *c) if node else p
    M = p.stack[-1] @ move(x, y, z) @ rot(rx=rx, ry=ry, rz=angle)
    q.stack.append(M)
    q.prism('vermil', [(-r * .05, -r * .18), (r * .05, -r * .18), (r * .02, r * .7), (-r * .02, r * .7)], r * .03, 0, 0, r * .12,
        axis='z', b=0)
    q.cyl('dark', r * .1, r * .1, 0, 0, r * .1, seg=8, b=0, axis='z')
    q.stack.pop()
    return q

def fitting(p, r, x, y, z, axis='z', mat='brass', L=.04):
    """Штуцер: шестигранник и ёлочка."""
    p.cyl(mat, r * 1.5, L * .4, x, y, z, seg=6, b=.002, axis=axis)
    d = {'x': (1, 0, 0), 'y': (0, 1, 0), 'z': (0, 0, 1)}[axis]
    p.cyl(mat, r * 1.1, L * .7, *(np.array((x, y, z)) + np.array(d) * L * .35), seg=10, b=.002, axis=axis)

def clamp(p, r, x, y, z, axis='x', w=.014):
    p.cyl('zinc', r * 1.14, w, *(np.array((x, y, z)) - np.array({'x': (1, 0, 0), 'y': (0, 1, 0), 'z': (0, 0, 1)}[axis]) * w / 2), seg=12,
        b=.002, axis=axis)

def feet(p, pts, r=.035, h=.05, mat='zinc'):
    """Регулируемые опоры станка."""
    for x, z in pts:
        p.cyl('rubber', r, h * .4, x, 0, z, seg=10, b=0)
        p.cyl(mat, r * .35, h * .7, x, h * .35, z, seg=8, b=0)

def screws(p, w, h, x, y, z, nx=2, ny=2, r=.007, mat='zinc', ry=0):
    """Болты по периметру прямоугольника."""
    with p.at(x, y, z, ry=ry):
        P = {(a, b) for a in np.linspace(-w / 2, w / 2, nx) for b in (-h / 2, h / 2)} | {(a, b) for a in (-w / 2,
            w / 2) for b in np.linspace(-h / 2, h / 2, ny)}
        p.bolts(mat, [(a, b, 0) for a, b in sorted(P)], r, .005)

def servo_motor(p, r, L, M=None, mat='dark', light=False):
    """Серводвигатель вдоль +Y от фланца y = 0: фланец, рёбра, крышка, разъём. light — без лишних материалов (подвижные узлы)."""
    A, Z = ('steel', 'steel') if light else ('alu', 'zinc')
    p.stack.append(p.stack[-1] @ (M or Matrix()))
    p.box(A, r * 2.3, r * .35, r * 2.3, 0, 0, 0, r=.006)
    p.bolts(Z, [(a * r * .92, r * .35, b * r * .92) for a in (-1, 1) for b in (-1, 1)], r * .13, .004, axis='y')
    p.box(mat, r * 1.95, L * .7, r * 1.95, 0, r * .35, 0, r=r * .3, seg=2)
    band(p, 'vermil', r * 1.95, L * .05, r * 1.95, 0, r * .35 + L * .7, 0, r * .3, r * .02)
    p.box(mat, r * 1.9, L * .2, r * 1.9, 0, r * .35 + L * .75, 0, r=r * .3, seg=2)
    p.cyl(Z, r * .3, r * .5, r * .95, r * .35 + L * .82, 0, seg=10, axis='x')
    p.stack.pop()

# ---------- музейные разрезы ----------
def cut(p, mat, prof, a0=180, a1=360, x=0, y=0, z=0, axis='y', seg=28, face='vermil', holes=()):
    """Деталь вращения с вырезом: замкнутый контур [(r, y)…] проходит углы a0…a1, срезы закрашены face.
    Угол от +X к −Z (180…360 при оси y — сохранена передняя половина, 0…180 — задняя). holes — круглые каналы в срезе (r, y,
    радиус, материал)."""
    P = list(prof)
    if sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P))) < 0: P = P[::-1]
    full = a1 - a0 >= 359.9
    n = max(3, int(round(seg * (a1 - a0) / 360)))
    A = [(a0 + (a1 - a0) * i / n) * D2R for i in range(n if full else n + 1)]
    Q = {'y': Matrix(), 'z': rot(rx=90), 'x': rot(rz=-90)}[axis]
    M, k = move(x, y, z) @ Q, len(P)
    V = [(r * math.cos(a), h, -r * math.sin(a)) for a in A for r, h in P]
    L = np.r_[0, np.cumsum([math.dist(P[i], P[(i + 1) % k]) for i in range(k)])]
    F, UV, R = [], [], max(r for r, _ in P)
    for i in range(n):
        j = (i + 1) % len(A)
        for b in range(k):
            c = (b + 1) % k
            F.append([i * k + b, i * k + c, j * k + c, j * k + b][::-1])
            u0, u1 = A[i] * R, (A[i] + (A[1] - A[0])) * R
            UV.append([(u0, L[b]), (u0, L[b + 1]), (u1, L[b + 1]), (u1, L[b])][::-1])
    p.add(V, F, mat, UV, M)
    if full: return p
    for a, s in ((A[0], 1), (A[-1], -1)):
        C = [(r * math.cos(a), h, -r * math.sin(a)) for r, h in P]
        p.add(C, [list(range(k))[::s]], face, None, M)
        t = np.array((math.sin(a), 0, math.cos(a))) * s  # нормаль среза
        for r, h, q, m in holes:
            c = np.array((r * math.cos(a), h, -r * math.sin(a))) + t * .002
            e = np.array((math.cos(a), 0, -math.sin(a)))
            W = [tuple(c + e * q * math.cos(b) + np.array((0, 1, 0)) * q * math.sin(b)) for b in np.arange(14) * PI / 7]
            p.add(W, [list(range(14))[::s]], m, None, M)
    return p

def lens(p, r, y, t0, b0, b1, mat='glassLens', x=0, z=0, seg=36, axis='y', n=6):
    """Линза: полутолщина на краю t0, прогибы нижней и верхней поверхности b0, b1 (выпуклые > 0)."""
    R = [r * i / n for i in range(n + 1)]
    P = [(q, y - t0 - b0 * (1 - (q / r) ** 2)) for q in R] + [(q, y + t0 + b1 * (1 - (q / r) ** 2)) for q in R[::-1]]
    return p.lathe(mat, P, x, 0, z, seg, axis)
