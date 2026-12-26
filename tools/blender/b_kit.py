# b_kit.py — мелкие узлы наборов shop и people: колёса, таблички, лотки, листы, поддоны. Исполняется раньше остальных b_*.py.

def b_wheel(p, x, y, z, r, w, mat='rubber', hub='zinc', seg=14, axis='x', side=0):
    """Колесо с осью x (или z), центр (x, y, z); side — с какой стороны колпак (0 — с обеих)."""
    with p.at(x, y, z, ry=0 if axis == 'x' else 90):
        b = min(w * .22, r * .16)
        p.lathe(mat, [(r * .62, -w / 2), (r - b, -w / 2), (r, -w / 2 + b), (r, w / 2 - b), (r - b, w / 2), (r * .62, w / 2)], seg=seg,
            axis='x', cap=False)
        for s in (-1, 1):
            if side and s != side: continue
            p.lathe(hub, [(r * .64, w * .5), (r * .56, w * .38), (r * .26, w * .4), (r * .2, w * .56), (0, w * .56)], seg=max(8, seg - 4),
                M=rot(rz=-90 * s), cap=False)
    return p

def b_castor(p, x, z, r=.05, y=0, h=None, ry=0, mat='rubber', fork='zinc', brake=False):
    """Поворотное колёсико; h — высота до площадки."""
    h = h or r * 2.5
    with p.at(x, y, z, ry=ry):
        p.lathe(mat, [(r * .9, -r * .28), (r, -r * .16), (r, r * .16), (r * .9, r * .28)], 0, r, -r * .3, 10, 'x')
        for s in (-1, 1): p.prism(fork, [(-r * .55, r * .8), (0, r * .75), (r * .75, h - r * .16), (-r * .35, h - r * .16)], r * .1, s * r * .38, 0, 0, 'x', 0)
        p.box(fork, r * 1.3, r * .18, r * 1.3, 0, h - r * .18, 0, r=0)
        if brake: p.box('vermil', r * .5, r * .16, r * .7, 0, r * 1.5, -r * 1.25, r=.003, rx=-18)
    return p

def b_lines(p, w, h, z, n=2, mat='dark', seed=1, head=None):
    """«Печать» на бумажке: строчки-полоски в поле w×h лицом к +Z; настоящая надпись игры ложится поверх."""
    R = random.Random(seed); k = h / (n + .4)
    for i in range(n):
        q = w * (.86 if i == 0 else R.uniform(.45, .84)); b = k * (.42 if i == 0 else .3)
        p.panel(head if head and i == 0 else mat, q, b, -w * .43 + q / 2, h / 2 - k * (i + .7), z)
def b_plate(p, mat, w, h, x, y, z, rx=0, ry=0, rz=0, t=.006, bolts=0, r=.012, lines=0, head=None):
    """Пластина-табличка лицом к +Z, центр (x, y, z) на задней плоскости: ровное место под надпись."""
    with p.at(x, y, z, rx, ry, rz):
        p.prism(mat, rrect(w, h, r, 1), t, 0, 0, t / 2, axis='z', b=0)
        if lines: b_lines(p, w * .84, h * .8, t + .0006, lines, seed=int(abs(x * 97 + y * 31) * 10), head=head)
        if bolts:
            for a in (-1, 1):
                for b in ((-1, 1) if h > .09 else (0,)): p.cyl('zinc', .005, .004, a * (w / 2 - .012), b * (h / 2 - .012), t, seg=6, b=0, axis='z')
    return p

def b_tray(p, mat, w, h, d, x=0, y=0, z=0, t=.012, r=.03, flare=0.0, seg=2, inner=None):
    """Лоток с открытым верхом: наружу и внутрь одной сеткой; flare — расширение кверху."""
    S = [(0, w - flare, d - flare, r), (h, w, d, r), (h, w - 2 * t, d - 2 * t, max(r - t, .004)),
        (t, w - flare - 2 * t, d - flare - 2 * t, max(r - t, .004))]
    if inner:
        with p.at(x, y, z):
            rrings(p, mat, S[:3], seg, caps=(True, False))
            rrings(p, inner, S[2:], seg, caps=(False, False)) if False else None
            surf(p, inner, [[(a, q[0], -b) for a, b in [*rrect(q[1], q[2], q[3], seg), rrect(q[1], q[2], q[3], seg)[0]]] for q in S[2:]],
                (0, h / 2, 0), False)
            a = S[3]
            p.add([(u, a[0], -v) for u, v in rrect(a[1], a[2], a[3], seg)], [list(range(4 * seg + 4))], inner)
        return p
    with p.at(x, y, z): rrings(p, mat, S, seg)
    return p

def b_sheets(p, mat, w, d, y, n, t=.006, seed=1, x=0, z=0, off=.012, gap=.0):
    """Стопка листов с лёгким разнобоем краёв."""
    R = random.Random(seed)
    for i in range(n):
        p.box(mat, w, t - gap, d, x + R.uniform(-off, off), y + i * t, z + R.uniform(-off, off), r=0, ry=R.uniform(-.25, .25))
    return p

def b_pallet(p, x=0, y=0, z=0, w=1.2, d=.8, h=.14, mat='wood', seed=3, lite=True):
    """Поддон: доски вдоль X, бруски вдоль X сквозные под вилы с торца Z."""
    R = random.Random(seed)
    with p.at(x, y, z):
        k = 5 if d < .9 else 7
        bw = d / (k + (k - 1) * .32)
        for i in range(k):
            a = -d / 2 + bw / 2 + i * (d - bw) / (k - 1)
            p.box(mat, w + R.uniform(-.008, .008), .022, bw, 0, h - .022, a, r=0, ry=R.uniform(-.35, .35))
        for a in (-1, 0, 1):
            p.box(mat, .11, .022, d, a * (w / 2 - .06), h - .044, 0, r=0)
            for b in (-1, 0, 1): p.box('woodDark', .12, h - .066, .1, a * (w / 2 - .062), .022, b * (d / 2 - .055), r=0)
        for b in (-1, 0, 1): p.box(mat, w, .022, .09, 0, 0, b * (d / 2 - .05), r=0)
    return p

def b_carton(p, w, h, d, x=0, y=0, z=0, ry=0, tape='paper', label=True, mat='cardboard'):
    """Заклеенная коробка: клапаны, лента, ярлык."""
    with p.at(x, y, z, ry=ry):
        p.box(mat, w, h, d, r=.007)
        p.box(tape, w * .999, .002, min(.05, d * .16), 0, h - .0005, 0, r=0)
        for s in (-1, 1): p.box(tape, .002, min(.09, h * .4), min(.05, d * .16), s * w / 2, h - min(.09, h * .4), 0, r=0)
        if label:
            a, b = min(.13, w * .4), min(.09, h * .4); p.panel('paper', a, b, w * .18, h * .45, d / 2 + .0015)
            with p.at(w * .18, h * .45, d / 2 + .0022): b_lines(p, a * .88, b * .85, 0, 3, seed=int(w * 999), head='vermil')
    return p

def b_legs4(p, mat, w, d, h, t=.05, y=0, foot='rubber'):
    """Четыре квадратные ноги с опорами."""
    for a in (-1, 1):
        for b in (-1, 1):
            p.box(mat, t, h, t, a * w / 2, y, b * d / 2, r=.006)
            if foot: p.cyl(foot, t * .55, .02, a * w / 2, y - .02 if y > 0 else 0, b * d / 2, seg=8, b=0)
    return p

def b_gear(r, n=12, h=.2):
    """Контур шестерни с трапециевидными зубьями: наружный радиус r, глубина зуба h·r."""
    out = []
    for i in range(n):
        for q, k in ((-.3, 1 - h), (-.17, 1), (.17, 1), (.3, 1 - h)):
            a = (i + q) * 2 * PI / n; out.append((r * k * math.cos(a), r * k * math.sin(a)))
    return out

def b_mirror(f):
    """Вызвать f(s) для обеих сторон."""
    for s in (-1, 1): f(s)

import os
# ---------- развёртка: по UV идут только дерево, экран и листы (docs/ASSETS.md), остальному она не нужна ----------
B_WOOD = ('wood', 'woodDark', 'plywood')      # волокно вдоль U
B_KEEP = (*B_WOOD, 'screen')
B_LIB = random.Random(7)
B_NOW = [False]                               # сейчас строится модель Б
_b_build, _b_bake, _b_add = build, bake_part, Part.add
def build(name):
    B_NOW[0] = name in PACK.get('shop', []) or name in PACK.get('people', [])
    B_LIB.seed(name)
    try:
        o = _b_build(name)
        if os.environ.get('B_NODES'): print('   ', ' '.join(f'{q.name}:{len(q.tri[3])}' for q in walk(BUILT[name]) if q.tri))
        for q in filter(None, os.environ.get('B_POSE', '').split(',')):   # поза для проверки щелей: armL:x-60,shinR:x40
            n, a = q.split(':')
            for k in o.children_recursive:
                if k.name.split('.')[-1] == n: k.rotation_euler['xzy'.index(a[0])] = float(a[1:]) * D2R * (-1 if a[0] == 'z' else 1)
        return o
    finally: B_NOW[0] = False
def b_grain(V, F):
    """Развёртка доски: U — вдоль самой длинной стороны тела, сдвиг у каждой доски свой."""
    g = int(np.argmax(np.ptp(V, axis=0))); du, dv = B_LIB.random() * 3, B_LIB.random() * 3; out = []
    for f in F:
        P = V[list(f)]; n = np.zeros(3)
        for i in range(1, len(P) - 1): n += np.cross(P[i] - P[0], P[i + 1] - P[0])
        i = int((np.abs(n) * np.where(np.arange(3) == g, .5, 1)).argmax())
        a, b = ([(1, 2), (2, 0), (0, 1)][i]) if i == g else (g, 3 - i - g)
        out.append([(q[a] + du, q[b] + dv) for q in P])
    return out
def _b_add2(s, V, F, mat, UV=None, M=None, N=None):
    if B_NOW[0] and isinstance(mat, str) and mat in B_WOOD: UV = b_grain(np.asarray(V, float), F)
    return _b_add(s, V, F, mat, UV, M, N)
Part.add = _b_add2
def bake_part(p):
    n = _b_bake(p)
    if B_NOW[0] and p.tri and not getattr(p, 'keep', 0): p.tri[2][np.repeat(~np.isin(p.tri[3], B_KEEP), 3)] = 0
    return n
