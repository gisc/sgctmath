# Independent checks for S3 Chapter 3 (s3t08–s3t10, s3M1): inverse proportion graphs.
from common import *
import random
a, b, c, k, m, n, p, q, s, x, y, R_ = sp.symbols('a b c k m n p q s x y R', real=True)
Rt = sp.Rational
random.seed(3)
def sol_set(rel, v=x):
    if isinstance(rel, sp.And): return sp.Intersection(*[sol_set(r, v) for r in rel.args])
    return sp.solve_univariate_inequality(rel, v, relational=False)
sg = lambda v: (v > 0) - (v < 0)
def tri_area(P1, P2, P3):
    return abs((P2[0] - P1[0])*(P3[1] - P1[1]) - (P3[0] - P1[0])*(P2[1] - P1[1])) / 2

# ---------- s3t08 ----------
chk('s3t08/hook-try', [min(nn for nn in range(1, 200) if Rt(120, nn) <= 4)])
chk('s3t08/hook', 0)   # description check: decreasing, convex, positive
assert all(Rt(120, v) > Rt(120, v + 1) > 0 for v in range(1, 200)) and Rt(120, 4) - Rt(120, 8) > Rt(120, 32) - Rt(120, 36)
# master: k>0 (I, III); parabola down (a<0), axis right (b>0) -> gradient ab<0, intercept k>0: falls
kk, aa, bb = 2, -1, 2
chk('s3t08/try1', [['falls', 'goes down', 'slopes down', 'is falling']]); assert aa*bb < 0 and kk > 0
# 1a: options (k, A, C) for y = A x^2 + C vs y = k x^2 - k ; y = k/x
opts = [(-1.5, 1, 1), (1.5, 1, 1), (1.5, -1, -1), (-1.5, -1, 1.5)]
chk('s3t08/1a', [i for i, (k1, A, C) in enumerate(opts) if sg(A) == sg(k1) and sg(C) == -sg(k1)][0])
opts = [(1.5, -1, 1), (1.5, 1, 1), (1.5, 1, -1), (-1.5, -1, -1)]   # y = k/x ; line m x + c must be k x - k
chk('s3t08/1b', [i for i, (k1, mm, cc) in enumerate(opts) if sg(mm) == sg(k1) and sg(cc) == -sg(k1)][0])
cond = sp.And(-2*n + 4 > 0, -(n - 1)/2 > 0, n + 1 > 0)
chk_ineq('s3t08/1c', sol_set(cond, n))
f = 3/(x - 1) - 2
sset = sol_set(f > -3); chk('s3t08/try2', [sset.args[0].end, sset.args[1].start])
g = -4/(x - 1)
assert all(sp.simplify(g.subs(x, 1 + d) + g.subs(x, 1 - d)) == 0 for d in (Rt(1, 2), 2, 5)); chk('s3t08/2a', [1, 0])
h = -12/(x**2 + 2); mn = min(h.subs(x, Rt(i, 10)) for i in range(-50, 51))
chk('s3t08/2b', [h.subs(x, 0), mn])
sset = sol_set(-4/(x - 1) + 2 >= -2); chk('s3t08/2c', [sset.args[0].end, sset.args[1].start])
I = 12/(R_ + 2)
chk('s3t08/try3', [sp.solve(I - 3, R_)[0], I.subs(R_, 6)])
chk('s3t08/3a', [Rt(12, 16)*60, 12])
chk('s3t08/3b', [sol_set(sp.And(I >= 6 - R_, R_ > 0), R_).start])
chk('s3t08/a', [2*(-3)])
chk('s3t08/b', 1)   # k=-6 <0: II and IV
chk_ineq('s3t08/c', sol_set(m - 2 < 0, m))
chk('s3t08/w1', 0); assert (-6/x).subs(x, -1) == 6 and (-6/x).subs(x, 1) == -6
data = {8: 1.5, 10: 1.3, 12: 1, 15: 0.8}
chk('s3t08/w2', [i for i, (sp_, tt) in enumerate(data.items()) if abs(sp_*tt - 12) > 1e-9][0])
# d: parabola up (a>0), c<0, vertex right -> b<0: line rising, crosses below; hyperbola c<0 II/IV
opts = [(-1.5, 1, -1), (-1.5, 1, 1), (1.5, -1, -1), (1.5, 1, -1)]   # (c, a, b)
chk('s3t08/d', [i for i, (cc, aa_, bb_) in enumerate(opts) if cc < 0 and aa_ > 0 and bb_ < 0][0])
sset = sol_set(6/x > x + 1); chk('s3t08/e', [sset.args[0].end, sset.args[1].end])

# ---------- s3t09 ----------
chk('s3t09/hook-try', [Rt(12, 5)])
chk('s3t09/hook', [Rt(1, 2)*10])
for xa in (Rt(1, 3), 1, 2, 5):
    A = (xa, 2/xa); B = (-6/A[1], A[1])
    for xc in (-1, -3, -10):
        assert tri_area(A, B, (xc, 0)) == 4
chk('s3t09/try1', [4])
for xa in (1, 2, 3):
    k1 = xa*3; k2 = xa*(-1)
    assert Rt(k1, k2) == -3
chk('s3t09/1a', 2)
for av in (1, 2, Rt(7, 3)):
    av = sp.S(av); A = (av, 16/av); C = (A[0]/2, A[1]/2); B = (16/C[1], C[1]); D = (0, C[1])
    assert tri_area(A, B, D) == 8
chk('s3t09/1b', [8])
for hgt in (1, 2, 5):
    k1, k2 = 2, 8   # area = (k2-k1)/2
    A = (k1/sp.S(hgt), hgt); B = (k2/sp.S(hgt), hgt); assert tri_area(A, B, (0, 0)) == Rt(k2 - k1, 2)
sol = sp.solve(Rt(1, 2)*k - 3, k); chk('s3t09/1c', sol)
# type 2 master: B(4a, b), D(a, b), M(2a, b/2), k = ab ; area ODM = 3
A_, B_ = sp.symbols('A B', positive=True)
area = tri_area((0, 0), (A_, B_), (2*A_, B_/2))
kval = sp.solve(sp.Eq(area.subs(B_, k/A_), 3), k); chk('s3t09/try2', kval)
for av in (1, 2, 3):
    av = sp.S(av); A = (av, 12/av); E = (A[0]/2, A[1]/2); B = (12/E[1], E[1]); assert tri_area(A, E, B) == Rt(9, 2)
chk('s3t09/2a', [Rt(9, 2)])
bsol = sp.solve(sp.Eq(((A_ + b)/2)*(k/(2*A_)), k), b)[0]; assert sp.simplify(bsol - 3*A_) == 0
chk('s3t09/2b', sp.solve(Rt(1, 2)*3*A_*(k/A_) - 9, k))
chk('s3t09/a', [Rt(6, 2)])
A = (2, 2); Bp = (-2, -2); Cp = (2, -2); chk('s3t09/b', [tri_area(A, Bp, Cp)])
chk('s3t09/w1', 0)
seen.add('s3t09/w2'); assert tri_area((0, 0), (2, 0), (2, 5)) == 5 and tri_area((0, 0), (-2, 0), (-2, 5)) == 5
pv = sp.solve(sp.Eq(p*q, ((3 + p)/2)*(q/2)), p)[0]; qv = [v for v in sp.solve(pv**2 + q**2 - 9, q) if v > 0][0]
chk('s3t09/c', [str(sp.nsimplify(pv*qv)).replace('sqrt(2)', '√2').replace('*', '')])
poly = lambda P: abs(sum(P[i][0]*P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0]*P[i][1] for i in range(len(P)))) / 2
av = sp.Symbol('av', positive=True)
quad = poly([(av, k/av), (0, 0), (2*av, k/(2*av)), (2*av, k/av)])
chk('s3t09/d', sp.solve(sp.simplify(quad.subs(k, sp.Symbol('kk', positive=True))) - 6, sp.Symbol('kk', positive=True)))

# ---------- s3t10 ----------
chk('s3t10/hook-try', [min(nn for nn in range(1, 200) if Rt(360, nn) < 15)])
chk('s3t10/hook', [min(nn for nn in range(1, 200) if Rt(420, nn) < 15)])
nv = [v for v in sp.solve(n**2 + 2*n, n) if v != 0][0]; kv = nv**2
line = sp.interpolate([(1, 4), (nv, -2)], x)
sset = sol_set(kv/x >= line)
chk('s3t10/try1', [sset.args[0].end, sset.args[1].end]); assert sset.args[1].start == 0
k1, k2 = -2, -2
S = sol_set(k1*x < k2/x); assert S == sp.Union(sp.Interval.open(-1, 0), sp.Interval.open(1, sp.oo))
chk('s3t10/1a', 2)
kv = 2; mv = kv / -1; line = sp.interpolate([(-1, mv), (2, 1)], x)
sset = sol_set(kv/x > line); chk('s3t10/1b', [sset.args[0].end, sset.args[1].end])
ok = [mm for mm in range(-20, 21) if mm != 0 and all(sp.Rational(mm)/xv > 2*xv - 1 for xv in [-1 - Rt(i, 4) for i in range(0, 200)])]
chk('s3t10/1c', [max(ok)])
# 2: triangle C(1,2), A(4,2), B(1,5): range of xy over the triangle
pts = []
for i in range(0, 61):
    for j in range(0, 61 - i):
        u, v = Rt(i, 60), Rt(j, 60)
        X0, Y0 = 1 + 3*u, 2 + 3*v
        pts.append(X0*Y0)
chk_ineq('s3t10/try2', sp.Interval(min(pts), max(pts)))
# 2a: segment (1,4)-(4,1): k with two intersections
xs = [1 + Rt(3*i, 600) for i in range(601)]
def hits(kv): return sum(1 for i in range(len(xs) - 1) if (xs[i]*(5 - xs[i]) - kv)*(xs[i + 1]*(5 - xs[i + 1]) - kv) < 0) + sum(1 for v in xs if v*(5 - v) == kv)
assert hits(4) == 2 and hits(Rt(25, 4)) == 1 and hits(6) == 2 and hits(Rt(39, 10)) == 0
chk_ineq('s3t10/2a', sp.Interval.Ropen(4, Rt(25, 4)))
sset = sol_set(b**2 - 4 > 0, b); chk('s3t10/2b', [sset.args[0].end, sset.args[1].start])
vals = []
for i in range(0, 41):
    for j in range(0, 41 - i):
        u, v = Rt(i, 40), Rt(j, 40)
        X0, Y0 = -4 - 2*u + 0*v, 2 + 2*v
        vals.append(X0*Y0)
chk('s3t10/2c', [len([kk for kk in range(-30, 0) if min(vals) <= kk <= max(vals)])])
kv = 6
assert all(kv/xv < -2 for xv in [Rt(-299, 100), -2, -1, Rt(-1, 10)]) and all(kv/xv > 0 for xv in [Rt(1, 10), 1, 100])
chk('s3t10/a', 3)
corners = [2*1, 6*1, 6*2, 2*2]
chk('s3t10/b', [i for i, v in enumerate([4, float(sp.sqrt(10)), 2.2, 1]) if not (min(corners) <= v <= max(corners))][0])
mv = -1*-2; nn = Rt(mv, 2); line = sp.interpolate([(-1, -2), (2, nn)], x)
sset = sol_set(line > mv/x)
chk('s3t10/c', 3 if sset == sp.Union(sp.Interval.open(-1, 0), sp.Interval.open(2, sp.oo)) else -1)
wrong = sol_set(x**2 + x - 6 < 0); right = sol_set(6/x > x + 1)
assert wrong != right and right == sp.Union(sp.Interval.open(-sp.oo, -3), sp.Interval.open(0, 2))
chk('s3t10/w1', [0, 1, 2]); chk('s3t10/w2', [0, 1, 2])
k1 = -6*1; av = k1 / 6; line = sp.interpolate([(av, 6), (-6, 1)], x)
C = (-4, line.subs(x, -4)); D = (k1 / C[1], C[1])
chk('s3t10/d', [tri_area((-6, 1), (0, 0), D)])
mv = sp.solve(Rt(1, 2)*1*m - 2, m)[0]; kv = -1*mv; bv = mv + 1
cs = sp.solve(sp.discriminant(x**2 + c*x - kv, x), c)
chk('s3t10/e', [set(bv - cv for cv in cs)])

# ---------- s3M1 ----------
nv = sp.solve(1*n - 2*(n - 2), n)[0]; assert nv == 4
bv = [v for v in sp.solve(3*b - (3 + b/2)*(b/2), b) if v > 0][0]; assert 3*bv == 18
sv = sp.solve(s - 3 - s/4, s)[0]; chk('s3M1/1a', [i for i, o in enumerate([2, 3, 4, 8]) if o == sv*(sv - 3)][0])
av = sp.Symbol('av', negative=True)
area = tri_area((av, k/av), (3*av, k/(3*av)), (0, 0))
ks = [v for v in sp.solve(area.subs(k, -sp.Symbol('K', positive=True)) - 4, sp.Symbol('K', positive=True))]
chk('s3M1/1b', [i for i, o in enumerate([-12, -9, -6, -3]) if o == -ks[0]][0])
# parallelogram master
qv = sp.solve(p*q - (p + 1)*(q - 2), q)[0]; pv = sp.solve(4*p + 4 - 12, p)[0]; assert pv*qv.subs(p, pv) == 12
aa = [v for v in sp.solve((-1 - a)*(a - 1) + a, a) if v > 1][0]
A = sp.Matrix([-1, aa]); B = sp.Matrix([-1 - aa, aa - 1]); O = sp.Matrix([0, 0])
assert sp.simplify((O - A).dot(B - A)) == 0 and sp.simplify((O - A).norm() - (B - A).norm()) == 0 and sp.simplify(B[0]*B[1] - A[0]*A[1]) == 0
chk('s3M1/2a', [str(-aa).replace('sqrt(5)', '√5').replace(' ', '')])
nv = sp.solve(n - 3*(n - 4), n)[0]; chk('s3M1/a', [1*nv])
av = sp.solve(6*a - 2*(a + 3), a)[0]; chk('s3M1/b', [av, 6*av])
W, H, e = sp.symbols('W H e', positive=True)
kv = (W/2*H).subs(H, 12/W); ev = sp.solve(W*e - kv, e)[0]
chk('s3M1/c', [sp.simplify(kv), sp.simplify(ev/(12/W))])
done(['s3t08', 's3t09', 's3t10', 's3M1'])
