# Independent checks for S3 Chapter 4 (s3M2, s3M3): rotation methods. Numerical constructions with mpmath-precision floats.
from common import *
import math
def rot(p, c, deg):
    a = math.radians(deg); x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x*math.cos(a) - y*math.sin(a), c[1] + x*math.sin(a) + y*math.cos(a))
def inter(c1, r1, c2, r2):
    d = math.dist(c1, c2); a = (r1*r1 - r2*r2 + d*d)/(2*d); hh = r1*r1 - a*a
    if hh < 0: return []
    h = math.sqrt(hh); ex = ((c2[0] - c1[0])/d, (c2[1] - c1[1])/d); m = (c1[0] + a*ex[0], c1[1] + a*ex[1])
    return [(m[0] - h*ex[1], m[1] + h*ex[0]), (m[0] + h*ex[1], m[1] - h*ex[0])]
def ang(X, Y, Z):
    return math.degrees(math.acos(((X[0]-Y[0])*(Z[0]-Y[0]) + (X[1]-Y[1])*(Z[1]-Y[1]))/(math.dist(X, Y)*math.dist(Z, Y))))
def area(*P):
    return abs(sum(P[i][0]*P[(i+1) % len(P)][1] - P[(i+1) % len(P)][0]*P[i][1] for i in range(len(P))))/2
def inside(P, poly):
    s = [ (poly[(i+1)%len(poly)][0]-poly[i][0])*(P[1]-poly[i][1]) - (poly[(i+1)%len(poly)][1]-poly[i][1])*(P[0]-poly[i][0]) for i in range(len(poly))]
    return all(v > 0 for v in s) or all(v < 0 for v in s)
def solve_side(make, PA, PB, PC, lo=0.5, hi=30):
    """find a shape size where an inside point has the three distances; make(s) -> (A, B, C, poly)"""
    best = None
    for i in range(1, 20000):
        s = lo + (hi - lo)*i/20000
        A, B, C, poly = make(s)
        for P in inter(A, PA, B, PB):
            if inside(P, poly):
                err = abs(math.dist(P, C) - PC)
                if best is None or err < best[0]: best = (err, s, P)
    assert best[0] < 2e-2, best
    # refine
    s0 = best[1]; step = (hi - lo)/20000
    for _ in range(60):
        cands = []
        for s in (s0 - step, s0, s0 + step):
            A, B, C, poly = make(s)
            for P in inter(A, PA, B, PB):
                if inside(P, poly): cands.append((abs(math.dist(P, C) - PC), s, P))
        best = min(cands); s0 = best[1]; step /= 2
    assert best[0] < 1e-7, best
    return best[1], best[2]
eq = lambda s: ((s/2, s*math.sqrt(3)/2), (0, 0), (s, 0), [(0, 0), (s, 0), (s/2, s*math.sqrt(3)/2)])
num = lambda v: float(P(v)) if isinstance(v, str) else float(v)

# s3M2 master: PA=3, PB=4, PC=5 in an equilateral triangle -> angle APB
s, Pp = solve_side(eq, 3, 4, 5); A, B, C, _ = eq(s)
chk('s3M2/try1', [round(ang(A, Pp, B), 6)])
Q = rot(Pp, B, -60) if math.dist(rot(A, B, -60), C) < 1e-6 else rot(Pp, B, 60)
opts = [abs(ang(Pp, B, Q) - 60) < 1e-6, abs(ang(A, Pp, B) - 150) < 1e-6, abs(area(Pp, Q, C) - 6) < 1e-6, abs(area(B, Pp, Q) - 8*math.sqrt(3)) < 1e-6]
chk('s3M2/1a', opts.index(False))
# 1b: PA=2, PB=4, PC=2sqrt3, rotate ACP about A by 60 to ABQ; area APBQ
s, Pp = solve_side(lambda s: ((0, 0), (s/2, s*math.sqrt(3)/2), (s, 0), [(0, 0), (s, 0), (s/2, s*math.sqrt(3)/2)]), 2, 4, 2*math.sqrt(3))
A, B, C = (0, 0), (s/2, s*math.sqrt(3)/2), (s, 0)
Q = rot(Pp, A, 60) if math.dist(rot(C, A, 60), B) < 1e-6 else rot(Pp, A, -60)
chk('s3M2/1b', [str(sp.nsimplify(area(A, Pp, B, Q), [sp.sqrt(3)])).replace('sqrt(3)', '√3').replace('*', '')])
# type 2 master: right isosceles, PA=3, PB=1, PC=2 -> angle BPC
ri = lambda s: ((-s/math.sqrt(2), 0), (s/math.sqrt(2), 0), (0, s/math.sqrt(2)), [(-s/math.sqrt(2), 0), (s/math.sqrt(2), 0), (0, s/math.sqrt(2))])
s, Pp = solve_side(lambda s: (ri(s)[0], ri(s)[1], ri(s)[2], ri(s)[3]), 3, 1, 2)
A, B, C, _ = ri(s); chk('s3M2/try2', [round(ang(B, Pp, C), 6)])
# 2a: square A(0,s) B(0,0) C(s,0); P outside beyond B, PA=10, PB=4, angle APB=45
best = None
for i in range(1, 40000):
    sd = 1 + 19*i/40000; A, B, C = (0, sd), (0, 0), (sd, 0)
    for Pp in inter(A, 10, B, 4):
        if Pp[0] < 0 and Pp[1] < 0:
            e = abs(ang(A, Pp, B) - 45)
            if best is None or e < best[0]: best = (e, Pp, C)
pc = math.dist(best[1], best[2]); assert best[0] < 1e-2
assert abs(pc - 2*math.sqrt(33)) < 0.01, pc; chk('s3M2/2a', ['2√33'])
# 2b: square, angle APD = 135: test the relation at random points with that angle
import random; random.seed(4)
ok = [True]*4; cnt = 0
sq = 10; A, B, C, D = (0, 0), (sq, 0), (sq, sq), (0, sq)
while cnt < 300:
    Pp = (random.uniform(0.1, 9.9), random.uniform(0.1, 9.9))
    if abs(ang(A, Pp, D) - 135) > 0.05: continue
    cnt += 1; a_, b_, d_ = math.dist(Pp, A), math.dist(Pp, B), math.dist(Pp, D)
    rel = [b_**2 - (2*a_**2 + d_**2), b_ - (a_ + d_), b_**2 - (a_**2 + d_**2), b_**2 - (a_**2 + 2*d_**2)]
    for j in range(4):
        if abs(rel[j]) > 0.02*b_**2: ok[j] = False
chk('s3M2/2b', ok.index(True)); assert ok.count(True) == 1
s, Pp = solve_side(lambda s: (ri(s)[0], ri(s)[1], ri(s)[2], ri(s)[3]), 1, math.sqrt(17), 2*math.sqrt(2))
chk('s3M2/2c', ['√' + str(round(s**2 * 2))]); assert abs(s*math.sqrt(2) - math.sqrt(26)) < 1e-6
s, Pp = solve_side(eq, math.sqrt(3), math.sqrt(2), 1); A, B, C, _ = eq(s); chk('s3M2/a', [round(ang(B, Pp, C), 5)])
sqm = lambda s: ((0, s), (0, 0), (s, 0), [(0, 0), (s, 0), (s, s), (0, s)])
s, Pp = solve_side(sqm, math.sqrt(5), math.sqrt(2), 1); A, B, C, _ = sqm(s); chk('s3M2/b', [round(ang(B, Pp, C), 5)])
# c: equilateral side 7, angle APC=90, angle BPC=120: P on two circles of the right chords
A, B, C = (0, 0), (7, 0), (3.5, 7*math.sqrt(3)/2)
best = None
for i in range(1, 700):
    for j in range(1, 700):
        Pp = (7*i/700, 7*j/700)
        if not inside(Pp, [A, B, C]): continue
        e = abs(ang(A, Pp, C) - 90) + abs(ang(B, Pp, C) - 120)
        if best is None or e < best[0]: best = (e, Pp)
ar = area(A, best[1], C); assert abs(ar - 7*math.sqrt(3)) < 0.05
chk('s3M2/c', ['7√3'])

# ---------- s3M3: Fermat ----------
def fermat(A, B, C):
    f = lambda p: math.dist(p, A) + math.dist(p, B) + math.dist(p, C)
    p = [(A[0]+B[0]+C[0])/3, (A[1]+B[1]+C[1])/3]; st = 1.0
    while st > 1e-11:
        moved = False
        for dx, dy in ((st, 0), (-st, 0), (0, st), (0, -st)):
            q = [p[0]+dx, p[1]+dy]
            if f(q) < f(p): p = q; moved = True
        if not moved: st /= 2
    return p, f(p)
def close(key, val, cands):
    for cnd in cands:
        if abs(num(cnd) - val) < 1e-6: chk(key, [cnd]); return
    chk(key, ['no match ' + str(val)])
_, v = fermat((math.sqrt(3), 0), (0, 1), (0, 0)); close('s3M3/try1', v, ['√7'])
C = (0, 0); B = (6, 0); A = (5*math.cos(math.radians(30)), 5*math.sin(math.radians(30)))
_, v = fermat(A, B, C); close('s3M3/1a', v, ['√61'])
p, v = fermat((2, 2*math.sqrt(3)), (0, 0), (4, 0)); assert abs(p[1] - 2*math.sqrt(3)/3) < 1e-6
chk('s3M3/1b', ['4√3', '2√3/3']); assert abs(v - 4*math.sqrt(3)) < 1e-6
def rect_total(h):   # M=(6,h) above E=(6,0); A(0,8), D(12,8)
    return 2*math.hypot(6, 8 - h) + h
best = min(rect_total(8*i/100000) for i in range(100001)); close('s3M3/try2', best, ['8+6√3'])
# 2a: AB=AC=s, angle 30, Fermat min = 2sqrt2 -> BC
def iso(s):
    A = (0, 0); B = (s, 0); C = (s*math.cos(math.radians(30)), s*math.sin(math.radians(30))); return A, B, C
_, v1 = fermat(*iso(1)); s = 2*math.sqrt(2)/v1; A, B, C = iso(s)
close('s3M3/2a', math.dist(B, C), ['√6-√2'])
_, v1 = fermat((0, 2*math.sqrt(3)), (0, 0), (1, 0)); a_ = 2*math.sqrt(19)/v1
close('s3M3/2b', 2*math.sqrt(3)*a_*a_, ['8√3'])
A, B, C = (1.5, 1.5*math.sqrt(3)), (0, 0), (3, 0); p, v = fermat(A, B, C)
D = (A[0] + C[0] - B[0], A[1] + C[1] - B[1])
assert abs((p[1])/(p[0]) - D[1]/D[0]) < 1e-6   # Fermat point lies on BD
opts = [3*math.sqrt(3)/2, math.sqrt(3), 3*math.sqrt(3)/4, 2*math.sqrt(3)]
chk('s3M3/2c', [i for i, o in enumerate(opts) if abs(o - math.dist(A, p)) < 1e-6][0])
_, v = fermat((0, 0), (6, 0), (3, 3*math.sqrt(3))); close('s3M3/a', v, ['6√3'])
_, v = fermat((2, 0), (0, 2), (0, 0)); close('s3M3/b', v, ['√6+√2'])
A = (0, 0); B = (5, 0); C = (3*math.cos(math.radians(130)), 3*math.sin(math.radians(130)))
p, v = fermat(A, B, C); chk('s3M3/c', 0 if math.dist(p, A) < 1e-5 else 1)
done(['s3M2', 's3M3'])
