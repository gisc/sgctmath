# Independent checks for S3 Chapter 2 (s3t04–s3t07, s3E1): quadratic functions.
from common import *
import random
a, b, c, k, m, n, t, x, y, h = sp.symbols('a b c k m n t x y h', real=True)
R = sp.Rational
random.seed(2)
def vertex(e, v=x):
    e = sp.expand(e); A, B = e.coeff(v, 2), e.coeff(v, 1)
    xv = -B / (2*A); return xv, e.subs(v, xv)
def sol_set(rel, v=x): return sp.solve_univariate_inequality(rel, v, relational=False)
def truth(stmts, samples):
    """indices of statements true for every sample (a, b, c)"""
    return [i for i, s in enumerate(stmts) if all(s(*p) for p in samples)]

# ---------- s3t04 reading quadratic graphs ----------
f = -R(1, 4)*x**2 + 2*x + 1            # launcher arc: c = 1, top 4 m in front, a = -1/4
assert vertex(f)[0] == 4
chk('s3t04/hook-try', [[r for r in real_roots(f - 1, x) if r != 0][0]])
A_, B_, C_ = -R(1, 4), 2, 1
chk('s3t04/hook', [i for i, s in enumerate([(1, 1, 1), (-1, 1, 1), (-1, -1, 1), (-1, 1, -1)]) if s == (sp.sign(A_), sp.sign(B_), sp.sign(C_))][0])
# Type 1 master: graph of -x^2+2x+3
aa, bb, cc = -1, 2, 3
S = [aa*bb*cc < 0, 2*aa + bb == 0, 9*aa + 3*bb + cc > 0, bb**2 - 4*aa*cc > 0,
     all(aa + bb >= mv*(aa*mv + bb) for mv in [R(i, 10) for i in range(-100, 101)])]
chk('s3t04/try1', [set(i + 1 for i, s in enumerate(S) if s)])
# 1a: opens up, axis -1, through (1,0): b = 2a, c = -3a
smp = [(av, 2*av, -3*av) for av in (R(1, 3), 1, 5)]
chk('s3t04/1a', truth([lambda a, b, c: b*b > 4*a*c, lambda a, b, c: a*b*c > 0, lambda a, b, c: 2*a - b == 0,
                       lambda a, b, c: a - b + c < 0, lambda a, b, c: 3*a + c > 0], smp))
# 1b: roots r1 in (-1,0), r2 in (1,2), c > 0 (so a < 0)
smp = []
for _ in range(500):
    r1, r2, av = random.uniform(-0.99, -0.01), random.uniform(1.01, 1.99), -random.uniform(0.1, 5)
    smp.append((av, -av*(r1 + r2), av*r1*r2))
chk('s3t04/1b', truth([lambda a, b, c: (a + c)**2 < b*b, lambda a, b, c: 4*a + 2*b + c > 0, lambda a, b, c: c > 0, lambda a, b, c: b < 0], smp))
# Type 2: consistency = signs of line slope/intercept match the parabola's coefficients
pics = {'A': (.5, 1, .5, 1), 'B': (.5, 1, .5, -1), 'C': (.5, 1, -.6, 1), 'D': (-.5, 1, -.6, -1)}   # (A, B, M, K): y = Ax^2+Bx, y = Mx+K
sg = lambda v: (v > 0) - (v < 0)
chk('s3t04/try2', [[p for p, (A, B, M, K) in pics.items() if sg(A) == sg(M) and sg(B) == sg(K)][0]])
opts = [[0.8, 0.8, -0.8], [0.8, -0.8, 0.8], [-0.8, 0.8, -0.8], [-0.8, -0.6, -0.6]]   # y = k1 x ; y = A x^2 + C, need A ~ k, C ~ -k
chk('s3t04/2a', [i for i, (k1, A, C) in enumerate(opts) if sg(A) == sg(k1) and sg(C) == -sg(k1)][0])
opts = [[0.6, 1, 0.6, 1], [0.6, -1, -0.6, -1], [0.6, 1, 0.6, -1], [-0.6, -1, -0.6, 1]]  # line slope m1, intercept k1 ; a2 (x + c2)^2
chk('s3t04/2b', [i for i, (m1, k1, a2, c2) in enumerate(opts) if sg(m1) == sg(a2) and sg(k1) == sg(c2)][0])
xv, yv = vertex(2*x**2 - 8*x + 3); chk('s3t04/a', [xv, yv])
opts = [(1, -3, 1.25), (1, 3, 1.25), (1, -2, 1), (-1, 3, -1.25)]
fits = lambda A, B, C: A == 1 and B < -2 and abs(C - (B/2)**2 + 1) < 1e-12
chk('s3t04/b', [i for i, o in enumerate(opts) if fits(*o)][0])
# c: picture -x^2+3x+1 (axis 1.5, y(-1) < 0); expression with the absolute values
A, B, C = -1, 3, 1
val = abs(A - B + C) + abs(2*A + B)
e = P('a+2b-c'); chk('s3t04/c', ['a+2b-c']); assert e.subs({'a': A, 'b': B, 'c': C}) == val
# check the simplification holds for other parabolas with axis 1.5, a<0, y(-1)<0
for av in (-0.3, -2, -5):
    for cv in (-1, 0.5, 2, 3.9):
        bv = -3*av
        if av - bv + cv < 0: assert abs(abs(av - bv + cv) + abs(2*av + bv) - (av + 2*bv - cv)) < 1e-9
chk('s3t04/w1', 1)   # top on the left with a<0 means -b/2a<0, b<0: right answer, wrong reason (option 1)
ys = {-1: 5, 0: 0, 1: -3, 2: -4, 3: -3}
coef = sp.solve([A*xx**2 + B*xx + C - yy for xx, yy in list(ys.items())[:3] for A, B, C in [(a, b, c)]], [a, b, c])
fq = coef[a]*x**2 + coef[b]*x + coef[c]
assert all(fq.subs(x, xx) == yy for xx, yy in ys.items())
chk('s3t04/w2', [vertex(fq)[0], [r for r in real_roots(fq - 5, x) if r != -1][0]])
fq = sp.symbols('A')*(x + 1)**2 + 3; Av = sp.solve(fq.subs(x, -4), sp.symbols('A'))[0]; fq = fq.subs(sp.symbols('A'), Av)
chk('s3t04/d', [[r for r in real_roots(fq, x) if r != -4][0], len(real_roots(fq - 3, x))])
chk_ineq('s3t04/e', sol_set(sp.And(-3*a > 2, -3*a < 3), a) if False else sp.Interval.open(-1, -R(2, 3)))
assert sp.Interval.open(-1, -R(2, 3)) == sp.Intersection(sol_set(-3*a > 2, a), sol_set(-3*a < 3, a))

# ---------- s3t05 graphs, equations, inequalities ----------
H = 20*t - 5*t**2
iv = sol_set(H > 15, t); chk('s3t05/hook-try', [iv.end - iv.start])
assert sp.expand((H - 15)/-5) == t**2 - 4*t + 3
chk('s3t05/hook', real_roots(H - R(75, 4), t))
ms = set()
for mv in range(-20, 21):
    e = (mv - 2)*x**2 - 4*x + mv + 1
    if len(real_roots(e, x)) == 1: ms.add(mv)
chk('s3t05/try1', [ms])
chk_ineq('s3t05/1a', sol_set(sp.discriminant(x**2 - 2*x + m - 1, x) > 0, m))
bc = sp.solve([R(1, 2)*4 - (-2*b + c), R(1, 2)*16 - (4*b + c)], [b, c])
chk('s3t05/1b', [set(real_roots(x**2/2 - bc[b]*x - bc[c], x))])
yv = lambda v: v*v - 2*v - 1
r = min((abs(yv(R(i, 10))), R(i, 10)) for i in range(20, 30))[1]
assert r == R(24, 10) and abs(float(1 + sp.sqrt(2)) - 2.4) < .05 and abs(float(1 - sp.sqrt(2)) + 0.4) < .05
chk('s3t05/1c', 0)
sset = sol_set(x**2 - x - 6 < 0); chk('s3t05/try2', [sset.start, sset.end])
chk_ineq('s3t05/2a', sol_set(6 + x - x**2 >= 0))
sset = sol_set((x - 1)*(x + 4) > 0); chk('s3t05/2b', [sset.args[0].end, sset.args[1].start])
chk('s3t05/2c', 1 if sol_set(-2*x**2 + 5*x - 4 > 0) == sp.EmptySet else 0)
chk_ineq('s3t05/2d', sol_set(R(1, 3)*x**2 - R(8, 3)*x + 5 <= 0))
sset = sol_set(x**2 - 2*x - 1 > x + 3); chk('s3t05/try3', [sset.args[0].end, sset.args[1].start])
assert real_roots(x**2 - 2*x - 1 - (x + 3), x) == [-1, 4]
chk_ineq('s3t05/3a', sol_set(-x**2 + 2*x + 3 >= x + 1))
# 3b: picture parabola x^2-2x-3 through A(3,0), B(0,-3) on line y=x-3
pa = x**2 - 2*x - 3; assert pa.subs(x, 3) == 0 and pa.subs(x, 0) == -3
A, B, C = 1, -2, -3
chk_ineq('s3t05/3b', sol_set(A*x**2 + (B - 1)*x + C + 3 < 0))
def minval(tv, lo=0, hi=3):
    g = x**2 - 2*tv*x + 3; cand = [lo, hi] + ([tv] if lo <= tv <= hi else [])
    return min(g.subs(x, cc) for cc in cand)
ts = [tv for tv in [R(i, 6) for i in range(-60, 61)] if minval(tv) == -1]
chk('s3t05/try4', ts)
av = [v for v in range(1, 50) if max((x**2 - 4*x + 1).subs(x, cc) for cc in [0, v] + ([2] if v >= 2 else [])) == 13]
chk('s3t05/4a', av)
def maxval(mv):
    g = -(x - 2)**2; cand = [mv, mv + 1] + ([2] if mv <= 2 <= mv + 1 else [])
    return max(g.subs(x, cc) for cc in cand)
chk('s3t05/4b', [set(mv for mv in [R(i, 2) for i in range(-40, 41)] if maxval(mv) == -9)])
chk_ineq('s3t05/a', sol_set(x**2 - 4*x + 3 < 0))
chk('s3t05/b', [len(real_roots(2*x**2 - 3*x + 2, x))])
# c: k values with a solution in (-1, 3): range of x^2-x-2 on the open interval
g = x**2 - x - 2
img = sp.Union(sp.Interval(g.subs(x, R(1, 2)), g.subs(x, -1)), sp.Interval.Ropen(g.subs(x, R(1, 2)), g.subs(x, 3)))
chk_ineq('s3t05/c', img)
chk('s3t05/w1', [0, 1])
seen.add('s3t05/w2'); assert sp.expand((x + 2)*(x - 5)) == x**2 - 3*x - 10 and sol_set(x**2 - 3*x - 10 >= 0) == sp.Union(sp.Interval(-sp.oo, -2), sp.Interval(5, sp.oo))
bv = sp.solve(1 + b - 3, b)[0]; assert 9 - 3*bv == 3
chk_ineq('s3t05/d', sol_set(x**2 + bv*x < 3))
ts = [tv for tv in sp.solve(3 - t**2 + 2, t) if tv > 0 and tv <= 3] + [tv for tv in sp.solve(12 - 6*t + 2, t) if tv > 3]
chk('s3t05/e', [str(ts[0]).replace('sqrt(5)', '√5')]); assert ts == [sp.sqrt(5)]

# ---------- s3t06 moving and reflecting ----------
J = -R(1, 2)*x**2 + 4*x
J2 = J.subs(x, x - 3) + 2
chk('s3t06/hook-try', list(vertex(J2)))
assert sp.expand(J2 - (-R(1, 2)*(x - 7)**2 + 10)) == 0 and J2.subs(x, 3) == 2
fl = sp.expand(-J); opts = [R(1, 2)*x**2 - 4*x, R(1, 2)*x**2 + 4*x, -R(1, 2)*x**2 - 4*x, -R(1, 2)*x**2 + 4*x - 8]
chk('s3t06/hook', [i for i, o in enumerate(opts) if sp.expand(o - fl) == 0][0])
chk('s3t06/try1', [str(sp.expand((2*x**2 + 8*x + 5).subs(x, x - 3) + 4))])
chk('s3t06/1a', [str(sp.expand(((x - 1)**2 + 2).subs(x, x + 2) - 3))])
v1, v2 = vertex(x**2 + 2*x - 1), vertex(x**2 - 4*x + 1); chk('s3t06/1b', [v2[0] - v1[0], -(v2[1] - v1[1])])
chk('s3t06/1c', [(-2*(x - 3)**2 - 1).subs(x, 0)])
e = x**2 + 2*x - 3
chk('s3t06/try2', [str(sp.expand(-e.subs(x, -x)))])
chk('s3t06/2a', [str(sp.expand((2*x**2 - 4*x + 1).subs(x, -x)))])
src, tgt = x**2 - 4*x + 3, -x**2 - 4*x - 3
moves = [sp.expand(-src), sp.expand(src.subs(x, -x)), sp.expand(-src.subs(x, -x))]
chk('s3t06/2b', [i for i, mv in enumerate(moves) if sp.expand(mv - tgt) == 0][0])
chk('s3t06/2c', [str(sp.expand((x**2 - 2*x - 3).subs(x, 6 - x)))])
def count(kv, ex=x**2 - 2*x - 3):
    if kv < 0: return 0
    return len(set(real_roots(ex - kv, x)) | set(real_roots(ex + kv, x))) if kv != 0 else len(real_roots(ex, x))
ks = [kv for kv in [R(i, 4) for i in range(-8, 40)] if count(kv) == 4]
assert min(ks) == R(1, 4) and max(ks) == R(15, 4) and count(0) == 2 and count(4) == 3
chk_ineq('s3t06/try3', sp.Interval.open(0, 4))
chk('s3t06/3a', [count(4)])
sols = sorted(set(real_roots(x**2 - 4*x - 3, x)) | set(real_roots(x**2 - 4*x + 3, x)))
chk('s3t06/3b', [len(sols), str(sols[-1]).replace('sqrt(7)', '√7').replace(' ', '')])
xv, yv = vertex(3*(x + 2)**2 - 5); chk('s3t06/a', [xv + 4, yv])
chk('s3t06/b', [str(sp.expand(-(x**2 + 3*x)))])
back = sp.expand((x**2 - 2*x + 1).subs(x, x + 2) + 3); chk('s3t06/c', [back.coeff(x, 1), back.coeff(x, 0)])
chk('s3t06/w1', 0)
s1 = sp.expand(-(src.subs(x, -x))); s2 = sp.expand(-(src)).subs(x, -x)
chk('s3t06/w2', 0 if sp.expand(s1 - s2) == 0 and sp.expand(s1 - tgt) == 0 else 1)
chk('s3t06/d', [set(hv for hv in real_roots((x**2 - 6*x + 8).subs(x, h).subs(h, x), x) if hv > 0)])
ex = x**2 - 2*x - 3
sols = sorted(set(r for r in real_roots(ex - (x + 1), x) if ex.subs(x, r) >= 0) | set(r for r in real_roots(-ex - (x + 1), x) if ex.subs(x, r) < 0))
chk('s3t06/e', [set(sols)])

# ---------- s3t07 real life ----------
rev = lambda p: p*(120 - 20*(p - 3))
chk('s3t07/hook-try', [max(rev(p) for p in range(3, 10))])
assert sp.expand((3 + n)*(120 - 20*n)) == 360 + 60*n - 20*n**2
nv = vertex((3 + n)*(120 - 20*n), n); assert nv == (R(3, 2), 405)
chk('s3t07/hook', [120 - 20*nv[0]])
best = max((xx*(36 - 3*xx), xx) for xx in [R(i, 10) for i in range(1, 120)])
chk('s3t07/try1', [best[1], best[0]])
chk('s3t07/1a', [max(xx*(60 - 3*xx)/2 for xx in [R(i, 10) for i in range(1, 200)])])
xs = [xx for xx in [R(i, 300) for i in range(1, 3600)] if 36 - 3*xx <= 10]
chk('s3t07/1b', [round(float(max(xx*(36 - 3*xx) for xx in xs)), 1)])
def best_price(base, step, cost, sold, d):
    return max(((base + step*k_ - cost)*(sold - d*k_), base + step*k_) for k_ in [R(i, 10) for i in range(-100, 400)] if sold - d*k_ >= 0)
pr = best_price(4, R(1, 2), 2, 300, 30); chk('s3t07/try2', [pr[1], pr[0]])
pr = best_price(4, R(1, 2), 2, 300, 50); chk('s3t07/2a', [pr[1], pr[0]])
pr = best_price(8, -1, 3, 40, -10); chk('s3t07/2b', [pr[1], pr[0]])
av = sp.solve(16*a + 6, a)[0]; arch = av*x**2 + 6
chk('s3t07/try3', [arch.subs(x, 2)])
chk('s3t07/3a', 0 if arch.subs(x, R(3, 2)) > R(42, 10) and abs(float(arch.subs(x, R(3, 2)) - R(42, 10)) - 0.96) < 0.01 else 1)
l = real_roots(arch - R(9, 2), x); chk('s3t07/3b', [l[1] - l[0]])
tun = 5 - sp.solve(25*a - 5, a)[0]*x**2; chk('s3t07/3c', [tun.subs(x, 2)])
av = sp.solve(a*R(25, 4) + R(13, 4) - 2, a)[0]; ball = av*(x - R(5, 2))**2 + R(13, 4)
assert sp.expand(ball) == -R(1, 5)*x**2 + x + 2
chk('s3t07/try4', [max(real_roots(ball - R(305, 100), x))])
chk('s3t07/4a', [ball.subs(x, 5)])
opts = [-R(1, 5)*(x - R(5, 2))**2 + R(13, 4), -R(1, 5)*x*(x - 5) + 2, -R(1, 5)*(x + R(5, 2))**2 + R(13, 4), R(1, 5)*x**2 - x + 2]
chk('s3t07/4b', [i for i, o in enumerate(opts) if sp.expand(o - ball) == 0])
chk('s3t07/a', [max(xx*(20 - 2*xx) for xx in [R(i, 10) for i in range(1, 100)])])
jet = -R(1, 2)*x**2 + 2*x + 1
chk('s3t07/b', [vertex(jet)[1]])
chk('s3t07/c', [str(max(real_roots(jet, x))).replace('sqrt(6)', '√6').replace(' ', '')])
chk('s3t07/w1', [0, 1]); assert rev(4) == 400 and rev(R(9, 2)) == 405 and 120 - 20*(4 - 3) - (120 - 20*R(3, 2)) == 10
chk('s3t07/w2', 0)
hh = 1 + 20*t - 5*t**2; iv = sol_set(hh > 16, t)
chk('s3t07/d', [vertex(hh, t)[1], iv.end - iv.start])
chk('s3t07/e', [max(xx*(6 - R(3, 4)*xx) for xx in [R(i, 10) for i in range(1, 80)])])

# ---------- s3E1 traffic lights ----------
chk('s3E1/1a', [R(90*15, 20)])
Wt = lambda M, N, T: R(1, 2)*M*(T - t)**2 + R(1, 2)*N*t**2
chk('s3E1/2a', [R(1, 2)*R(1, 5)*36**2])
chk('s3E1/2b', 2)
W1 = Wt(R(12, 60), R(8, 60), 90)
tv, wv = vertex(W1, t); assert tv == 54 and wv == 324 and R(90*12, 20) == 54
chk('s3E1/3a', [W1.subs(t, 45) - wv])
chk('s3E1/3b', [vertex(Wt(R(15, 60), R(5, 60), 90), t)[0]])
chk('s3E1/4a', [round(25/31, 2)])
cars = [6, 9, 7, 11, 7]; assert sum(cars)/len(cars) == 8
chk('s3E1/w1', [0, 1])
M_, N_, T_ = sp.symbols('M N T', positive=True)
seen.add('s3E1/w2'); assert sp.simplify(vertex(Wt(M_, N_, T_), t)[0] - M_*T_/(M_ + N_)) == 0
chk('s3E1/a', [R(90*12, 24)])
done(['s3t04', 's3t05', 's3t06', 's3t07', 's3E1'])
