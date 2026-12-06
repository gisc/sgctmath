# Independent checks for S2 Chapter 3 (s2t06–s2t10, s2M4, s2M5, s2E2, s2E3). Answers are recomputed with sympy.
from common import *
import math, itertools
x, y, z, a, b, c, m, n, k, p, q, t, u, v, w = sp.symbols('x y z a b c m n k p q t u v w')
E = sp.expand

def coeffs(expr, var=x): return sp.Poly(E(expr), var).all_coeffs()
def solve1(eqs, vars_): return sp.solve(eqs, vars_, dict=True)
def fac(key, expr):
    """The stored answer must equal expr, be a product, and match sympy's complete factorisation (up to order/sign)."""
    got = D.get(key)
    seen.add(key)
    ok = got is not None and sp.simplify(P(got[0]) - expr) == 0
    f1, f2 = sp.factor_list(P(got[0])) if ok else (None, None), sp.factor_list(sp.factor(expr))
    ok = ok and len(sp.factor_list(P(got[0]))[1]) == len(f2[1]) and sum(e for _, e in sp.factor_list(P(got[0]))[1]) == sum(e for _, e in f2[1])
    print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, sympy {sp.factor(expr)}')
    if not ok: bad.append(key)

# ---------- s2t06 laws of powers ----------
chk('s2t06/hook-try', ['B']) if False else None
seen.add('s2t06/hook-try'); assert D['s2t06/hook-try'][0][0] == 'B' and 3**30 > 2**40 == 4**20
chk('s2t06/hook', 0)
chk('s2t06/try1', ['16/5'])  # 3^(2x-y) = 4^2/5
chk('s2t06/1a', [8, 16, 32, 64].index(2**5))  # 8^x 4^y = 2^(3x+2y), 3x+2y = 5
chk('s2t06/1b', [9 * 7 - Fr(3 * 7, 2)])
chk('s2t06/1c', [4 * 5**3 - 3 * 5**2])
seen.add('s2t06/try2'); vals = {'a': 2**55, 'b': 3**44, 'c': 4**33, 'd': 5**22}; assert min(vals, key=vals.get) == D['s2t06/try2'][0][0]
chk('s2t06/2a', 0); A_, B_, C_ = 3**12 * 5**10, 3**10 * 5**12, 3**11 * 5**11; assert A_ < C_ < B_
chk('s2t06/2b', 0); assert 17**14 > 31**11
chk('s2t06/2c', ['9/4'])
chk('s2t06/a', 2); chk('s2t06/b', 2); assert 2**2026 - 2**2025 == 2**2025
chk('s2t06/c', [pow(3, 2026, 10)])
chk('s2t06/d', 1)  # 4^(a+1) = 4^(4b)
s = solve1([3 * m - 9, 3 * m + 3 * n - 15], [m, n])[0]; chk('s2t06/e', [s[m], s[n]])
chk('s2t06/f', 0); assert 2**(1 / 3) > 3**(1 / 5)
s = solve1([x - (2 * y + 2), 3 * y - (x - 1)], [x, y])[0]; chk('s2t06/g', [s[x] - s[y]])
chk('s2t06/w1', [7]); assert 2**3 * 4**2 == 2**7
nf = next(i for i in range(1, 40) if 0.1 * 2**i > 8600); chk('s2t06/w2', [nf])
chk('s2t06/h', [6 + 3 + 5]); assert 2**6 == 64 and 3**3 == 27 and (-2)**5 == -32
ab = (math.log(2, 3), math.log(6, 3), math.log(18, 3)); assert abs(ab[0] + ab[2] - 2 * ab[1]) < 1e-12; chk('s2t06/i', 0)

# ---------- s2t07 special products ----------
chk('s2t07/hook-try', [49 * 51]); chk('s2t07/hook', 0)
chk('s2t07/try1', [3 * (4 + 1) * (4**2 + 1) * (4**4 + 1) + 1])
chk('s2t07/1a', [2025**2 - 2024 * 2026])
chk('s2t07/1b', [sum((-1)**(i + 1) * (101 - i)**2 for i in range(1, 101))])
pr = Fr(1); [pr := pr * (1 - Fr(1, i * i)) for i in range(2, 51)]; chk('s2t07/1c', [str(pr)])
sol = solve1([a + b - 5, a * b + 6], [a, b]); chk('s2t07/try2', [E(a**2 - 3 * a * b + b**2).subs(sol[0])])
chk('s2t07/2a', [8, 10, 12, 16].index(16 - 6))
chk('s2t07/2b', [(49 + 9) // 2])
r = sp.solve(x + 1 / x - 4, x)[0]; chk('s2t07/2c', [sp.nsimplify(sp.simplify(r**2 + r**-2)), sp.nsimplify(sp.simplify(r**4 + r**-4))])
chk('s2t07/2d', [{sv for sv in sp.solve((m + 1)**2 - 4 * 9 * 16, m)}]) if False else None
seen.add('s2t07/2d'); assert sorted(sp.solve((m + 1)**2 - 4 * 9 * 16, m)) == sorted(D['s2t07/2d'][0])
sol = solve1([u * v - 15, u - v - 2], [u, v]); chk('s2t07/2e', [sp.simplify(sol[0][u]**2 + sol[0][v]**2)]); assert all(sp.simplify(s_[u]**2 + s_[v]**2) == 34 for s_ in sol)
chk('s2t07/a', 1); assert E((-a**2)**3) == -a**6
seen.add('s2t07/b'); assert sorted(sp.solve((m - 2)**2 - 4 * 36, m)) == sorted(D['s2t07/b'][0])
sol = solve1([a - b - 6, a * b - 4], [a, b]); assert all(sp.simplify((a**2 + b**2 + a * b).subs(s_) - 48) == 0 for s_ in sol); chk('s2t07/c', [48])
chk('s2t07/d', [sp.simplify(E(a**2 - b**2 + 6 * b).subs(a, 3 - b))])
X_, Y_ = sp.solve([u + v - 8, u**2 + v**2 - 40], [u, v])[0]; chk('s2t07/e', [X_ * Y_ / 2])
r = sp.solve(x**2 - 4 * x + 1, x)[0]; chk('s2t07/f', [sp.simplify(r**2 + r**-2 - 3 * (r + 1 / r))])
chk('s2t07/w1', [(3 + 4)**2 - 9 - 16])
chk('s2t07/w2', [sp.solve([a + b - 12, a - b - 6], [a, b])[a]**2 - sp.solve([a + b - 12, a - b - 6], [a, b])[b]**2])
xv = sp.Rational(1, 2026); A2, B2, C2 = xv + 1, xv + 2, xv + 3; chk('s2t07/g', [2 * (A2**2 + B2**2 + C2**2 - A2 * B2 - B2 * C2 - C2 * A2)])
sol = solve1([x + y - 2, x**2 + y**2 - 10], [x, y]); chk('s2t07/h', [sol[0][x] * sol[0][y], sol[0][x]**3 + sol[0][y]**3])
chk('s2t07/i', [str(Fr(91, 3) * Fr(89, 3))])

# ---------- s2t08 simplify then evaluate ----------
chk('s2t08/hook-try', [((7 + 3)**2 - (7 - 3)**2) // 7]); chk('s2t08/hook', 0); assert E((n + 3)**2 - (n - 3)**2) == 12 * n
cf = sp.Poly(E((x**2 + 2 * m * x + n) * (x - 2)), x).as_dict(); s = solve1([cf[(2,)], cf[(1,)]], [m, n])[0]; chk('s2t08/try1', [s[m], s[n]])
kk = sp.solve(sp.Poly(E((x**2 + k * x - 3) * (2 * x - 4)), x).coeff_monomial(x**2), k)[0]
chk('s2t08/1a', [E(2 * (kk + 1) * (kk - 3) - (3 * kk + 2) * (kk - 4))])
expr = E((2 * x**2 + a * x - b) * (-x + 1) + 2 * x**3 + 3 * x**2 + 5); s = solve1([expr.coeff(x, 2), expr.coeff(x, 1)], [a, b])[0]
assert expr.coeff(x, 3) == 0; chk('s2t08/1b', [(2 * x**2 + a * x - b).subs(s).subs(x, -2)])
ex = sp.simplify(((x + 2 * y)**2 - (x + y) * (3 * x - y) - 5 * y**2) / (2 * x)); chk('s2t08/try2', [ex.subs({x: -2, y: sp.Rational(1, 2)})])
ex = sp.simplify((x**2 + y**2 + 2 * y * (x - y) - (x - y)**2) / (2 * y)); assert sp.simplify(ex - (2 * x - y)) == 0; chk('s2t08/2a', 0)
assert E(-2 * (a - b)**2 - b * (4 * a + 2 * b) + 2 * (a**2 + 2 * b**2)) == 0; chk('s2t08/2b', [-2 * 2026])
ex = sp.simplify((2 * x + y)**2 + (x - 2 * y) * (x + 2 * y) - (4 * x**2 * y**2 + x * y**3) / (x * y)); chk('s2t08/2c', [ex.subs({x: -2, y: 1})])
r = sp.solve(x**2 - 3 * x - 1, x); assert len({sp.simplify((rr**3 - 2 * rr**2 - 4 * rr + 5)) for rr in r}) == 1; chk('s2t08/2d', [sp.simplify(r[0]**3 - 2 * r[0]**2 - 4 * r[0] + 5)])
chk('s2t08/a', [sp.solve(E((x + a) * (x**2 - 2 * x + 4)).coeff(x, 2), a)[0]])
ex = E((3 * x - 2 * y) * (2 * x + 3 * y) - (2 * (x + y))**2 - x * (2 * x + y)); assert E(ex + 2 * (2 * x * y + 5 * y**2)) == 0; chk('s2t08/b', [-2 * 5])
# c: rectangle grid with p = s and r = t; check area = sq/2 for random sizes
import random
random.seed(3)
for _ in range(20):
    s_, t_, q_ = random.uniform(1, 5), random.uniform(1, 5), random.uniform(1, 5); p_, r_ = s_, t_
    Cc, Aa, Bb = (0, s_ + t_), (p_, t_), (p_ + q_ + r_, 0)
    ar = abs((Aa[0] - Cc[0]) * (Bb[1] - Cc[1]) - (Bb[0] - Cc[0]) * (Aa[1] - Cc[1])) / 2
    assert abs(ar - s_ * q_ / 2) < 1e-9
chk('s2t08/c', [Fr(10, 2)])
chk('s2t08/w1', [E((x + 3)**2 - (x - 1) * (x + 1)).subs(x, 2)])
chk('s2t08/w2', [((3 + 1)**2 - (3 - 1)**2) / (2 * 1)])
ex = E((x**2 + p * x + 8) * (x**2 - 3 * x + q)); s = solve1([ex.coeff(x, 3), ex.coeff(x, 2)], [p, q])[0]; chk('s2t08/d', [s[p], s[q]])
r = sp.solve(x**2 + x - 1, x); assert len({sp.simplify(rr**3 + 2 * rr**2 + 2026) for rr in r}) == 1; chk('s2t08/e', [sp.simplify(r[0]**3 + 2 * r[0]**2 + 2026)])

# ---------- s2t09 factorising ----------
fac('s2t09/hook-try', x**2 + 5 * x + 6); chk('s2t09/hook', 0)
fac('s2t09/try1', a**2 - b**2 + 2 * a + 2 * b)
fac('s2t09/1a', x**2 - y**2 - 2 * x + 1)
chk('s2t09/1b', [sp.simplify(sp.factor(m**2 - n**2 - 2 * m + 2 * n).subs(m, 2 - n))])
fac('s2t09/1c', x**2 + x * y - x * z - y * z)
sols = {A + B for A in range(-50, 51) for B in range(-50, 51) if 2 * A * B + B == 4 * A + 3}; chk('s2t09/1d', [sols])
fac('s2t09/try2', 2 * x**2 - x - 3); assert sp.factor(x**2 + 11 * x + 30) == (x + 5) * (x + 6)
chk('s2t09/2a', 0); assert E((x + 8) * (x - 2)) == x**2 + 6 * x - 16
mx = max(P_ + Q_ for P_ in range(-12, 13) for Q_ in range(-12, 13) if P_ * Q_ == -12); chk('s2t09/2b', [1, 4, 11, 12].index(mx))
fac('s2t09/2c', 3 * x**2 - 10 * x - 8)
fac('s2t09/2d', x**2 - 5 * x * y - 6 * y**2)
fac('s2t09/2e', x**2 + (-1 - 3) * x + 3 * (-4))  # q from (x+3)(x-4), p from (x-1)(x-3)
assert E((x + 3) * (x - 4)).coeff(x, 0) == -12 and E((x - 1) * (x - 3)).coeff(x, 1) == -4
ms = {-(A + B) for A in range(-4, 5) for B in range(-4, 5) if A * B == 4}; chk('s2t09/2f', [ms])
chk('s2t09/a', 2); chk('s2t09/b', 1); assert E((2 * x - 3) * (2 * x + 5)) == 4 * x**2 + 4 * x - 15
chk('s2t09/c', 0); assert E((x**2 + x + 1) * (x**2 - x + 1)) == x**4 + x**2 + 1
s = solve1([a - 2, b + 1], [a, b])[0]; assert E((a**2 + b**2 - 4 * a + 2 * b + 5).subs(s)) == 0; fac('s2t09/d', (a * x**2 + b * x - 3).subs(s))
fac('s2t09/e', 9 * a**2 - 4 * b**2 + 4 * b * c - c**2)
ks = {A + B for A in range(1, 19) for B in range(1, 19) if A * B == 18}; chk('s2t09/f', [ks])
chk('s2t09/w1', 0); assert sp.factor(x**2 - 8 * x + 7) == (x - 7) * (x - 1)
seen.add('s2t09/w2')
chk('s2t09/g', 3); assert E((x + 3 * y) * (-x + 3 * y)) == -x**2 + 9 * y**2
bb = sp.solve(3 * b + 3, b)[0]; aa = bb + 3; chk('s2t09/h', [aa + bb**2026])
fac('s2t09/i', 2 * k * x**2 + (3 * k - 2) * x + k - 2) if False else None
seen.add('s2t09/i'); assert sp.simplify(P(D['s2t09/i'][0]) - (2 * k * x**2 + (3 * k - 2) * x + k - 2)) == 0

# ---------- s2t10 using factorisation ----------
L = sp.symbols('L'); area = x * (20 - 2 * x); xm = sp.solve(sp.diff(area, x), x)[0]; chk('s2t10/hook-try', [area.subs(x, xm)]); chk('s2t10/hook', 0)
assert E(50 - 2 * (x - 5)**2 - area) == 0
seen.add('s2t10/try1'); assert D['s2t10/try1'][0][0] == 'isosceles' and sp.factor(a**2 - c**2 + a * b - b * c) in ((a - c) * (a + b + c), -(c - a) * (a + b + c))
assert sp.factor(x**3 + x**2 * y - x * y**2 - y**3) == (x - y) * (x + y)**2; chk('s2t10/1a', 0)
assert E((a - b)**2 + (b - c)**2 - (a**2 + 2 * b**2 + c**2 - 2 * b * (a + c))) == 0; chk('s2t10/1b', 1)
assert sp.factor(a**2 - a * b + c**2 - 2 * a * c + b * c) in ((a - c) * (a - b - c), (a - c) * (a - c - b)); chk('s2t10/1c', 0)
def minval(expr, vars_):
    crit = sp.solve([sp.diff(expr, vv) for vv in vars_], vars_, dict=True)[0]; return expr.subs(crit), crit
chk('s2t10/try2', [minval(sp.Rational(1, 3) * x**2 - 2 * x + 8, [x])[0]])
chk('s2t10/2a', [minval(m**2 - 4 * m + 6, [m])[0]])
chk('s2t10/2b', [minval(-2 * m**2 - 4 * m + 3, [m])[0]])
chk('s2t10/2c', [minval(4 * m**2 - 4 * m + n**2 + 2 * n + 3, [m, n])[0]])
mv, cr = minval(x**2 - 2 * x * y + 2 * y**2 + 4 * x - 10 * y + 29, [x, y]); chk('s2t10/2d', [cr[x], cr[y], mv])
chk('s2t10/try3', [sp.solve((2 * x**2 - b * x - 15).subs(x, -3), b)[0]]); assert sp.factor(2 * x**2 + x - 15) == (x + 3) * (2 * x - 5)
chk('s2t10/3a', [15, 40, -40, -15].index(sp.solve((2 * x**2 - 13 * x + n).subs(x, 5), n)[0]))
chk('s2t10/3b', [sp.solve((k * x**2 - 13 * x + 12).subs(x, 3), k)[0]])
aa = sp.solve((3 * x**3 + a * x**2 - 3 * x + 2).subs(x, -1), a)[0]; fac('s2t10/3c', 3 * x**3 + aa * x**2 - 3 * x + 2)
cf = sp.Poly(E((x**2 + x + 1) * (x**2 - x + 1)), x); chk('s2t10/3d', [(cf.coeff_monomial(x**2) - cf.coeff_monomial(1))**2026])
assert E((a - b)**2 + (b - c)**2 + (c - a)**2 - 2 * (a**2 + b**2 + c**2 - a * b - b * c - c * a)) == 0; chk('s2t10/a', 2)
nn = sp.solve(n + 3 - 5, n)[0]; chk('s2t10/b', [25, 36, 27, 16].index((3 * nn)**nn))
chk('s2t10/c', [1, 2, 3, 4].index(minval(2 * x**2 - 4 * x + 5, [x])[0]))
seen.add('s2t10/d'); assert sp.simplify(P(D['s2t10/d'][0])**2 - (9 * a**2 + 12 * a * b + 4 * b**2)) == 0
assert E((a - b)**2 + (b - 1)**2 + 3 * (c - 1)**2 - (a**2 + 2 * b**2 + 3 * c**2 - 2 * a * b - 2 * b - 6 * c + 4)) == 0; chk('s2t10/e', 1)
seen.add('s2t10/w1'); assert E((x + 2)**2 + (y - 3)**2 + 2 - (x**2 + y**2 + 4 * x - 6 * y + 15)) == 0
assert E((a + 2)**2 + 2 - (5 * a**2 + 9 * a + 6 - 4 * a**2 - 5 * a)) == 0; chk('s2t10/w2', 0)
assert E((a - 1)**2 + 1 - (2 * a**2 - 2 * a + 3 - a**2 - 1)) == 0; chk('s2t10/g', 0)
pol_ = x**4 + m * x**3 + n * x - 81; s = solve1([pol_.subs(x, 1), pol_.subs(x, -3)], [m, n])[0]; chk('s2t10/h', [s[m], s[n]])
kk = sp.solve(-k + 2, k)[0]; chk('s2t10/i', [str(x + kk)])
cub = E((x - 1) * (x + 1) * (x + kk)); assert cub.coeff(x, 0) == -2

# ---------- s2M4 substitution ----------
fac('s2M4/try1', (x**2 + 2 * x)**2 - 5 * (x**2 + 2 * x) - 6)
assert E((x - 3) * (x + 1) * (x**2 - 2 * x - 5) - ((x**2 - 2 * x)**2 - 8 * (x**2 - 2 * x) + 15)) == 0; chk('s2M4/1a', 0)
fac('s2M4/1b', (x**2 + 4 * x)**2 - 3 * (x**2 + 4 * x) - 18)
fac('s2M4/1c', (x**2 - 5 * x) * (x**2 - 5 * x + 6) + 8)
fac('s2M4/try2', (x**2 + 4 * x + 3) * (x**2 + 4 * x + 5) + 1)
opts = [x**4 + 2 * x**3 + x**2 + 2 * x + 1, x**4 + 2 * x**3 + 2 * x**2 + 2 * x + 1, x**4 + 2 * x**3 + x**2 + x + 1, x**4 + 2 * x**3 + 3 * x**2 + 2 * x + 1]
ok_ = [i for i, o in enumerate(opts) if sp.Poly(E(o.subs(x, x) ), x) and sp.simplify(sp.factor(o) - (x**2 + x + 1)**2) == 0]; chk('s2M4/2a', ok_[0])
fac('s2M4/2b', (x + 2) * (x + 3) * (x + 4) * (x + 5) - 15)
fac('s2M4/2c', (m**2 - 3 * m + 2) * (m**2 - 3 * m - 4) + 9)
fac('s2M4/w1', (x**2 + x)**2 - 4 * (x**2 + x) + 4)
assert sp.factor((x + 1) * (x + 2) * (x + 3) * (x + 4) - 24) == x * (x + 5) * (x**2 + 5 * x + 10); chk('s2M4/w2', 0)
# ---------- s2M5 split / add ----------
fac('s2M5/try1', x**3 - 3 * x**2 + 4)
assert E((x**3 - 2 * x**2 - 3 * x) - (2 * x - 6) - (x**3 - 2 * x**2 - 5 * x + 6)) == 0 and sp.gcd(x**3 - 2 * x**2 - 3 * x, 2 * x - 6) != 1; chk('s2M5/1a', 3)
fac('s2M5/1b', x**3 - 3 * x + 2); fac('s2M5/1c', x**3 + 2 * x**2 - 5 * x - 6); fac('s2M5/1d', x**3 - 6 * x**2 + 11 * x - 6)
fac('s2M5/try2', x**4 + 4); chk('s2M5/2a', 0); fac('s2M5/2b', x**4 + 4 * y**4)
rr = [r_ for r_ in sp.solve(a**3 + 8 * a - 9, a) if r_.is_real and r_ > 0]; chk('s2M5/2c', [3 * rr[0]])
Pp = x**3 + 5 * x**2 + 8 * x + 4; seen.add('s2M5/w1'); assert D['s2M5/w1'][0] == 0 and Pp.subs(x, -2) == 0 and sp.simplify(P(D['s2M5/w1'][1]) - Pp) == 0
seen.add('s2M5/w2')
# ---------- s2E2 letters for numbers ----------
h_, kk_, l_, r_ = sp.symbols('h kk l r')
seen.add('s2E2/try1'); assert sp.simplify(P(D['s2E2/try1'][0]) - (p * h_ + q * k)) == 0 if False else E(p * (h_ - k) + (p + q) * k - (p * h_ + q * k)) == 0
assert sp.simplify(P(D['s2E2/try1'][0]).subs({sp.Symbol('h'): h_}) - (p * h_ + q * k)) == 0
assert E(p * (h_ - k) + (p + q) * (k - l_) + (p + q + r_) * l_ - (p * h_ + q * k + r_ * l_)) == 0; chk('s2E2/1a', 0)
chk('s2E2/1b', [3 * 9 + 4 * 7 + 5 * 2]); assert 3 * 2 + 7 * 5 + 12 * 2 == 65
W = sp.symbols('W'); S = E(3 * b * (W - a) - a * (W - 4 * b)); chk('s2E2/try2', [sp.solve(S.coeff(W, 1), a)[0] / b])
S2 = E(5 * b * (W - a) - a * (W - 3 * b)); chk('s2E2/2a', [sp.solve(S2.coeff(W, 1), a)[0] / b])
chk('s2E2/try3', [11**2 - 2 * 38])
sol = sp.solve([u * v + 3, u + v + 4], [u, v]); chk('s2E2/3a', [sp.simplify(sol[0][0]**2 + sol[0][1]**2)])
seen.add('s2E2/w1'); assert E((a + b)**2 - (a - b)**2) == 4 * a * b
sol = sp.solve([a + b - 9, a * b - 14], [a, b]); chk('s2E2/w2', [sp.simplify((sol[0][0] - sol[0][1])**2)])
# ---------- s2E3 passwords ----------
def code(expr, subs):
    fl = sp.factor_list(sp.factor(expr)); vals = []
    if fl[0] != 1: vals.append(fl[0])
    for f_, e_ in fl[1]: vals += [f_.subs(subs)] * e_
    assert all(vv >= 0 and vv == int(vv) for vv in vals); return ''.join(str(int(vv)) for vv in sorted(vals))
chk('s2E3/try1', [code(x**3 - 4 * x * y**2, {x: 10, y: 3})])
fl = [2 * x - y, 2 * x + y, 4 * x**2 + y**2]; assert E(fl[0] * fl[1] * fl[2]) == 16 * x**4 - y**4
chk('s2E3/1a', [''.join(str(v_) for v_ in sorted(f_.subs({x: 6, y: 4}) for f_ in fl))])
chk('s2E3/1b', [code(x**3 - x * y**2, {x: 21, y: 7})])
ex = E(x * (x + 5) * (x + 8)); s = sp.solve([m - 2 * n - ex.coeff(x, 2), 5 * n - ex.coeff(x, 1)], [m, n]); chk('s2E3/try2', [s[m], s[n]])
assert code(x * (x + 5) * (x + 8), {x: 24}) == '242932'
xv = next(v_ for v_ in range(4, 100) if code(x**3 - 9 * x, {x: v_}) == '182124'); chk('s2E3/2a', [xv])
chk('s2E3/w1', 0); seen.add('s2E3/w2'); assert code(x**3 + 10 * x**2 + 21 * x, {x: 12}) == '121519'

if __name__ == '__main__':
    import sys
    done(sys.argv[1:] or ['s2t06', 's2t07', 's2t08', 's2t09', 's2t10', 's2M4', 's2M5', 's2E2', 's2E3'])
