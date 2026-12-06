# Independent checks for S3 Chapter 8 (s3t21–s3t25): new-style questions. Coordinates, brute-force search and sympy.
from common import *
import numpy as np
KEYS = D
def chkp(key, expected, tol=1e-7):
    """one ordered-pair blank"""
    seen.add(key); got = KEYS.get(key)
    ok = got is not None and len(got) == 1 and all(abs(val(g) - e) < tol for g, e in zip(got[0], expected))
    print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, computed {expected}')
    if not ok: bad.append(key)
def meet(A, B, C, D_):
    a1, b1, c1 = B[1]-A[1], A[0]-B[0], (B[1]-A[1])*A[0] + (A[0]-B[0])*A[1]
    a2, b2, c2 = D_[1]-C[1], C[0]-D_[0], (D_[1]-C[1])*C[0] + (C[0]-D_[0])*C[1]
    det = a1*b2 - a2*b1; return ((c1*b2 - c2*b1)/det, (a1*c2 - a2*c1)/det)
def foot(P_, A, B):
    d = (B[0]-A[0], B[1]-A[1]); u = ((P_[0]-A[0])*d[0] + (P_[1]-A[1])*d[1])/(d[0]**2 + d[1]**2); return (A[0] + u*d[0], A[1] + u*d[1])
def refl(P_, A, B): F = foot(P_, A, B); return (2*F[0] - P_[0], 2*F[1] - P_[1])
def circum(A, B, C):
    x, y = sp.symbols('x y'); s = sp.solve([(x-A[0])**2 + (y-A[1])**2 - (x-B[0])**2 - (y-B[1])**2, (x-A[0])**2 + (y-A[1])**2 - (x-C[0])**2 - (y-C[1])**2], [x, y]); return (float(s[x]), float(s[y]))
def roots_of(f, lo, hi, n=400000):
    """sign changes of f on [lo, hi], refined by bisection"""
    xs = np.linspace(lo, hi, n); v = np.array([f(x) for x in xs]); out = []
    for i in range(n - 1):
        if v[i] == 0: out.append(xs[i])
        elif v[i]*v[i+1] < 0:
            a, b = xs[i], xs[i+1]
            for _ in range(60):
                m = (a + b)/2
                if f(a)*f(m) <= 0: b = m
                else: a = m
            out.append((a + b)/2)
    return sorted(set(round(x, 9) for x in out))
def mini(f, lo, hi, n=200001):
    xs = np.linspace(lo, hi, n); return min(f(x) for x in xs)

# ---------- s3t21 ----------
chkp('s3t21/hook-try', circum((0, 0), (8, 0), (2, 6)))
O = circum((0, 0), (6, 0), (0, 8)); chkn('s3t21/hook', [10*math.dist(O, (0, 0))])
chkp('s3t21/try1', meet((0, 2), (5, 1), (0, 1), (5, 2)))
chkp('s3t21/1a', ((1 + 0 + 5)/3, (5 + 2 + 1)/3))
A, B, C, P_ = (1, 0), (3, 3), (4, 0), (1, 2); chk('s3t21/1b', 0 if abs((P_[0]-C[0])*(B[0]-A[0]) + (P_[1]-C[1])*(B[1]-A[1])) < 1e-12 else 1)
# 1c: incentre found by search: point inside equidistant from the three sides
A, B, C = (3, 4), (0, 0), (6, 0)
def dl(P_, U, V): return abs((V[0]-U[0])*(U[1]-P_[1]) - (U[0]-P_[0])*(V[1]-U[1]))/math.dist(U, V)
y = roots_of(lambda y: dl((3, y), B, C) - dl((3, y), A, B), 0.01, 3.9)[0]; chkn('s3t21/1c', [4 - y])
# master 2: build a concrete triangle satisfying the data and measure
B, D_, F, C = (0, 0), (6, 0), (10, 0), (14, 0)
xa = sp.Symbol('xa'); ya = sp.Symbol('ya', positive=True)
# AB = AD -> xa = 3; perimeter ADE = 15 with E on AC and ED = EC
def perim(h):
    A = (3, h); E = meet(A, C, F, (10, 1)); return math.dist(A, D_) + math.dist(D_, E) + math.dist(E, A) - 15
h = roots_of(perim, 0.1, 20)[0]; A = (3, h); chkn('s3t21/try2', [math.dist(A, B) + math.dist(B, C) + math.dist(C, A)])
O = (0, 0); A = on(O, 1, 100); B_ = (1, 0); # angle MON = 100 with OM at 100 deg, ON at 0
Cq = [c for c in (refl((0, 0), A, B_),) ]  # direction check only
Ceq = (lambda A, B: (A[0] + (B[0]-A[0])*0.5 - (B[1]-A[1])*math.sqrt(3)/2, A[1] + (B[1]-A[1])*0.5 + (B[0]-A[0])*math.sqrt(3)/2))
cands = [Ceq(A, B_), Ceq(B_, A)]; far = [c for c in cands if math.dist(c, O) > math.dist(((A[0]+B_[0])/2, (A[1]+B_[1])/2), O)][0]
chkn('s3t21/2a', [ang(O, A, far)])
A, B = (0, 0), (2, 0); C, D_ = (1.7, 1.3), (0.7, 1.3); O = meet(A, C, B, D_)
def tarea(P, Q, R): return abs((Q[0]-P[0])*(R[1]-P[1]) - (R[0]-P[0])*(Q[1]-P[1]))/2
chkn('s3t21/2b', [tarea(A, O, B)/tarea(C, O, D_)])
# 2c: P(0,0), O(7,0), r 3: line at angle a meets circle at M, N; find PM = MN
def g(a):
    u = (math.cos(a), math.sin(a)); b = -2*7*u[0]; c = 49 - 9; disc = b*b - 4*c
    if disc < 0: return 1
    t1, t2 = (-b - math.sqrt(disc))/2, (-b + math.sqrt(disc))/2; return t2 - 2*t1
a = roots_of(g, 0.0001, math.asin(3/7) - 1e-9)[0]; u = (math.cos(a), math.sin(a)); b = -14*u[0]; chkn('s3t21/2c', [(-b - math.sqrt(b*b - 160))/2])
chk('s3t21/a', 0); chk('s3t21/w1', 0); chk('s3t21/w2', 0)
chkp('s3t21/b', circum((1, 5), (0, 2), (5, 1)))

# ---------- s3t22 ----------
def Fn(n): return n*n if n < 10 else abs(int(str(n)[0])**2 - (n % 10)**2)
x = 123
for _ in range(3): x = Fn(x)
chkn('s3t22/hook-try', [x])
x = 4
for _ in range(2026): x = Fn(x)
chkn('s3t22/hook', [x])
X = sp.Symbol('x'); sol = [s_ for s_ in sp.solve(sp.Eq(1/(X - 4), 2/(X + 2) - 1), X)]; chkn('s3t22/try1', [sorted(float(s_) for s_ in sol)])
chkn('s3t22/1a', [round(math.log(625, 5)) - round(math.log(27, 3))])
def star(a, b): return a if a >= b else -a
cnt = 0
cnt += star(8, 2) == 8
cnt += all(x == 6 for x in [v/10 for v in range(-200, 201)] if star(x, 3) == 6)
cnt += all(star(a, b) == star(-a, -b) for a in range(-5, 6) for b in range(-5, 6))
xs = [v/100 for v in range(-500, 1000)]; cnt += all(((star(2*x - 4, 2) < 5*x) == (x > 4/7)) for x in xs if abs(x - 4/7) > 1e-9)
chk('s3t22/1b', ['2', '1', '3', '4'].index(str(cnt)))
# master 2: count intersections of |x^2-2x-3| and -x+m exactly via sympy for candidate m
def count(m):
    pts = set()
    for s_ in sp.solve(X**2 - 2*X - 3 - (-X + m), X):
        if s_.is_real and (s_ <= -1 or s_ >= 3): pts.add(sp.nsimplify(s_))
    for s_ in sp.solve(-(X**2 - 2*X - 3) - (-X + m), X):
        if s_.is_real and -1 <= s_ <= 3: pts.add(sp.nsimplify(s_))
    return len(pts)
ms = [sp.Rational(k, 4) for k in range(-20, 41) if count(sp.Rational(k, 4)) == 3]
# make sure no other m gives 3: the count is constant between the critical values -1, 3, 21/4
for m in [-3, -0.5, 1, 2.9, 3.1, 5, 5.3, 8]: assert count(sp.nsimplify(m)) != 3
chkn('s3t22/try2', [sorted(float(m) for m in ms)])
chkp('s3t22/2a', tuple(float(v) for v in sp.solve([sp.Symbol('y') - 3*X - 4, sp.Symbol('y') - X], [X, sp.Symbol('y')]).values()))
# 2b: closest distance of each graph to O
d1 = mini(lambda x: math.hypot(x, x + 2), -5, 5); d2 = mini(lambda x: math.hypot(x, 1/x), 0.01, 10); d3 = mini(lambda x: math.hypot(x, x*x + 1), -3, 3)
has = [d <= 1 + 1e-9 for d in (d1, d2, d3)]; chk('s3t22/2b', 0 if has == [False, False, True] else 1)
chkn('s3t22/2c', [max(m for m in np.linspace(0, 2, 200001) if abs(m)/math.sqrt(1.25) <= 1 + 1e-12)], tol=1e-5)
# master 3: perfect triangle <-> some median = half its side
def perfect(p):
    P_, E, C = (p, 0), (0, 1), (4, 3); pts = [P_, E, C]; best = 9
    for i in range(3):
        U, V, W = pts[i], pts[(i+1) % 3], pts[(i+2) % 3]; M = ((V[0]+W[0])/2, (V[1]+W[1])/2); best = min(best, abs(math.dist(U, M) - math.dist(V, W)/2))
    return best
def sgnmed(p, i):
    P_, E, C = (p, 0), (0, 1), (4, 3); pts = [P_, E, C]; U, V, W = pts[i], pts[(i+1) % 3], pts[(i+2) % 3]; M = ((V[0]+W[0])/2, (V[1]+W[1])/2); return math.dist(U, M) - math.dist(V, W)/2
r = sorted(set(round(x, 6) for i in range(3) for x in roots_of(lambda p: sgnmed(p, i), 0, 4, 40001)))
chkn('s3t22/try3', [r])
def anti(p, which):
    A, P_, C = (0, 3), (p, 0), (4, 0); a = [ang(P_, A, C), ang(A, P_, C), ang(A, C, P_)]; i, j = which; return abs(a[i] - a[j]) - 90
r = sorted(set(round(x + 4, 6) for w in [(0, 1), (0, 2), (1, 2)] for x in roots_of(lambda p: anti(p, w), -3.999, 3.999, 80001)))
chkn('s3t22/3a', [r], tol=1e-5)
chkn('s3t22/a', [sorted(float(s_) for s_ in sp.solve(X**2 - 6 - X, X))])
chk('s3t22/w1', 0); assert (2**2 - 2)**2 - 6 == -2 and 2**2 - 2*(1 - 6) == 14
chk('s3t22/w2', 0)

# ---------- s3t23 ----------
def pos(t): return (0, 3 - t) if t <= 3 else ((t - 3, 0) if t <= 8 else (5, t - 8))
A, D_ = (0, 3), (5, 3)
r = sorted(set(round(x, 6) for f in (lambda t: math.dist(pos(t), A) - 5, lambda t: math.dist(pos(t), D_) - 5) for x in roots_of(f, 0.001, 10.999, 110001)))
chkn('s3t23/hook-try', [r])
chkn('s3t23/hook', [roots_of(lambda t: math.hypot(6, t - 6) - 10, 6, 16)[0]])
# master: isosceles BCQ, Q on x = 1
B, C = (3, 0), (0, 3); sols = set()
for f in (lambda q: math.dist((1, q), B) - math.dist((1, q), C), lambda q: math.dist((1, q), B) - math.dist(B, C), lambda q: math.dist((1, q), C) - math.dist(B, C)):
    for q in roots_of(f, -20, 20, 200001):
        if abs(q - 2) > 1e-6: sols.add(round(q, 6))
chkn('s3t23/try1', [len(sols)])
def POQ(t):
    P_ = (-(6 - 2*t), 0); Q = (t*math.cos(math.radians(60)), t*math.sin(math.radians(60))); O = (0, 0); return P_, O, Q
r = set()
for f in (lambda t: math.dist(*POQ(t)[:2]) - math.dist(*POQ(t)[1:]), lambda t: math.dist(POQ(t)[0], POQ(t)[2]) - math.dist(*POQ(t)[1:]), lambda t: math.dist(POQ(t)[0], POQ(t)[2]) - math.dist(*POQ(t)[:2])):
    for t in roots_of(f, 0.001, 20, 200001):
        if abs(t - 3) > 1e-4: r.add(round(t, 6))
chkn('s3t23/1a', [sorted(r)])
B, C = (-4, 4), (-1, 0); r = set()
for f in (lambda t: math.dist(C, (0, t)) - 5, lambda t: math.dist(B, (0, t)) - 5):
    for t in roots_of(f, 0.001, 20, 200001): r.add(round(t, 6))
chkn('s3t23/1b', [sorted(r)], tol=1e-5)
A, B = (4, 4), (6, 0); r = set()
for f in (lambda k: (0 - A[0])*(B[0] - A[0]) + (k - A[1])*(B[1] - A[1]), lambda k: (0 - B[0])*(A[0] - B[0]) + (k - B[1])*(A[1] - B[1]), lambda k: (A[0])*(B[0]) + (A[1] - k)*(B[1] - k)):
    for k in roots_of(f, -30, 30, 300001): r.add(round(k, 6))
chkn('s3t23/try2', [sorted(r)])
def AMN(t):
    A = (2, 2*math.sqrt(3)); B = (0, 0); C = (4, 0)
    N = (A[0] + (B[0]-A[0])*t/4, A[1] + (B[1]-A[1])*t/4); M = (C[0] + (A[0]-C[0])*t/4, C[1] + (A[1]-C[1])*t/4); return A, M, N
r = set()
for i in range(3):
    for t in roots_of(lambda t: [ang(AMN(t)[1], AMN(t)[0], AMN(t)[2]), ang(AMN(t)[0], AMN(t)[1], AMN(t)[2]), ang(AMN(t)[0], AMN(t)[2], AMN(t)[1])][i] - 90, 0.001, 3.999, 40001): r.add(round(t, 9))
chkn('s3t23/2a', [sorted(r)])
a_, b_ = sp.symbols('a b'); s = sp.solve([a_ + b_ - 3 - 0, 4*a_ + 2*b_ - 3 - 5], [a_, b_]); f = lambda x: float(s[a_])*x*x + float(s[b_])*x - 3
A = (min(roots_of(f, -10, 10)), 0); C = (2, 5); r = set()
for g_ in (lambda k: (C[0]-A[0])*(0 - A[0]) + (C[1]-A[1])*(k - A[1]), lambda k: (A[0]-C[0])*(0 - C[0]) + (A[1]-C[1])*(k - C[1])):
    for k in roots_of(g_, -30, 30, 300001): r.add(round(k, 6))
chkn('s3t23/2b', [sorted(r)])
def PCQ(t): return (8 - 2*t, t)
r = set()
for f in (lambda t: PCQ(t)[0]/PCQ(t)[1] - 8/6, lambda t: PCQ(t)[0]/PCQ(t)[1] - 6/8):
    for t in roots_of(f, 0.01, 3.99, 40001): r.add(round(t, 9))
chkn('s3t23/try3', [sorted(r)])
par = lambda x: 0.25*(x + 2)*(x - 6); assert abs(par(0) + 3) < 1e-12
r = set()
for f in (lambda x: x - 2*(-par(x)), lambda x: -par(x) - 2*x):
    for x in roots_of(f, 0.001, 5.999, 60001): r.add(round(x, 9))
chkn('s3t23/3a', [sorted(r)], tol=1e-6)
# parallelograms by brute force: M = (2, m), N on parabola, check the four points form a parallelogram in some order
par2 = lambda x: -x*x + 4*x + 5; A, C = (-1, 0), (0, 5); assert par2(-1) == 0 and par2(0) == 5
r = set()
for xn in range(-10, 11):
    N = (xn, par2(xn))
    for m in range(-40, 41):
        M = (2, m)
        for P1, P2, P3, P4 in ((A, C, M, N), (A, M, C, N), (A, C, N, M)):
            if abs(P1[0] + P3[0] - P2[0] - P4[0]) < 1e-9 and abs(P1[1] + P3[1] - P2[1] - P4[1]) < 1e-9 and tarea(P1, P2, P3) > 0: r.add(xn)
chkn('s3t23/try4', [sorted(r)])
A, B = (1, 6), (6, 1); assert abs(6/B[0] - B[1]) < 1e-12; C = (roots_of(lambda x: A[1] + (B[1]-A[1])/(B[0]-A[0])*(x - A[0]), 0, 20)[0], 0); O = (0, 0)
cands = [(A[0]+C[0]-O[0], A[1]+C[1]-O[1]), (O[0]+C[0]-A[0], O[1]+C[1]-A[1]), (O[0]+A[0]-C[0], O[1]+A[1]-C[1])]
chkp('s3t23/4a', [p for p in cands if p[0] > 0 and p[1] > 0][0])
# rhombus count: M on y-axis (search), N determined, check rhombus
C, E = (1, 3), (3, 1); Ns = set()
def isrh(P1, P2, P3, P4):
    s_ = [math.dist(P1, P2), math.dist(P2, P3), math.dist(P3, P4), math.dist(P4, P1)]
    return max(s_) - min(s_) < 1e-6 and abs(P1[0] + P3[0] - P2[0] - P4[0]) < 1e-6 and abs(P1[1] + P3[1] - P2[1] - P4[1]) < 1e-6 and tarea(P1, P2, P3) > 1e-6
for f, mk in ((lambda m: math.dist(C, (0, m)) - math.dist(C, E), None), (lambda m: math.dist(E, (0, m)) - math.dist(C, E), None), (lambda m: math.dist(C, (0, m)) - math.dist(E, (0, m)), None)):
    for m in roots_of(f, -20, 20, 400001):
        M = (0, m)
        for N in ((C[0]+E[0]-M[0], C[1]+E[1]-M[1]), (C[0]+M[0]-E[0], C[1]+M[1]-E[1]), (E[0]+M[0]-C[0], E[1]+M[1]-C[1])):
            for order in ((C, E, M, N), (C, M, E, N), (C, E, N, M)):
                if isrh(*order): Ns.add((round(N[0], 5), round(N[1], 5)))
chkn('s3t23/4b', [len(Ns)])
A, B = (4, 0), (0, 2); Ns = set()
def isrect(P1, P2, P3, P4):
    return abs(P1[0] + P3[0] - P2[0] - P4[0]) < 1e-6 and abs(P1[1] + P3[1] - P2[1] - P4[1]) < 1e-6 and abs(math.dist(P1, P3) - math.dist(P2, P4)) < 1e-6 and tarea(P1, P2, P3) > 1e-6
for M in [(v/100, 0) for v in range(-2000, 2001)] + [(0, v/100) for v in range(-2000, 2001)]:
    for N in ((A[0]+B[0]-M[0], A[1]+B[1]-M[1]), (A[0]+M[0]-B[0], A[1]+M[1]-B[1]), (B[0]+M[0]-A[0], B[1]+M[1]-A[1])):
        for order in ((A, B, M, N), (A, M, B, N), (A, B, N, M)):
            if isrect(*order): Ns.add((round(N[0], 5), round(N[1], 5)))
chk('s3t23/4c', 0 if Ns == {(4, 2), (3, -2), (-4, -6)} else 1)
chk('s3t23/w1', 0); chk('s3t23/w2', 0)
chkn('s3t23/a', [roots_of(lambda t: (0 - 2*t)*(8 - 2*t) + 6*t, 0.01, 3.99, 40001)[0]])

# ---------- s3t24 ----------
def overlap(L, W=12):
    B, D_ = (L, 0), (0, W); E = refl((L, W), B, D_); F = meet(D_, E, (0, 0), B); return math.dist(F, D_)
chkn('s3t24/hook-try', [overlap(20)]); chkn('s3t24/hook', [overlap(30, 21)])
A, B, C = (0, 0), (0, 3), (4, 0)
# E on AC with A folded onto BC along BE: reflection of A in BE lies on BC
e = roots_of(lambda e: (lambda R: R[1] - (3 - 0.75*R[0]))(refl(A, B, (e, 0))), 0.01, 3.99)[0]; E = (e, 0)
mid = ((B[0]+E[0])/2, (B[1]+E[1])/2); dirp = (-(E[1]-B[1]), E[0]-B[0]); N = meet(mid, (mid[0]+dirp[0], mid[1]+dirp[1]), B, C)
chkn('s3t24/try1', [math.dist(C, N)])
Bang, Cang = 20, 28  # any split with B + C = 48
A = (0, 0); B = (-1, 0); C_ = None
# triangle with angles 132 at A: place and fold
A = (0, 0); B = on(A, 5, 180 + 0); C = on(A, 5*math.sin(math.radians(Bang))/math.sin(math.radians(Cang)), 180 - 132 + 0)
# fold B to A: crease = perpendicular bisector of AB, meets BC at D
def pb(P1, P2, U, V):
    m = ((P1[0]+P2[0])/2, (P1[1]+P2[1])/2); d = (-(P2[1]-P1[1]), P2[0]-P1[0]); return meet(m, (m[0]+d[0], m[1]+d[1]), U, V)
Dp, Ep = pb(A, B, B, C), pb(A, C, B, C); assert abs(ang(B, A, C) - 132) < 1e-6
chkn('s3t24/1a', [ang(Dp, A, Ep)])
A, C, B = (0, 6), (0, 0), (8, 0); Bp = (0, 3)
E = pb(B, Bp, C, B); chkn('s3t24/1b', [math.dist(B, E)])
A = (0, 0); B = (2, 0); Dm = (1, 0); d = (math.cos(math.radians(22)), math.sin(math.radians(22)))
Ap = (1.5, math.sqrt(3)/2); assert abs(math.dist(Ap, Dm) - 1) < 1e-12 and abs(math.dist(Ap, B) - 1) < 1e-12
s_ = (Ap[0]**2 + Ap[1]**2)/(2*(Ap[0]*d[0] + Ap[1]*d[1])); E = (s_*d[0], s_*d[1]); assert abs(math.dist(refl(A, Dm, E), Ap)) < 1e-9
chkn('s3t24/1c', [ang(Ap, E, (E[0] + d[0], E[1] + d[1]))])
def iso(e):
    A, B, C = (0, 6), (0, 0), (8, 0); E = (e, 0); t = e/6; F = (8, (8 - e)*t); Cp = refl(C, E, F); return math.dist(A, E), math.dist(E, Cp), math.dist(A, Cp)
r = set()
for f in (lambda e: iso(e)[0] - iso(e)[1], lambda e: iso(e)[0] - iso(e)[2]):
    for e in roots_of(f, 0.01, 7.99, 80001): r.add(round(e, 9))
chkn('s3t24/try2', [sorted(r)])
B, D_ = (10, 0), (0, 6); E = refl((10, 6), B, D_); F = meet(D_, E, (0, 0), B)
c = math.cos(math.radians(ang((0, 0), D_, F))); opts = [15/17, 8/17, 5/17, 8/15]; chk('s3t24/2a', [i for i, o in enumerate(opts) if abs(o - c) < 1e-9][0])
A, D_, N = (0, 10), (12, 10), (12, 5); Dp = refl(D_, A, N); E = meet(A, Dp, (0, 5), N); chkn('s3t24/2b', [math.dist(A, E)])
A, B, C, D_ = (0, 6), (0, 0), (8, 0), (8, 6)
f_ = roots_of(lambda f: (lambda H: math.dist(H, (B[0] + 0.8*4, B[1] + 0.6*4)))(refl(C, D_, (f, 0))) if False else math.dist(refl(C, D_, (f, 0)), (3.2, 2.4)), 0.01, 7.99) if False else None
# find F on BC with C reflected over DF landing on BD
f = min(np.linspace(0.01, 7.99, 79801), key=lambda f: abs((lambda H: H[1]*8 - H[0]*6)(refl(C, D_, (f, 0)))))
G = (0.8*6, 0.6*6); H = refl(C, D_, (f, 0)); e_ = min(np.linspace(0.01, 7.99, 79801), key=lambda e: abs((lambda P: P[1]*8 - P[0]*6)(refl(A, B, (e, 6)))))
Eg = (e_, 6); Gr = refl(A, B, Eg)
truths = {'GF ⊥ BC': abs(G[0] - f) < 1e-3, 'BD = 10': math.dist(B, D_) == 10, 'HG = 2': abs(math.dist(H, Gr) - 2) < 1e-3,
          'EG ∥ FH': abs((Gr[0]-Eg[0])*(H[1]-0) - (Gr[1]-Eg[1])*(H[0]-f)) < 1e-2}
chk('s3t24/2c', [i for i, k in enumerate(truths) if not truths[k]][0])
# arc fold master: r chosen so AB = 6√2 and BC = 3 with C on the folded arc and on line AO
def arcfold(r):
    O = (0, 0); A = (-r, 0); D_ = (r, 0)
    # B on circle with AB = 6√2
    x = (72 - 2*r*r)/(-2*r) * -1  # from |B-A|^2 = 72 and |B|=r: (x+r)^2 + y^2 = 72, x^2+y^2=r^2 -> 2rx + r^2 = 72 - r^2
    x = (72 - 2*r*r)/(2*r); y = -math.sqrt(max(r*r - x*x, 0)); B = (x, y)
    Q = refl(O, A, B)  # centre of folded circle
    # C on line AD (y = 0), on circle Q, other than A
    cx = 2*Q[0] - A[0] if abs(Q[1]) < 1e-12 else None
    # solve (cx - Q0)^2 + Q1^2 = r^2 -> cx = Q0 ± sqrt(r^2 - Q1^2)
    roots = [Q[0] + s*math.sqrt(r*r - Q[1]**2) for s in (1, -1)]; Cx = max(roots, key=lambda v: abs(v - A[0])); return math.dist(B, (Cx, 0)) - 3, Cx + r
r0 = roots_of(lambda r: arcfold(r)[0], math.sqrt(18) + 1e-6, 30)[0]; chkn('s3t24/try3', [arcfold(r0)[1]], tol=1e-6)
# 3a: angle ABC = 30, folded arc BC meets AB at D with DB = 14, AD = 8
B = (0, 0); A = (22, 0); Dd = (14, 0)
# C with angle ABC = 30: C = t*(cos30, sin30); circle through A, B, C; folded circle (reflect centre across BC) must pass through D
def g3(t):
    C = (t*math.cos(math.radians(30)), t*math.sin(math.radians(30))); O = circum(A, B, C); Q = refl(O, B, C); return math.dist(Q, Dd) - math.dist(Q, B), C
t0 = roots_of(lambda t: g3(t)[0], 1, 40, 4001)[0]; bc = math.dist(B, g3(t0)[1]); opts = [12*math.sqrt(3), 10*math.sqrt(3), 6*math.sqrt(3), 5*math.sqrt(3)]
chk('s3t24/3a', [i for i, o in enumerate(opts) if abs(o - bc) < 1e-5][0])
chk('s3t24/w1', 0); chk('s3t24/w2', 0)
# exam: parallelogram, AB = 5, angle B = 60, fold B onto AD
B = (0, 0); A = (5*math.cos(math.radians(60)), 5*math.sin(math.radians(60)))
e = roots_of(lambda e: refl(B, A, (e, 0))[1] - A[1], 0.1, 20)[0]; Bp = refl(B, A, (e, 0)); chkn('s3t24/a', [math.dist(B, Bp)])

# ---------- s3t25 ----------
chkn('s3t25/hook-try', [min(np.linspace(0, 8, 80001), key=lambda p: math.hypot(p, 3) + math.hypot(8 - p, 1))], tol=1e-3)
chkn('s3t25/hook', [round(mini(lambda p: math.hypot(p, 3) + math.hypot(8 - p, 1), 0, 8), 1)])
s3 = math.sqrt(3); A, B, C = (0, 0), (12, 0), (18, 6*s3)
chkn('s3t25/try1', [mini(lambda t: (lambda E: math.dist(B, E) + 0.5*math.dist(C, E))((A[0] + (C[0]-A[0])*t, A[1] + (C[1]-A[1])*t)), 0, 1)], tol=1e-4)
A, C = (0, math.sqrt(400 - 64) * 0 + 0), None
# 1a: AB = AC = 20, BD ⊥ AC, CD = 8
A = (0, 0); C = (20, 0); D_ = (12, 0); B = (12, math.sqrt(400 - 144))
m = mini(lambda t: (lambda P: 0.6*math.dist(B, P) + math.dist(C, P))((B[0], B[1]*(1 - t))), 0, 1)
opts = [16, 12, 8*math.sqrt(5), 10*s3]; chk('s3t25/1a', [i for i, o in enumerate(opts) if abs(o - m) < 1e-4][0])
A, B, C, D_ = (0, 3), (0, 0), (3*s3, 0), (3*s3, 3)
chkn('s3t25/1b', [mini(lambda t: (lambda P: math.dist(P, A) + 2*math.dist(P, D_))((A[0] + (C[0]-A[0])*t, A[1] + (C[1]-A[1])*t)), 0, 1)], tol=1e-4)
C, A, B = (0, 0), (0, 9), (3*math.sqrt(2), 0)
chkn('s3t25/try2', [mini(lambda a: (lambda P: math.dist(A, P)/3 + math.dist(B, P))(on(C, 3, math.degrees(a))), 0, 2*math.pi)], tol=1e-6)
B, C, D_ = (0, 0), (4, 0), (4, 4)
chkn('s3t25/2a', [mini(lambda a: (lambda P: math.dist(D_, P) + math.dist(C, P)/2)(on(B, 2, math.degrees(a))), 0, 2*math.pi)], tol=1e-6)
C, A, B = (0, 0), (0, 12), (5, 0)
chkn('s3t25/try3', [mini(lambda a: (lambda Dd: math.dist(C, ((B[0]+Dd[0])/2, (B[1]+Dd[1])/2)))(on(A, 3, math.degrees(a))), 0, 2*math.pi)], tol=1e-6)
# 3a: fold PBE; minimise CF over P on BC, report BP
A, B, C = (0, 10), (0, 0), (12, 0); E = (0, 5)
bp = min(np.linspace(0.001, 12, 120001), key=lambda p: math.dist(C, refl(B, E, (p, 0)))); chkn('s3t25/3a', [bp], tol=1e-3)
# 3b: P inside rectangle with angle PBC = angle PAB: search grid
A, B, C = (0, 0), (8, 0), (8, 6); best = 99
for x in np.linspace(0.01, 7.99, 800):
    for y in np.linspace(0.01, 5.99, 600):
        P_ = (x, y)
        if abs(ang(P_, B, C) - ang(P_, A, B)) < 0.05: best = min(best, math.dist(P_, C))
opts = [2*math.sqrt(13) - 4, 6, math.sqrt(73) - 3, 4*math.sqrt(13) - 4]; chk('s3t25/3b', [i for i, o in enumerate(opts) if abs(o - best) < 0.02][0])
chk('s3t25/w1', 0); chk('s3t25/w2', 0)
# exam: angle A = 60, height 4: minimise area over the split of the 60° angle
def area(a):  # angle between AD and AB = a (deg), AD vertical length 4
    return 0.5*4*(4*math.tan(math.radians(a)) + 4*math.tan(math.radians(60 - a)))
chkn('s3t25/a', [mini(area, 0.01, 59.99)], tol=1e-6)
done(['s3t21', 's3t22', 's3t23', 's3t24', 's3t25'])
