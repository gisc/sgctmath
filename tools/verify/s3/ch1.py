# Independent checks for S3 Chapter 1 (s3t01–s3t03): quadratic equations.
from common import *
from itertools import product
a, b, c, k, m, n, p, q, t, x, y, A = sp.symbols('a b c k m n p q t x y A', real=True)
R = sp.Rational
Disc = lambda e, v=x: sp.discriminant(sp.expand(e), v)
def nroots(e, v=x):
    """number of distinct real roots of e = 0 (e may be linear)"""
    return len(real_roots(e, v))

# ---------- s3t01 the discriminant ----------
# hook: widths w with w(10-w) maximal; 30 m2 impossible; 24 m2 -> 4 and 6
best = max((w / 100 * (10 - w / 100), w / 100) for w in range(0, 1001))
chk('s3t01/hook-try', [best[1], best[0]])
assert Disc(x**2 - 10*x + 30) == -20 and real_roots(x*(10 - x) - 30, x) == []
chk('s3t01/hook', [set(real_roots(x*(10 - x) - 24, x))])
# Type 1 master: k x^2 - 4x + 2 = 0 two different roots <=> k != 0 and D > 0
sol = sp.solve_univariate_inequality(Disc(k*x**2 - 4*x + 2) > 0, k, relational=False)
assert sol == sp.Interval.open(-sp.oo, 2); chk('s3t01/try1', [2, 0])
# 1a: a<0, c>0 -> b^2-4ac>0 for random samples
import random; random.seed(1)
assert all(bb**2 - 4*aa*cc > 0 for aa, bb, cc in ((-random.random()*9-0.01, random.uniform(-9, 9), random.random()*9+0.01) for _ in range(2000)))
chk('s3t01/1a', 0)
# 1b: line y=2x+n avoids Q4 <=> n>=0 ; roots of n x^2 - 3x - 1
counts = set()
for nv in [0, R(1, 10), 1, 5, 100]:
    counts.add(nroots(nv*x**2 - 3*x - 1))
assert counts == {1, 2}; chk('s3t01/1b', 3)
# 1c: (a-2)y^2 - 4y + 1 = 0 quadratic with real roots, a positive integer
ok = [av for av in range(1, 100) if av != 2 and 16 - 4*(av - 2) >= 0]
chk('s3t01/1c', [sum(ok)])
# Type 2 master: isosceles, AB, AC roots of x^2-(m+4)x+4m, BC = 5
def tri(s): s = sorted(s); return s[0] > 0 and s[0] + s[1] > s[2]
ms = set()
for mv in range(-20, 21):
    r = real_roots(x**2 - (mv + 4)*x + 4*mv, x)
    rr = r if len(r) == 2 else r * 2
    if len(rr) == 2 and tri(rr + [5]) and len({rr[0], rr[1], 5}) < 3 and (rr[0] == rr[1] or 5 in rr): ms.add(mv)
chk('s3t01/try2', [ms])
# 2a: rhombus: equal roots of x^2 - m x + 2m - 4
mv = sp.solve(Disc(x**2 - m*x + 2*m - 4), m); assert mv == [4]
chk('s3t01/2a', [4, real_roots(x**2 - 4*x + 4, x)[0]])
# 2b: one side 7, others roots 3 and k; isosceles
per = set()
for kv in range(1, 30):
    s = [3, kv, 7]
    if tri(s) and len(set(s)) < 3: per.add(sum(s))
assert per == {17}; chk('s3t01/2b', [17])
# 2c: (c+a)x^2 - 2bx + (c-a): D=0 <=> a^2+b^2=c^2
assert sp.expand(Disc((c + a)*x**2 - 2*b*x + (c - a)) - 4*(a**2 + b**2 - c**2)) == 0; chk('s3t01/2c', 2)
# Type 3 master statements: test by brute force over small integer coefficients
coef = [(aa, bb, cc) for aa in range(-4, 5) for bb in range(-4, 5) for cc in range(-4, 5) if aa != 0]
roots_of = lambda aa, bb, cc: real_roots(aa*x**2 + bb*x + cc, x)
S1 = all(len(roots_of(*t)) == 2 for t in coef if t[0]*t[2] < 0)
S2 = all(len(roots_of(*t)) >= 1 for t in coef if sum(t) == 0)
S3 = all(1 in roots_of(*t) for t in coef if t[0] - t[1] + t[2] == 0)
S4 = all(len(roots_of(*t)) == 0 for t in coef if t[0]*t[2] > 0)
chk('s3t01/try3', [set(i + 1 for i, v in enumerate([S1, S2, S3, S4]) if v)])
# 3a swap equation
coef2 = [t for t in coef if t[2] != 0]
st = [all(Disc(aa*x**2 + bb*x + cc) == Disc(cc*x**2 + bb*x + aa) for aa, bb, cc in coef2),
      all(all(sp.simplify(cc*(1/r)**2 + bb*(1/r) + aa) == 0 for r in roots_of(aa, bb, cc)) for aa, bb, cc in coef2),
      all(len(roots_of(cc, bb, aa)) == 1 for aa, bb, cc in coef2 if len(roots_of(aa, bb, cc)) == 1),
      set(roots_of(6, -5, 1)) == {2, 3}]
chk('s3t01/3a', [i for i, v in enumerate(st) if v])
# 3b x^2+px+q
pq = [(pp, qq) for pp in range(-5, 6) for qq in range(-5, 6)]
rq = lambda pp, qq: real_roots(x**2 + pp*x + qq, x)
st = [all(len(rq(pp, qq)) == 2 and rq(pp, qq)[0] < 0 < rq(pp, qq)[1] for pp, qq in pq if qq < 0),
      all(len(rq(pp, qq)) == 2 and all(r < 0 for r in rq(pp, qq)) for pp, qq in pq if pp > 0 and qq > 0),
      all(qq >= 0 for pp, qq in pq if len(rq(pp, qq)) == 1),
      all(len(rq(0, qq)) >= 1 for qq in range(-5, 6))]
chk('s3t01/3b', [i for i, v in enumerate(st) if v])
# practice
chk('s3t01/a', 2 if Disc(2*x**2 - 3*x + 5) < 0 else -1)
kv = sp.solve(Disc(x**2 - 6*x + k), k)[0]; chk('s3t01/b', [kv, real_roots(x**2 - 6*x + kv, x)[0]])
# c: (k-1)x^2+2x+1 has at least one real root
good = [kv for kv in [R(i, 4) for i in range(-40, 41)] if nroots((kv - 1)*x**2 + 2*x + 1) >= 1]
assert max(good) == 2 and 1 in good and min(good) == -10; chk('s3t01/c', 0)
chk('s3t01/w1', 1 if nroots(0*x**2 - 2*x + 1) == 1 else 0)
chk('s3t01/w2', 2 if Disc(x**2 - 7*x + 13) == -3 else 0)
chk_ineq('s3t01/d', sp.solve_univariate_inequality(Disc(x**2 + (2*k + 1)*x + k**2 - 2) > 0, k, relational=False))
assert sp.expand(Disc(x**2 + (m - 2)*x - m) - (m**2 + 4)) == 0; seen.add('s3t01/e')  # e: proof
mv = sp.solve(Disc(x**2 - m*x + m - 1), m); assert mv == [2]
chk('s3t01/f', [2, real_roots(x**2 - 2*x + 1, x)[0]])
res = set()
for mv in range(-50, 51):
    r = real_roots(x**2 - 2*(mv + 1)*x + mv**2 + 7, x)
    rr = r if len(r) == 2 else r * 2
    if len(rr) == 2 and tri(rr + [8]) and (rr[0] == rr[1] or 8 in rr): res.add((mv, sum(rr) + 8))
assert len(res) == 1; chk('s3t01/g', list(list(res)[0]))

# ---------- s3t02 sum and product ----------
pairs = [(i / 2, 13 - i / 2) for i in range(27) if (i / 2) * (13 - i / 2) == 40]
chk('s3t02/hook-try', [set(pairs[0])])
chk('s3t02/hook', [set(real_roots(x**2 - 20*x + 91, x))])
r1, r2 = real_roots(x**2 - 3*x - 5, x)
chk('s3t02/try1', [sp.simplify(r1**2 + r2**2), sp.simplify(1/r1 + 1/r2)])
r1, r2 = real_roots(2*x**2 - 5*x - 3, x); chk('s3t02/1a', [r1**2 + r2**2])
r1, r2 = real_roots(x**2 + 4*x - 2, x); chk('s3t02/1b', [str(sp.simplify(r2 - r1))])
r1, r2 = real_roots(x**2 + 2*x - 5, x); chk('s3t02/1c', [sp.simplify(r1**2 + 3*r1 + r2 - r1*r2)])
r1, r2 = real_roots(x**2 - 7*x + 3, x); chk('s3t02/try2', [sp.nsimplify(sp.simplify(r1/r2 + r2/r1))])
assert sp.expand((x - 3 - sp.sqrt(2))*(x - 3 + sp.sqrt(2))) == x**2 - 6*x + 7; chk('s3t02/2a', ['x**2-6*x+7'])
mv = sp.solve((x**2 - 4*x + m).subs(x, 2 + sp.sqrt(3)), m)[0]
other = [r for r in real_roots(x**2 - 4*x + mv, x) if sp.simplify(r - 2 - sp.sqrt(3)) != 0][0]
chk('s3t02/2b', [str(other), mv])
mr = real_roots(2*x**2 + 9*x + 5, x)
sols = set()
for mm in mr:
    for nn in real_roots(5*x**2 + 9*x + 2, x):
        if sp.simplify(mm*nn - 1) != 0: sols.add(sp.nsimplify(sp.simplify(mm/nn)))
assert len(sols) == 1; chk('s3t02/2c', [list(sols)[0]])
ks = [kv for kv in sp.solve(sp.Eq(k**2 + (k + 7)**2, 169), k) if kv > 0]; chk('s3t02/try3', ks)
ks = set()
for kv in [R(i, 4) for i in range(-200, 201) if i != 0]:
    rr = real_roots(x**2 - (kv + 3)*x + 3*kv, x)
    if len(rr) == 2 and (rr[0] == 4*rr[1] or rr[1] == 4*rr[0]): ks.add(kv)
chk('s3t02/3a', [ks])
ms = []
for mv in range(-20, 21):
    rr = real_roots(x**2 - 2*(mv - 1)*x + mv**2 - 3, x)
    rr = rr if len(rr) == 2 else rr * 2
    if len(rr) == 2 and sp.simplify(rr[0]**2 + rr[1]**2 - 10) == 0: ms.append(mv)
chk('s3t02/3b', ms)
chk_ineq('s3t02/3c', sp.solve_univariate_inequality(16 + 4*m > 36, m, relational=False))
chk('s3t02/a', 0 if sum(real_roots(x**2 + 4*x - 1, x)) == -4 else 1)
r1, r2 = real_roots(x**2 + 3*x - 6, x); chk('s3t02/b', [sp.simplify(r1**2 + 4*r1 + r2)])
# c: a>0,b>0,c<0 examples
ex = [real_roots(aa*x**2 + bb*x + cc, x) for aa in (1, 2, 3) for bb in (1, 2, 5) for cc in (-1, -3, -7)]
assert all(len(r) == 2 and r[0] < 0 < r[1] and -r[0] > r[1] for r in ex); chk('s3t02/c', 3)
r1, r2 = real_roots(x**2 - 4*x + 1, x); assert sp.simplify(r1**2 + r2**2) == 14; chk('s3t02/w1', [0, 1])
qv = -6; other = sp.Rational(qv, 2); pv = -(2 + other); chk('s3t02/w2', [pv, qv])
tot = 0
for mv in range(1, 10):
    r1, r2 = real_roots(x**2 + 3*x - mv*(mv + 1), x); tot += sp.simplify(1/r1 + 1/r2)
chk('s3t02/d', [sp.nsimplify(tot)])
for mv in [0, 1, R(1, 2), 3]:  # e: proof spot-check
    r1, r2 = real_roots((x - 2)*(x - 4) - mv**2, x); assert r1 <= 2 and r2 >= 4
seen.add('s3t02/e')
ks = []
for kv in sp.solve(sp.Eq(-4*k/2, 3), k):
    if Disc(kv*x**2 + 4*kv*x + 2) > 0: ks.append(kv)
chk('s3t02/f', ks)
r1, r2 = real_roots(x**2 - 2026*x - 2027, x)
chk('s3t02/g', [sp.expand((r1**2 - 2025*r1 - 2028)*(r2**2 - 2025*r2 - 2028))])

# ---------- s3t03 real life ----------
chk('s3t03/hook-try', [[xv for xv in range(1, 50) if (1 + xv)**2 == 49][0]])
chk('s3t03/hook', [7**3])
chk('s3t03/try1', [[xv for xv in range(1, 50) if 1 + xv + xv*xv == 43][0]])
xv = [v for v in range(1, 50) if 3*(1 + v)**2 == 147][0]; chk('s3t03/1a', [xv, 3*(1 + xv)**3])
chk('s3t03/1b', [[nv for nv in range(2, 100) if nv*(nv - 1) == 90][0]])
chk('s3t03/try2', [[r for r in range(1, 100) if 500*(100 + r)**2 == 720*100**2][0]])
chk('s3t03/2a', [[r for r in range(1, 100) if 1250*(100 - r)**2 == 800*100**2][0]])
chk('s3t03/2b', [[r for r in range(1, 100) if 200*(100**2 + 100*(100 + r) + (100 + r)**2) == 662*100**2][0]])
chk('s3t03/try3', [[w for w in real_roots((32 - x)*(20 - x) - 540, x) if 0 < w < 20][0]])
chk('s3t03/3a', [[w for w in real_roots((60 + 2*x)*(40 + 2*x) - 3500, x) if w > 0][0]])
opp = [17 - 2*w for w in real_roots(x*(17 - 2*x) - 30, x) if 0 < 17 - 2*w <= 8]
chk('s3t03/3b', opp)
prices = [R(i, 2) for i in range(10, 23) if (R(i, 2) - 2)*(60 - 10*(R(i, 2) - 5)) == 200]
chk('s3t03/try4', [min(prices)])
cuts = [nv for nv in range(0, 15) if (R(15, 10) - R(nv, 10))*(120 + 20*nv) == 216]
chk('s3t03/4a', [R(max(cuts), 10)])
chk('s3t03/a', [[nv for nv in range(2, 50) if nv*(nv - 1) == 56][0]])
chk('s3t03/b', [[v for v in range(2, 100, 2) if v*(v + 2) == 168][0]])
chk('s3t03/c', [set(tv for tv in [R(i, 10) for i in range(1, 60)] if R(1, 2)*(6 - tv)*(2*tv) == 8)])
chk('s3t03/w1', 1 if real_roots(x**2 + (x + 7)**2 - 169, x) == [-12, 5] else 0)
sold = {3: 200, 4: 180, 5: 160}; slope = (sold[4] - sold[3]); f = lambda pr: 200 + slope*(pr - 3)
chk('s3t03/w2', [set(pr for pr in [R(i, 2) for i in range(4, 30)] if (pr - 2)*f(pr) == 480)])
chk('s3t03/d', [[r for r in range(1, 100) if 5000*(100 + r)**2 == 7200*100**2][0]])
chk('s3t03/e', [[w for w in real_roots((20 - 2*x)*(12 - 2*x) - 128, x) if 0 < w < 6][0]])
cuts = [nv for nv in range(0, 15) if (R(15, 10) - R(nv, 10))*(300 + 30*nv) == 468]
chk('s3t03/f', [4 - R(max(cuts), 10)])
done(['s3t01', 's3t02', 's3t03'])
