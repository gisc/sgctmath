# Independent checks for S2 Chapter 1 (s2t01–s2t03, s2M1–s2M3).
from common import *
from fractions import Fraction as Fr
import itertools, math, random
random.seed(1)

def tri(a, b, c): return a + b > c and a + c > b and b + c > a

# ---------- s2t01 ----------
# hook: shortest whole-metre pole for 4 and 7; storeroom choices
chk('s2t01/hook-try', [min(n for n in range(1, 30) if tri(4, 7, n))])
opts = [2.5, 3.5, 6, 10.5, 11.5]
chk('s2t01/hook', [i for i, v in enumerate(opts) if tri(4, 7, v)])
chk('s2t01/try1', [5 - 0 if False else 9 - 5, 9 + 5])
# 1a: sides 2, 7, odd whole third side (unique)
c = [n for n in range(1, 20) if tri(2, 7, n) and n % 2]; assert len(c) == 1
chk('s2t01/1a', [c[0], 9 + c[0]])
# 1b: AB = AC = 2x, BC = y; parts 3x and x + y are 18 and 9 in some order; keep real triangles
sols = set()
for p1, p2 in [(18, 9), (9, 18)]:
    x = Fr(p1, 3); y = p2 - x
    if y > 0 and tri(2 * x, 2 * x, y): sols.add(2 * x)
assert sols == {12}; chk('s2t01/1b', [12])
# 1c: quadrilateral 3, 9, 4, x: each side < sum of the others
xs = [Fr(k, 10) for k in range(1, 300) if all(2 * s < 16 + Fr(k, 10) for s in [3, 9, 4, Fr(k, 10)])]
chk('s2t01/1c', [f'{min(xs) - Fr(1,10)}<x<{max(xs) + Fr(1,10)}'])
# 1d: x = 2k-1, y = 3, isosceles perimeter 13
ks = set()
for k in [Fr(n, 2) for n in range(-40, 40)]:
    x, y = 2 * k - 1, 3
    if x <= 0: continue
    for s in [(x, x, y), (x, y, y)]:
        if sum(s) == 13 and tri(*s): ks.add(k)
assert ks == {3}; chk('s2t01/1d', [3])
# Type 2: simplify by testing random triangles
def rtri():
    while True:
        a, b, c = [random.uniform(1, 10) for _ in range(3)]
        if tri(a, b, c): return a, b, c
for _ in range(200):
    a, b, c = rtri()
    assert abs((abs(a + b - c) - abs(a - b - c)) - (2 * a - 2 * c)) < 1e-9
    assert abs((abs(a - b + c) - abs(b - c - a) - abs(c - a - b)) - (c - a - b)) < 1e-9
chk('s2t01/try2', [abs(4 + 5 - 6) - abs(4 - 5 - 6)])
vals = {abs(x - 3) + abs(x - 15) for x in [5.01, 7, 9.5, 12.99]}; assert vals == {12}
chk('s2t01/2a', ['12']); chk('s2t01/2b', ['c-a-b'])
per = [a + 4 + 6 for a in [5 + 3, 5 - 3] if tri(a, 4, 6)]; assert len(per) == 1
chk('s2t01/2c', per)
# Type 3
chk('s2t01/3a', [9 - 6, 9 + 6])
chk('s2t01/3c', 0)
# 3b (proof): check 2AC > BD + CD on random isosceles triangles
for _ in range(500):
    h, w, t = random.uniform(.3, 5), random.uniform(.3, 5), random.uniform(0, 1)
    A, B, C = (0, h), (-w, 0), (w, 0); D = (A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t)
    assert 2 * math.dist(A, C) > math.dist(B, D) + math.dist(C, D) - 1e-12
seen.add('s2t01/3b')
# practice
cands = [s for s in [(4, 4, 9), (9, 9, 4)] if tri(*s)]; assert len(cands) == 1
chk('s2t01/a', ['17', '22', '17 or 22', '13'].index(str(sum(cands[0]))))
chk('s2t01/b', [sum(1 for m in range(1, 100) if tri(m + 2, m + 8, 3 * m))])
for m in [2.01, 4, 6.5, 7.99]: assert abs(abs(m - 1) - abs(m - 2) + abs(m - 9) - (10 - m)) < 1e-9
chk('s2t01/c', ['10-m'])
a, b = 5, 9; assert a + b == 14 and a - b == -4
chk('s2t01/d', ['9<=c<14'])
bs = []
for bb in range(1, 40):
    if not tri(6, 10, bb): continue
    if any(2 * x + bb * y == 24 and 2 * x - 3 * y == 0 for x in range(1, 30) for y in range(1, 30)): bs.append(bb)
assert len(bs) == 1; chk('s2t01/e', bs)
chk('s2t01/f', [(12 + 2) // 2, (12 - 2) // 2])
sets = [(4, 6, 9), (3, 5, 8), (5, 7, 8), (6, 7, 10)]
def lop(s):
    c, b, a = sorted(s); return len(set(s)) == 3 and tri(a, b, c) and a - b > b - c
chk('s2t01/g', [i for i, s in enumerate(sets) if lop(s)])
chk('s2t01/h', 0)
chk('s2t01/w1', 0 if not tri(5, 8, 13) else 1)
chk('s2t01/w2', [sum(1 for s in itertools.combinations([3, 4, 6, 9], 3) if tri(*s))])
av = [v for v in [1, 2, 3, 4] if tri(v, v, 8 - 2 * v)]; assert len(av) == 1; chk('s2t01/i', [1, 2, 3, 4].index(av[0]))
dv = [v for v in [1, 3, 11, 12] if all(2 * s < 11 + v for s in [2, 6, 2, 1, v])]; assert len(dv) == 1; chk('s2t01/j', [1, 3, 11, 12].index(dv[0]))

done(['s2t01'])
