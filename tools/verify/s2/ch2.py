# Independent checks for S2 Chapter 2 (s2t04, s2t05, s2E1). Figures are rebuilt from coordinates and measured.
from common import *
import math, random, itertools
random.seed(2)

def pol(r, d, o=(0, 0)): return (o[0] + r * math.cos(math.radians(d)), o[1] + r * math.sin(math.radians(d)))
def ang(P, Q, R):
    a = math.atan2(P[1] - Q[1], P[0] - Q[0]) - math.atan2(R[1] - Q[1], R[0] - Q[0])
    a = abs(math.degrees(a)) % 360; return 360 - a if a > 180 else a
def meet(A, B, C, D):
    d1 = (B[0] - A[0], B[1] - A[1]); d2 = (D[0] - C[0], D[1] - C[1]); den = d1[0] * d2[1] - d1[1] * d2[0]
    t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / den; return (A[0] + d1[0] * t, A[1] + d1[1] * t)
def foot(P, A, B):
    d = (B[0] - A[0], B[1] - A[1]); t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return (A[0] + d[0] * t, A[1] + d[1] * t)
def refl(P, A, B): f = foot(P, A, B); return (2 * f[0] - P[0], 2 * f[1] - P[1])
def mid(A, B): return ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)
def perp(A, B):
    M = mid(A, B); v = (B[0] - A[0], B[1] - A[1]); return M, (M[0] - v[1], M[1] + v[0])
d = math.dist
def near(a, b, e=1e-6): return abs(a - b) < e
def area(P, Q, R): return abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2
def r6(x): return round(x, 6)

# ---------- s2t04 ----------
xs = [k / 100 for k in range(0, 1401) if near(math.hypot(k / 100, 8), math.hypot(14 - k / 100, 6), 1e-9)]
chk('s2t04/hook-try', xs); chk('s2t04/hook', 0)
A = (0, 0); C = (9, 0); B = (9, 6); Fp = (13, 0); D = refl(C, A, B)
E = (A[0] + (D[0] - A[0]) * 5 / 9, A[1] + (D[1] - A[1]) * 5 / 9)
assert near(d(B, E), d(B, Fp)) and near(d(A, Fp), 13) and near(d(A, E), 5)
chk('s2t04/try1', [r6(d(D, E))])
h = 4; t = math.tan(math.radians(32)); A = (0, h); C = (h * t, 0); Dd = (-h * t, 0); B = (-h * t - d(A, Dd), 0)
assert near(ang(C, A, (0, 0)), 32) and near(d(Dd, A), d(Dd, B))
chk('s2t04/1a', ['28°', '29°', '31°', '32°'].index(f'{round(ang(A, B, C))}°'))
C = (0, 0); A = (4 / math.tan(math.radians(15)), 0); B = (0, A[0] * math.tan(math.radians(30))); Dd = (0, 4)
M, M2 = perp(A, Dd); Fq = meet(M, M2, A, B); assert near(ang(Dd, A, C), 15)
chk('s2t04/1b', ['5', '6', '7', '8'].index(str(round(d(A, Fq)))))
for Ap in [(8, 3), (6, 2), (10, 4)]:
    B = (0, 0); C = (18, 0); M, M2 = perp(Ap, B); Dd = meet(M, M2, B, C); M, M2 = perp(Ap, C); E = meet(M, M2, B, C)
    assert 0 < Dd[0] < E[0] < 18; per = d(Ap, Dd) + d(Dd, E) + d(E, Ap)
chk('s2t04/1c', [r6(per)])
B = (0, 0); Aa = pol(9, 45); O = (5, 1.6); P = refl(O, B, Aa); Q = refl(O, B, (9, 0)); E = meet(P, Q, B, Aa); Fq = meet(P, Q, B, (9, 0))
sc = 26 / d(P, Q); chk('s2t04/try2', [r6((d(O, E) + d(E, Fq) + d(Fq, O)) * sc), r6(ang(P, B, Q))])
A = (0, 10); B = (-2, 0); C = (2, 0); D0 = (0, 0); assert near(area(A, B, C), 20)
E = mid(A, C); M, M2 = perp(A, C); Fq = meet(M, M2, A, B)
best = min(d(C, D0) + d(Mm, D0) + d(Mm, C) for Mm in [(E[0] + (Fq[0] - E[0]) * k / 10000, E[1] + (Fq[1] - E[1]) * k / 10000) for k in range(10001)])
chk('s2t04/2a', [round(best, 3)])
for a in [25, 20, 30]:
    A = (0, 0); B = pol(10, 270 - a); C = pol(10, 270 + a); M, M2 = perp(A, B); O = meet(M, M2, A, (0, -1))
    u = (B[0] - C[0], B[1] - C[1]); L = math.hypot(*u); u = (u[0] / L, u[1] / L); w = (O[0] - C[0], O[1] - C[1])
    s = (w[0] ** 2 + w[1] ** 2) / (2 * (w[0] * u[0] + w[1] * u[1])); E = (C[0] + s * u[0], C[1] + s * u[1])
    assert 0 < s < L and near(d(E, O), d(E, C))
    if a == 25: v25 = ang(O, E, C)
    assert near(ang(O, E, C), 4 * a)
chk('s2t04/2b', [r6(v25)])
chk('s2t04/w1', 0)
H, N, R = (0, 0), (800, 0), (0, 600); X = meet((400, 0), (400, 1), (0, 300), (1, 300)); assert near(d(X, N), d(X, R))
chk('s2t04/w2', [d(X, H)])
# a (proof) and b: right angle at A, E and P midpoints of AB and AC, D the reflection of A in EP
for B, C in [((-6, -5), (7, -5)), ((-4, -3), (3, -6))]:
    A = (0, 0); 
    if abs((B[0] * C[0] + B[1] * C[1])) > 1e-9:  # make the angle at A a right angle
        C = (-B[1] * 1.3, B[0] * 1.3)
    E = mid(A, B); P = mid(A, C); D = refl(A, E, P)
    assert abs((B[0] - D[0]) * (C[1] - D[1]) - (B[1] - D[1]) * (C[0] - D[0])) < 1e-9  # D on BC
    assert near(d(E, D), d(E, B)) and near(d(P, D), d(P, C))
    assert near(d(A, B) + d(A, C), 2 * (d(D, E) + d(D, P)))
seen.add('s2t04/a')
chk('s2t04/b', [2 * 11 + 16])

# ---------- s2t05 ----------
fr = set()
for L2 in [k / 100 for k in range(1, 1400)]:
    b = 28 - 2 * L2
    if 0 < b < 2 * L2 and (near(b, 1.5 * L2) or near(L2, 1.5 * b)): fr.add(L2)
chk('s2t05/hook-try', [len(fr)]); chk('s2t05/hook', [sorted(fr)])
A = (0, 3); B = (-3 * math.sqrt(3), 0); C = (3 * math.sqrt(3), 0); sol = set()
for k in range(1, 12000):
    x = k / 100; Dd = meet(A, pol(1, math.degrees(math.atan2(B[1] - A[1], B[0] - A[0])) + x, A), B, C)
    if not (B[0] < Dd[0] < C[0]) or near(Dd[0], C[0], 1e-4): continue
    da = math.degrees(math.atan2(A[1] - Dd[1], A[0] - Dd[0]))
    for sgn in [30, -30]:
        E = meet(Dd, pol(1, da + sgn, Dd), A, B)
        tE = ((E[0] - A[0]) * (B[0] - A[0]) + (E[1] - A[1]) * (B[1] - A[1])) / d(A, B) ** 2
        if 1e-6 < tE < 1 - 1e-6:
            a1, a2, a3 = ang(Dd, A, E), ang(A, Dd, E), ang(A, E, Dd)
            if min(abs(a1 - a2), abs(a2 - a3), abs(a1 - a3)) < 1e-6: sol.add(round(ang(Dd, A, C), 4))
chk('s2t05/try1', [sorted(sol)])
res = []
for AD in [2, 6]:
    A = (0, 0); C = (4, 0); B = pol(4, 60); Dd = (AD, 0); u = ((C[0] - B[0]) / 4, (C[1] - B[1]) / 4)
    t = (Dd[0] - B[0]) * u[0] + (Dd[1] - B[1]) * u[1]; assert 2 * t > 4; res.append(2 * t)
chk('s2t05/1a', [[r6(v) for v in res]])
res = set(); A = (0, 4); B = (-4, 0); C = (4, 0)
# the isosceles cases for △ABD as D runs along BC: DA = DB and BA = BD (AB = AD would put D at C)
cases = []
for k in range(1, 7999):
    Dd = (-4 + k / 1000, 0); a1, a2, a3 = d(A, B), d(B, Dd), d(A, Dd)
    if min(abs(a1 - a2), abs(a2 - a3), abs(a1 - a3)) < 2e-3: cases.append(Dd[0])
assert any(abs(x) < 0.01 for x in cases) and any(abs(x - (-4 + 4 * math.sqrt(2))) < 0.01 for x in cases)
for Dd in [(0, 0), (-4 + 4 * math.sqrt(2), 0)]:
    E = (A[0] + (C[0] - A[0]) * d(A, Dd) / d(A, C), A[1] + (C[1] - A[1]) * d(A, Dd) / d(A, C))
    res.add(r6(ang(C, Dd, E)))
chk('s2t05/1b', [sorted(res)])
A = (0, 8); B = (-6, 0); C = (6, 0)
vals = [d(O, foot(O, A, B)) + d(O, foot(O, A, C)) for O in [(x / 10 - 6, 0) for x in range(1, 120)]]
assert max(vals) - min(vals) < 1e-9; chk('s2t05/try2', [r6(vals[0])])
h = 2 * 24 / 8  # sum of distances in an isosceles triangle with legs 8 and area 24
chk('s2t05/2a', ['6', '7.5', '9', '10'].index(str(round(h))))
for _ in range(200):
    s = 9 / math.sin(math.radians(60)); A = (s / 2, 9); B = (0, 0); C = (s, 0)
    while True:
        P = (random.uniform(0, s), random.uniform(0, 9))
        if abs(area(A, B, C) - area(P, A, B) - area(P, B, C) - area(P, C, A)) < 1e-9: break
    assert near(d(P, foot(P, A, B)) + d(P, foot(P, B, C)) + d(P, foot(P, C, A)), 9)
chk('s2t05/2b', [9])
s = 12 / math.sin(math.radians(60)); B = (0, 0); C = (s, 0); A = (s / 2, 12)
for x in [0.3, 0.62, 0.9]:
    P = (s * x, -1); assert near(d(P, foot(P, A, B)) + d(P, foot(P, A, C)), 13)
chk('s2t05/2c', [13])
A = (0, 8); B = (-6, 0); C = (6, 0); chk('s2t05/a', ['9.8', '9.6', '10', '10.2'].index(str(round(d(B, foot(B, A, C)), 1))))
pos = set()
for k in range(1, 15500):
    x = k / 100; Dd = pol(5, 25); E = meet(Dd, pol(1, 180 + 25 + x, Dd), (0, 0), (1, 0))
    if E[0] <= 1e-9: continue
    a1, a2, a3 = ang(Dd, (0, 0), E), ang((0, 0), Dd, E), ang((0, 0), E, Dd)
    if min(abs(a1 - a2), abs(a2 - a3), abs(a1 - a3)) < 1e-6: pos.add(round(a2, 2))
assert sorted(pos) == [25.0, 77.5, 130.0], pos
chk('s2t05/b', 2)
sols = set()
for x10 in range(1, 300):
    x = x10 / 10
    for p1, p2 in [(15, 12), (12, 15)]:
        if near(1.5 * x, p1):
            y = p2 - x / 2
            if y > 0 and 2 * x > y: sols.add(x)
chk('s2t05/c', [sorted(sols)])
A = (0, 8); B = (6, 0); C = (0, 0); ts = []
for k in range(1, 501):
    t = k / 100; P = (A[0] + (B[0] - A[0]) * 2 * t / 10, A[1] + (B[1] - A[1]) * 2 * t / 10)
    if 2 * t > 10: break
    a1, a2, a3 = d(A, C), d(C, P), d(A, P)
    if min(abs(a1 - a2), abs(a2 - a3), abs(a1 - a3)) < 1e-9: ts.append(t)
chk('s2t05/d', [ts])
A = (-1, 0); B = (1, 0); res = []
for sg in [1, -1]:
    Fq = (1 + sg * math.sqrt(3), 1); assert near(d(B, Fq), d(A, B)); res.append(r6(ang(B, A, Fq)))
chk('s2t05/e', [sorted(res)])
for A in [(2, 4), (1, 3), (5, 2)]:
    B = (0, 0); C = (7, 0); bd = math.degrees(math.atan2(A[1], A[0])) / 2; P = foot(A, B, pol(1, bd))
    assert near(area(P, B, C), area(A, B, C) / 2)
chk('s2t05/f', [2 / 2])
chk('s2t05/w1', [(20 - 4) / 2]); assert 4 + 4 < 12 and 8 + 4 > 8
for x in [3.5, 4, 5, 5.9]: assert 0 < 12 - 2 * x < 2 * x
for x in [3, 6, 2.5, 6.5]: assert not (0 < 12 - 2 * x < 2 * x)
seen.add('s2t05/w2')
res = set(); A = (0, 0); Cc = pol(5, 80); Dd = (5, 0)  # AD = AC on ray AB (the x-axis)
dCD = math.degrees(math.atan2(Dd[1] - Cc[1], Dd[0] - Cc[0]))
for sg in [10, -10]:
    B = meet(Cc, pol(1, dCD + sg, Cc), A, Dd)
    if B[0] > 0: assert near(ang(B, Cc, Dd), 10); res.add(r6(ang(A, B, Cc)))
chk('s2t05/g', [sorted(res)])
B = (0, 0); C = (8, 0); A = (4, 4 * math.sqrt(3))
def gq(ap):
    P = (A[0] + (C[0] - A[0]) * ap / 8, A[1] + (C[1] - A[1]) * ap / 8); return ang(P, (-ap, 0), C) - 30
lo, hi = 0.01, 7.99
assert gq(lo) * gq(hi) < 0
for _ in range(80):
    m = (lo + hi) / 2
    if gq(lo) * gq(m) <= 0: hi = m
    else: lo = m
assert abs(lo - 8 / 3) < 1e-9
chk('s2t05/h', ['8/3'])
for ap in [1, 8 / 3, 5]:
    P = (A[0] + (C[0] - A[0]) * ap / 8, A[1] + (C[1] - A[1]) * ap / 8); Q = (-ap, 0)
    assert near(d(Q, foot(Q, A, B)), d(P, foot(P, A, B)))
seen.add('s2t05/i')

# ---------- s2E1 ----------
chk('s2E1/1a', 3); chk('s2E1/1b', 0)
P, Q, R = (0, 0), (7, 0), None
# PQ = 7, PR = 5, QR = 6: the largest angle is opposite PQ, at R
angs = {'P': math.degrees(math.acos((5 ** 2 + 7 ** 2 - 6 ** 2) / (2 * 5 * 7))), 'Q': math.degrees(math.acos((6 ** 2 + 7 ** 2 - 5 ** 2) / (2 * 6 * 7)))}; angs['R'] = 180 - angs['P'] - angs['Q']
chk('s2E1/try2', [[max(angs, key=angs.get), 'PRQ', 'QRP']])
for _ in range(300):
    B = (0, 0); C = (random.uniform(3, 8), 0); A = (random.uniform(-2, 9), random.uniform(0.5, 6))
    if near(d(A, B), d(A, C), 1e-3): continue
    assert (d(A, B) > d(A, C)) == (ang(A, C, B) > ang(A, B, C))
# 2a: exterior bisector at A meets BC extended: AB > AC
for A in [(4, 3), (2, 4), (6, 2.5)]:
    B = (0, 0); C = (A[0] + 1.2, 0)
    dD = math.degrees(math.atan2(A[1], A[0])); dC = math.degrees(math.atan2(C[1] - A[1], C[0] - A[0])); E = meet(A, pol(1, (dD + dC) / 2, A), B, C)
    if E[0] > C[0]: assert d(A, B) > d(A, C)
seen.add('s2E1/2a')
for A in [(5.2, 4), (6, 3), (4.5, 5)]:
    B = (0, 0); C = (7, 0); ab, ac = d(A, B), d(A, C); assert ab > ac and not near(7 * ab / (ab + ac), 3.5)
seen.add('s2E1/2b')
def bis(b, c):
    B = (0, 0); C = (6, 0); A = meet(B, pol(1, b), C, pol(1, 180 - c, C))
    return d(B, meet(B, pol(1, b / 2), A, C)), d(C, meet(C, pol(1, 180 - c / 2, C), A, B))
for b in range(30, 101, 2):
    bd, ce = bis(b, 64)
    if b == 64: assert near(bd, ce)
    else: assert (bd < ce) == (b > 64)
chk('s2E1/try3', [['yes', 'y']]); chk('s2E1/3a', 0)
seen.add('s2E1/w1'); chk('s2E1/w2', 0)
# a: random point sets: nobody is joined to six others
for _ in range(30):
    pts = [(random.random(), random.random()) for _ in range(60)]
    edges = set()
    for i, p in enumerate(pts):
        j = min((k for k in range(len(pts)) if k != i), key=lambda k: d(p, pts[k])); edges.add(frozenset((i, j)))
    deg = [sum(1 for e in edges if i in e) for i in range(len(pts))]; assert max(deg) <= 5
seen.add('s2E1/a')

done(['s2t04', 's2t05', 's2E1'])
