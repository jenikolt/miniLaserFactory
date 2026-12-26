# a_machine_small.py — светофор, пульт, штангенциркуль, шлифовальный станок.

@model('machine', .12, .7, .12)
def tower(p):
    p.box('dark', .11, .018, .11, 0, 0, 0, r=.006)
    p.bolts('zinc', [(a * .042, .018, b * .042) for a in (-1, 1) for b in (-1, 1)], .006, .004, axis='y')
    p.cyl('zinc', .015, .36, 0, .015, 0, seg=12)
    p.lathe('plasticBlack', [(.02, .35), (.044, .365), (.05, .38), (.05, .395)], seg=18)
    for i, (n, m) in enumerate((('green', 'glowGreen'), ('yellow', 'glowYellow'), ('red', 'glowRed'))):
        y = .397 + i * .092
        q = p.node(n, 0, y, 0)
        q.lathe(m, [(.046, y), (.05, y + .006), (.05, y + .076), (.046, y + .082)], seg=18)
        p.lathe('plasticBlack', [(.05, y + .081), (.053, y + .083), (.053, y + .09), (.05, y + .092)], seg=18)
    p.lathe('plasticBlack', [(.053, .672), (.05, .688), (.035, .698), (0, .7)], seg=18)
