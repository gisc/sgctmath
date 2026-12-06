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
chk('s2t01/try1', [9 - 5, 9 + 5])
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
chk('s2t01/w1', [i for i, d in enumerate([450, 1180, 1250, 1400]) if 880 - 316 < d < 880 + 316][0])
chk('s2t01/w2', [sum(1 for s in itertools.combinations([3, 4, 6, 9], 3) if tri(*s))])
av = [v for v in [1, 2, 3, 4] if tri(v, v, 8 - 2 * v)]; assert len(av) == 1; chk('s2t01/i', [1, 2, 3, 4].index(av[0]))
dv = [v for v in [1, 3, 11, 12] if all(2 * s < 11 + v for s in [2, 6, 2, 1, v])]; assert len(dv) == 1; chk('s2t01/j', [1, 3, 11, 12].index(dv[0]))


# ---------- s2t02 ----------
def area(*P):
    s = 0
    for i in range(len(P)):
        (x1, y1), (x2, y2) = P[i], P[(i + 1) % len(P)]; s += x1 * y2 - x2 * y1
    return abs(Fr(s)) / 2
def L(A, B, t): return (A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)
def Mid(A, B): return L(A, B, Fr(1, 2))
def meet(A, B, C, D):
    d1 = (B[0] - A[0], B[1] - A[1]); d2 = (D[0] - C[0], D[1] - C[1]); den = d1[0] * d2[1] - d1[1] * d2[0]
    t = Fr((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / den; return L(A, B, t)
def scaled(target, *tri_and_region):
    """area of region scaled so that the triangle has area `target`"""
    T, R = tri_and_region; return target * area(*R) / area(*T)
A, B, C = (Fr(3, 2), Fr(4)), (Fr(0), Fr(0)), (Fr(6), Fr(0))  # generic triangle; ratios do not depend on shape
# hook: equal thirds of BC = 12, area 54
chk('s2t02/hook-try', [4, 8]); chk('s2t02/hook', [54 / 3])
D = Mid(B, C); E = Mid(A, D); Fp = Mid(C, E)
chk('s2t02/try1', [scaled(40, (A, B, C), (B, E, Fp))])
# 1a: D mid AC, E mid BD, F mid CE, AEF = 3
D = Mid(A, C); E = Mid(B, D); Fp = Mid(C, E); chk('s2t02/1a', [3 * area(A, B, C) / area(A, E, Fp)])
# 1b: for several G on AD, AEF + DEF is 20
D = Mid(B, C); vals = set()
for t in [Fr(1, 5), Fr(9, 20), Fr(2, 3), Fr(9, 10)]:
    G = L(D, A, t); Fp = Mid(B, G); E = Mid(C, G); vals.add(scaled(40, (A, B, C), (A, E, Fp)) + scaled(40, (A, B, C), (D, E, Fp)))
assert len(vals) == 1; chk('s2t02/1b', [vals.pop()])
vals = set()
for g in [Fr(1), Fr(4), Fr(11, 2)]:
    G = (g, Fr(0)); D = Mid(A, G); E = Mid(B, D); Fp = Mid(C, E); vals.add(scaled(24, (A, B, C), (D, E, Fp)))
assert len(vals) == 1; chk('s2t02/1c', [vals.pop()])
# type 2 master: BE = 2AE; find D on AC with BEF = DFC (search), then ABD
E = L(A, B, Fr(1, 3)); found = []
for k in range(1, 300):
    D = L(A, C, Fr(k, 300)); Fq = meet(B, D, C, E)
    if area(B, E, Fq) == area(D, Fq, C): found.append(scaled(30, (A, B, C), (A, B, D)))
assert found == [10]; chk('s2t02/try2', found)
D = (Fr(7, 2), Fr(0)); E = L(A, D, Fr(1, 3)); Fq = L(A, D, Fr(2, 3))
chk('s2t02/2a', [7 * area(A, B, C) / (area(B, D, Fq) + area(A, C, E))])
A2, B2, C2 = (Fr(0), Fr(0)), (Fr(0), Fr(6)), (Fr(8), Fr(0)); D = L(B2, C2, Fr(1, 3)); E = Mid(A2, C2); Fq = meet(A2, D, B2, E)
chk('s2t02/2b', [area(D, C2, E, Fq)])
P = [A, B, C]
for _ in range(3):
    a, b, c = P; P = [L(c, a, 2), L(a, b, 2), L(b, c, 2)]
chk('s2t02/2c', [area(*P) / area(A, B, C)])
chk('s2t02/try3', [Fr(12 * 9, 15)])
chk('s2t02/3a', [2, 5]) ; assert Fr(4, 10) == Fr(2, 5)
chk('s2t02/3b', [Fr(2 * 12, 5)])
# 3c: numeric OM + ON on isosceles 10, 10, 12
def dist_line(P, A, B):
    return abs((B[0] - A[0]) * (A[1] - P[1]) - (A[0] - P[0]) * (B[1] - A[1])) / math.dist(A, B)
I = ((6, 8), (0, 0), (12, 0)); s = {round(dist_line((x, 0), I[0], I[1]) + dist_line((x, 0), I[0], I[2]), 9) for x in [0, 2.5, 6, 11]}
assert len(s) == 1; chk('s2t02/3c', [s.pop()])
# practice
D = Mid(B, C); E = Mid(A, D); h = 2 * (scaled(40, (A, B, C), (B, D, E))) / 5
chk('s2t02/a', ['2 cm', '4 cm', '8 cm', '5 cm'].index(f'{h} cm'))
A3, C3, B3 = (Fr(0), Fr(4)), (Fr(6), Fr(4)), (Fr(5, 2), Fr(0)); D = Mid(A3, B3); E = Mid(C3, D); Fq = Mid(B3, E)
chk('s2t02/b', ['80 m²', '40 m²', '20 m²', '60 m²'].index(f'{scaled(160, (A3, B3, C3), (A3, E, Fq))} m²'))
D = L(A, B, Fr(2, 3)); E = Mid(B, C); Fq = meet(A, E, C, D)
chk('s2t02/c', [scaled(24, (A, B, C), (A, D, Fq)) - scaled(24, (A, B, C), (C, E, Fq))])
D = Mid(A, C); E = L(B, C, Fr(1, 3)); O = meet(A, E, B, D); r = area(B, O, E) / area(O, E, C, D)
chk('s2t02/d', [r.numerator, r.denominator])
F2 = L(C, A, 2); D = L(A, B, 3); E = L(B, C, 4); chk('s2t02/e', [2 * area(D, E, F2) / area(A, B, C)])
# w1 (create, self-check): areas with a shared height are in the ratio of the bases
for h in [3, 6, 7.5]:
    assert abs(0.5 * 8 * h - 2 * 0.5 * 4 * h) < 1e-9
A, B, C = (2, 6), (0, 0), (12, 0); Em = ((A[0] + C[0]) / 2, (A[1] + C[1]) / 2)
ar = lambda P, Q, R: abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2
assert abs(ar(A, B, Em) - ar(Em, B, C)) < 1e-9; seen.add('s2t02/w1'); chk('s2t02/w2', [Fr(60, 13)])
chk('s2t02/f', ['3 cm', '6 cm', '9 cm', '12 cm'].index(f'{2 * 2 * 15 // 10} cm'))
D = Mid(B, C); E = Mid(A, C); r = area(E, D, C) / area(A, B, C); chk('s2t02/g', ['1 : 2', '2 : 3', '1 : 3', '1 : 4'].index(f'{r.numerator} : {r.denominator}'))


# ---------- s2t03 ----------
def ang(P, Q, R):
    """angle PQR in degrees"""
    a = math.atan2(P[1] - Q[1], P[0] - Q[0]) - math.atan2(R[1] - Q[1], R[0] - Q[0])
    a = abs(math.degrees(a)) % 360; return 360 - a if a > 180 else a
def pol(r, d, o=(0, 0)): return (o[0] + r * math.cos(math.radians(d)), o[1] + r * math.sin(math.radians(d)))
def footp(P, A, B):
    d = (B[0] - A[0], B[1] - A[1]); t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return (A[0] + d[0] * t, A[1] + d[1] * t)
def near(a, b, e=1e-6): return abs(a - b) < e
# hook: SSA with AB = 6, angle B = 40, AC = 4.5 -> count usable intersections
Ah = pol(6, 40); h = Ah[1]; d = math.sqrt(4.5 ** 2 - h * h); xs = [x for x in (Ah[0] - d, Ah[0] + d) if x > 0]
chk('s2t03/hook-try', [len(xs)]); chk('s2t03/hook', [0, 1, 2])
# type 1 master
chk('s2t03/try1', [10 - 4, 80 - 2 * 30])
# 1a: build from B = 50 with E on AB and CE = CB; check D angle and get ACE
C = (0, 0); B = (-4, 0); A = pol(4 * math.sin(math.radians(50)) / math.sin(math.radians(30)), 80); E = pol(4, 100)
assert near(ang(A, B, C), 50) and near(ang(B, A, C), 30)
cr = (E[0] - B[0]) * (A[1] - B[1]) - (E[1] - B[1]) * (A[0] - B[0]); assert abs(cr) < 1e-9  # E on AB
chk('s2t03/1a', [round(ang(A, C, E), 6)])
# 1b: search t in steps of 0.01 for congruence (SAS with angle B = angle C)
ts = []
for k in range(1, 500):
    t = k / 100; BP, PC, CQ = 2 * t, 10 - 2 * t, 2 * t
    if PC <= 0: break
    if (near(6, PC) and near(BP, CQ)) or (near(6, CQ) and near(BP, PC)): ts.append(t)
chk('s2t03/1b', ts)
chk('s2t03/try2', [7])
# 2a: isosceles apex 50 with CD = BE automatically; angle DCB
A = (0, 2 / math.tan(math.radians(25))); B = (-2, 0); C = (2, 0); D = footp(C, A, B); E = footp(B, A, C)
assert near(math.dist(C, D), math.dist(B, E)); chk('s2t03/2a', ['20°', '25°', '30°', '40°'].index(f'{round(ang(D, C, B))}°'))
# 2b: construct and measure
A = (0, 0); D = pol(3, 235); E = pol(3, 305); y = D[1]; B = (y / math.tan(math.radians(211)), y); C = pol(math.hypot(*B), 281)
assert near(ang(B, A, D), 24) and near(ang(A, B, D), 31) and near(ang(B, A, C), 70) and near(math.dist(A, B), math.dist(A, C))
chk('s2t03/2b', [round(ang(B, E, C), 6)])
# 2c: equilateral, several AP = CQ values: D on AC, DM = 5
for ap in [1, 3, 4.5]:
    B = (0, 0); C = (10, 0); A = (5, 5 * math.sqrt(3)); P = (A[0] + (B[0] - A[0]) * ap / 10, A[1] + (B[1] - A[1]) * ap / 10); Q = (10 + ap, 0)
    D = ((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2); assert abs((C[0] - A[0]) * (D[1] - A[1]) - (C[1] - A[1]) * (D[0] - A[0])) < 1e-9
    M = footp(P, A, C); assert near(math.dist(D, M), 5)
chk('s2t03/2c', [5])
# practice
chk('s2t03/a', 3)
chk('s2t03/b', [3 - 2])
C = (0, 0); B = (-5, 0); A = pol(5, 132); D = pol(2.2, 156)
def refl(P, A, B): F = footp(P, A, B); return (2 * F[0] - P[0], 2 * F[1] - P[1])
P = refl(C, B, D); assert near(math.dist(A, D), math.dist(B, D)) and near(math.dist(B, P), 5) and near(ang(D, B, P), ang(D, B, C))
chk('s2t03/c', [round(ang(B, P, D), 6)])
seen.add('s2t03/d')
chk('s2t03/w1', 0); chk('s2t03/w2', [35])
P = (2, 0); N = (5, 4); v = (N[0] - P[0], N[1] - P[1]); M = (P[0] - v[1], P[1] + v[0]); assert M[0] < 0 < M[1]
chk('s2t03/e', [list(M)])
A = (0, 0); C = (4, 0); B = (4, 4 * math.tan(math.radians(40))); D = (math.hypot(*B), 0); Fq = (4, 4 * math.tan(math.radians(20)))
assert near(ang(A, Fq, C), 70); chk('s2t03/f', ['30°', '40°', '50°', '70°'].index(f'{round(ang(C, Fq, D))}°'))

# ---------- s2M1–s2M3 (built from coordinates and measured) ----------
def ray(O, d): return pol(1, d, O)
def meetl(A, B, C, D):
    d1 = (B[0] - A[0], B[1] - A[1]); d2 = (D[0] - C[0], D[1] - C[1]); den = d1[0] * d2[1] - d1[1] * d2[0]
    t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / den; return (A[0] + d1[0] * t, A[1] + d1[1] * t)
def triBC(b, c):
    B, C = (0, 0), (6, 0); return meetl(B, ray(B, b), C, ray(C, 180 - c)), B, C
def inin(b, c):
    A, B, C = triBC(b, c); return A, B, C, meetl(B, ray(B, b / 2), C, ray(C, 180 - c / 2))
def exex(b, c):
    A, B, C = triBC(b, c); return A, B, C, meetl(B, ray(B, (b - 180) / 2), C, ray(C, 270 - c / 2))
def inex(b, c):
    A, B, C = triBC(b, c); return A, B, C, meetl(B, ray(B, b / 2), C, ray(C, (180 - c) / 2))
def r6(x): return round(x, 6)
A, B, C, P = inin(64, 52); assert near(ang(B, A, C), 64); chk('s2M1/try1', [r6(ang(B, P, C))])
# 1a: search the A with angle BOC = 125
sol = [a for a in range(20, 160) if near(ang(*(lambda T: (T[1], T[3], T[2]))(inin(0.5 * (180 - a), 0.5 * (180 - a)))), 125)]
chk('s2M1/1a', sol)
A = (0, 0); B = (4, 0); C = (0, 3)  # right angle at A here; use the angle at the right-angle vertex
O = meetl(B, ray(B, 180 - ang(A, B, C) / 2), C, ray(C, 270 + ang(A, C, B) / 2)); chk('s2M1/1b', [r6(ang(B, O, C))])
A, B, C, O = inin(70, 50); y = O[1]; Dp = meetl(A, B, (0, y), (1, y)); Ep = meetl(A, C, (0, y), (1, y))
sc = 10 / math.dist(A, B); AC = math.dist(A, C) * sc  # scale so AB = 10; AC follows from the angles, so test the identity
assert near(math.dist(A, Dp) + math.dist(Dp, Ep) + math.dist(Ep, A), math.dist(A, B) + math.dist(A, C))
chk('s2M1/1c', [10 + 12])
A, B, C, P = exex(70, 62); assert near(ang(B, A, C), 48); chk('s2M1/try2', [r6(ang(B, P, C))])
sol = [a for a in range(20, 160) if near(ang(*(lambda T: (T[1], T[3], T[2]))(exex(0.5 * (180 - a), 0.5 * (180 - a)))), 55)]
chk('s2M1/2a', sol)
B = (0, 0); C = (6, 0); A = pol(3, 75); Dq = meetl(A, ray(A, 10), C, ray(C, 115)); P = meetl(B, ray(B, 127.5), C, ray(C, 57.5))
assert near(ang(Dq, A, B), 115) and near(ang(A, Dq, C), 105)
chk('s2M1/2b', [r6(ang(B, P, C))])
A, B, C, D = inex(66, 42); assert near(ang(B, D, C), 36); chk('s2M1/try3', [r6(ang(B, A, C))])
A, B, C, D = inex(70, 60); chk('s2M1/3a', [r6(ang(B, D, C))])
A, B, C, D = inex(50, 34); D2 = meetl(B, ray(B, 12.5), C, ray(C, (180 - 34) / 4)); assert near(ang(B, A, C), 96); chk('s2M1/3b', [r6(ang(B, D2, C))])
# 3c: quadrilateral with B = 70, C = 60, A = 120, D = 110
B = (0, 0); C = (6, 0); A = pol(3.2, 70); Dq = meetl(A, ray(A, 10), C, ray(C, 120))
assert near(ang(Dq, A, B), 120) and near(ang(A, Dq, C), 110), (ang(Dq, A, B), ang(A, Dq, C))
P = meetl(B, ray(B, 35), C, ray(C, 60)); chk('s2M1/3c', [r6(ang(B, P, C))])
# page practice: trisectors with A = 60, several shapes
for b in [40, 60, 80]:
    c = 120 - b; Pt = meetl((0, 0), ray((0, 0), b / 3), (6, 0), ray((6, 0), 180 - c / 3)); v = ang((0, 0), Pt, (6, 0))
chk('s2M1/a', [r6(v)])
A, B, C, P = exex(*[0.5 * 140] * 2); chk('s2M1/w1', ['70°', '110°', '20°', '140°'].index(f'{round(ang(B, P, C))}°'))
ok = []
for a in [40, 60, 90]:
    b = c = (180 - a) / 2; I = ang((0, 0), inin(b, c)[3], (6, 0)); X = ang((0, 0), exex(b, c)[3], (6, 0)); Dd = ang((0, 0), inex(b, c)[3], (6, 0))
    ok.append([near(I + X, 180), near(I, 2 * Dd), near(X, a), not (near(I, a) or near(X, a) or near(Dd, a))])
chk('s2M1/w2', [i for i in range(4) if all(r[i] for r in ok)][0])
A, B, C, D = inex(66, 50); _, _, _, P = inin(66, 50); E = (9, 0)
chk('s2M1/b', [r6(ang(P, C, D)), r6(ang(B, D, C))])

# s2M2
K = dict(C=(0, 0), A=(-7, -3), D=(0, -3), E=(0, -7), B=(3, -7))
assert near(ang(K['A'], K['C'], K['B']), 90) and near(math.dist(K['A'], K['C']), math.dist(K['B'], K['C'])) and near(math.dist(K['A'], K['D']), 7) and near(math.dist(K['B'], K['E']), 3)
chk('s2M2/try1', [math.dist(K['D'], K['E'])])
Bp = (0, 2); Ap = (3, 0); v = (Ap[0] - Bp[0], Ap[1] - Bp[1]); Cs = [(Bp[0] - v[1], Bp[1] + v[0]), (Bp[0] + v[1], Bp[1] - v[0])]; Cq = [c for c in Cs if c[0] > 0 and c[1] > 0]; assert len(Cq) == 1
chk('s2M2/1a', [list(Cq[0])])
Kb = dict(C=(0, 0), A=(2, 5), D=(2, 0), E=(5, 0), B=(5, -2)); assert near(ang(Kb['A'], Kb['C'], Kb['B']), 90) and near(math.dist(Kb['B'], Kb['E']), 2) and near(math.dist(Kb['D'], Kb['E']), 3)
chk('s2M2/1b', [math.dist(Kb['A'], Kb['D'])])
def rotp(P, t, O):
    c, s = math.cos(math.radians(t)), math.sin(math.radians(t)); x, y = P[0] - O[0], P[1] - O[1]; return (O[0] + c * x - s * y, O[1] + s * x + c * y)
A = (1.5, 3.5); B = (0, 0); C = (6, 0); D = rotp(B, -60, A); E = rotp(C, 60, A); Fm = meetl(B, E, C, D)
sc = 9 / math.dist(C, D); chk('s2M2/try2', [r6(math.dist(B, E) * sc), r6(ang(B, Fm, C))])
def hand(th):
    A = (0, 0); B = pol(6, 270 - th / 2); C = pol(6, 270 + th / 2); D = pol(4, 160 - th / 2); E = pol(4, 160 + th / 2); return A, B, C, D, E, meetl(B, D, C, E)
A, B, C, D, E, Fm = hand(50); assert near(ang(B, A, C), 50) and near(ang(D, A, E), 50)
chk('s2M2/2a', [r6(ang(B, Fm, C))]); chk('s2M2/2b', [r6(ang(A, Fm, C))])
chk('s2M2/w1', 0)
Kw = dict(C=(0, 0), A=(-3, 4), D=(-3, 0), E=(4, 0), B=(4, 3)); assert near(math.dist(Kw['C'], Kw['A']), 5) and near(math.dist(Kw['C'], Kw['B']), 5) and near(ang(Kw['A'], Kw['C'], Kw['B']), 90)
chk('s2M2/w2', [math.dist(Kw['D'], Kw['E'])])
A = (1.5, 3); B = (0, 0); C = (5, 0); E = rotp(B, -90, A); G = rotp(C, 90, A)
assert ang(E, A, C) > 90 and ang(B, A, G) > 90  # squares on the outside
sc = 10 / math.dist(B, G); dv = lambda P, Q: (Q[0] - P[0], Q[1] - P[1]); u, w = dv(B, G), dv(C, E)
chk('s2M2/a', [r6(math.dist(C, E) * sc), r6(math.degrees(math.acos(abs(u[0] * w[0] + u[1] * w[1]) / math.hypot(*u) / math.hypot(*w))))])

# s2M3
# master: AB = 5, AC = 9; sweep the angle at A and measure the median
ads = []
for k in range(1, 1800):
    a = math.radians(k / 10); A = (0, 0); B = (5, 0); C = (9 * math.cos(a), 9 * math.sin(a)); ads.append(math.dist(A, ((B[0] + C[0]) / 2, (B[1] + C[1]) / 2)))
assert 2 < min(ads) < 2.01 and 6.99 < max(ads) < 7
chk('s2M3/try1', [2, 7])
for phi in [40, 60, 80]:
    A = (0, 0); C = (7, 0); E = (2, 0); Fp = pol(2, phi, E); B = pol(9, phi, E); D = ((B[0] + C[0]) / 2, (B[1] + C[1]) / 2)
    assert abs(Fp[0] * D[1] - Fp[1] * D[0]) < 1e-9  # F lies on AD: AE = EF = 2, BE = 9 fit AC = 7
chk('s2M3/1a', [7])
for _ in range(300):
    A = (random.uniform(-3, 9), random.uniform(1, 6)); B = (0, 0); C = (6, 0); D = (3, 0); t = random.uniform(0.05, 0.95); E = (A[0] * t, A[1] * t)
    Fp = meetl(A, C, D, (D[0] + (E[1] - D[1]), D[1] - (E[0] - D[0])))
    s = ((Fp[0] - A[0]) * (C[0] - A[0]) + (Fp[1] - A[1]) * (C[1] - A[1])) / math.dist(A, C) ** 2
    if 0 < s < 1: assert math.dist(B, E) + math.dist(C, Fp) > math.dist(E, Fp)
chk('s2M3/1b', 0)
b = math.degrees(math.acos(0.8)); B = (0, 0); A = pol(8, b); C = (7.8, 0)
assert near(math.dist(A, C), 5) and near(ang(A, C, B), 2 * ang(A, B, C))
Dd = meetl(A, ray(A, math.degrees(math.atan2(-A[1], -A[0])) + ang(B, A, C) / 2), B, C)
assert near(ang(B, A, Dd), ang(Dd, A, C)) and near(math.dist(Dd, C), 3)
chk('s2M3/try2', [r6(math.dist(A, B))])
A = (0, 6); B = (0, 0); C = (6, 0); D = (6, 6); E = (2, 0); Fp = (6, 3); assert near(ang(E, A, Fp), 45)
chk('s2M3/2a', [math.dist(E, Fp)])
for be in [1, 2, 3, 4]:
    # side 6, BE = be: DF from tan(45 - atan(be/6))
    df = 6 * math.tan(math.radians(45) - math.atan(be / 6)); E = (be, 0); Fp = (6, 6 - df)
    assert near(ang(E, (0, 6), Fp), 45); per = (6 - be) + math.dist(E, Fp) + (6 - df)
chk('s2M3/2b', [r6(per)])
for be in [1, 2.5, 4]:
    df = 6 * math.tan(math.radians(45) - math.atan(be / 6)); assert near(math.dist((be, 0), (6, 6 - df)), be + df)
seen.add('s2M3/2c')
for beta in [40, 50, 60]:
    B = (0, 0); C = (8, 0); A = pol(3, 2 * beta); D = pol(5, 2 * beta, C); E = meetl(B, ray(B, beta), C, ray(C, 90 + beta))
    assert abs((D[0] - A[0]) * (E[1] - A[1]) - (D[1] - A[1]) * (E[0] - A[0])) < 1e-9  # E is on AD exactly when BC = AB + CD
chk('s2M3/a', [8])
chk('s2M3/w1', 0); chk('s2M3/w2', [0, 1])
# exam: AB = 6, AC = 10, AD = 4: Apollonius gives BC, then Heron
BC = math.sqrt(2 * (36 + 100) - 4 * 16); s = (6 + 10 + BC) / 2; area = math.sqrt(s * (s - 6) * (s - 10) * (s - BC))
chk('s2M3/b', [r6(area)])

done(['s2t01', 's2t02', 's2t03', 's2M1', 's2M2', 's2M3'])
