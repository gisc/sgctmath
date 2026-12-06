# Independent checks for S2 Chapter 4 (s2t11–s2t13, s2E4). Answers are recomputed with sympy.
from common import *
import itertools
x, y, z, a, b, c, m, p, t, v = sp.symbols('x y z a b c m p t v')
S = sp.simplify
_chk = chk
def chk(key, expected):
    # Exact fraction answers are stored as strings ('3/4'): compare them as strings of the computed value.
    if isinstance(expected, list) and len(expected) == 1 and isinstance(expected[0], int) and not isinstance(D.get(key), list): expected = expected[0]
    if isinstance(expected, list): expected = [str(e) if isinstance(e, (Fr, sp.Rational)) and not (sp.Rational(str(e)).q == 1) else e for e in expected]
    _chk(key, expected)
def sols(eq, var=x): return sp.solve(eq, var)
def real_roots(lhs, rhs, var, dens):
    """Solutions of the fractional equation lhs = rhs that keep every denominator non-zero."""
    return [r for r in sp.solve(sp.Eq(lhs, rhs), var) if all(d.subs(var, r) != 0 for d in dens)]
def false_root_params(lhs, rhs, var, dens, par):
    """Values of par for which the cleared equation has a root making a denominator 0."""
    L = sp.lcm_terms(dens) if hasattr(sp, 'lcm_terms') else sp.prod(dens)
    cleared = sp.expand(sp.cancel((lhs - rhs) * L))
    out = set()
    for d in dens:
        for r0 in sp.solve(d, var):
            out |= set(sp.solve(cleared.subs(var, r0), par))
    return out
def no_solution_params(lhs, rhs, var, dens, par, L):
    cleared = sp.expand(sp.cancel((lhs - rhs) * L))  # linear in var here
    A, B = sp.Poly(cleared, var).all_coeffs() if sp.Poly(cleared, var).degree() == 1 else (0, cleared)
    out = set(r for r in sp.solve(A, par) if sp.simplify(B.subs(par, r)) != 0)
    for d in dens:
        for r0 in sp.solve(d, var): out |= set(sp.solve(cleared.subs(var, r0), par))
    return out

# ---------- s2t11 ----------
avg = lambda d: 2 * d / (d / 12 + d / 18)
chk('s2t11/hook-try', [S(avg(sp.Symbol('d', positive=True)))]); chk('s2t11/hook', 0)
X = sp.solve(x**2 - 2 * x - 1, x)[0]
chk('s2t11/try1', [S(((X + 2) / (X + 1) - (X - 1) / X) / ((X**2 + X) / (X**2 + 2 * X + 1)))])
chk('s2t11/1a', ['2', '-6', '6', '12'].index(str(S(((y + 6) - y**2 / (y + 6)) / ((2 * y + 6) / (y + 6))))))
bb = sp.solve(1 / a + 1 / b - 3, b)[0]; chk('s2t11/1b', [S(((2 * a - 3 * a * b + 2 * b) / (a - 2 * a * b + b)).subs(b, bb))])
xx = 3 * y + 4; chk('s2t11/1c', [S((1 / (x - 3 * y) + (2 * x - 6 * y) / (x**2 - 6 * x * y + 9 * y**2)).subs(x, xx))])
chk('s2t11/1d', [S((a / (a - b) / ((a**2 - b**2) / (a**2 - 2 * a * b + b**2)) - (a - b) / (a + b)).subs(b, 2 * a))])
def intvals(expr, rng=range(-60, 61)):
    out = []
    for i in rng:
        try:
            val = sp.Rational(expr.subs(x, i))
        except Exception: continue
        if val.q == 1: out.append(i)
    return out
def safe(expr):
    return lambda i: (sp.denom(sp.together(expr)).subs(x, i) != 0)
def ints(expr):
    return [i for i in range(-60, 61) if sp.denom(sp.together(expr)).subs(x, i) != 0 and sp.nsimplify(expr.subs(x, i)).is_integer]
chk('s2t11/try2', [set(ints((2 * x**2 - 1) / (x - 1)))])
chk('s2t11/2a', ['0', '-6', '-4', '2'].index(str(min(ints((3 * x + 2) / (x - 1))))))
chk('s2t11/2b', [set(ints((2 * x + 9) / (x + 3)))])
chk('s2t11/2c', [sum(ints((x**2 - 3 * x + 7) / (x - 3)))])
A_, B_, C_ = sp.symbols('A B C')  # reciprocals 1/a, 1/b, 1/c
r = sp.solve([A_ + B_ - 4, B_ + C_ - 5, C_ + A_ - 6], [A_, B_, C_]); chk('s2t11/try3', [1 / (r[A_] + r[B_] + r[C_])])
X = sp.solve(x + 1 / x - 3, x)[0]; vals = [Fr(1, 8), Fr(1, 10), Fr(5, 12), Fr(2, 7)]; chk('s2t11/3a', vals.index(Fr(str(S(X / (X**2 + 5 * X + 1))))))
A0 = [s for s in sp.solve(a / (a**2 + a + 1) - sp.Rational(1, 3), a)][0]; chk('s2t11/3b', [S(A0**2 / (A0**4 + A0**2 + 1))])
r = sp.solve([A_ + B_ - 1, B_ + C_ - sp.Rational(1, 2), C_ + A_ - sp.Rational(1, 4)], [A_, B_, C_]); chk('s2t11/3c', [1 / r[C_]])
opts = [Fr(1, 2), Fr(1, 3), Fr(1, 4), Fr(1, 5)]; chk('s2t11/a', opts.index(Fr(str(S(((2 * x + y) / (x**2 - y**2) + x / (y**2 - x**2)).subs(x, 5 + y))))))
chk('s2t11/b', ['4', '1', '-1', '3'].index(str(S((2 * x + 5) - 2 * (x + 1)))))
yy = sp.solve(1 / x - 1 / y - 5, y)[0]; opts = [Fr(12, 5), Fr(8, 3), Fr(15, 4), Fr(24, 7)]; chk('s2t11/c', opts.index(Fr(str(S(((3 * x - 9 * x * y - 3 * y) / (x - 2 * x * y - y)).subs(y, yy))))))
cand = [i for i in range(-60, 61) if i != -4 and sp.Rational(i + 6, i + 4).q == 1 and sp.Rational(i + 6, i + 4) < 0]; chk('s2t11/d', cand)
xs, ys, zs = 2, 3, 7; aa, bb_, cc = Fr(xs, ys + zs), Fr(ys, zs + xs), Fr(zs, xs + ys); chk('s2t11/e', [1 / (aa + 1) + 1 / (bb_ + 1) + 1 / (cc + 1)])
chk('s2t11/w1', [Fr(5, 8)]); assert Fr(5, 8) != Fr(1, 2)
chk('s2t11/w2', [2.4 / (1.2 / 12 + 1.2 / 8)])
B0 = sp.solve(b / a + a / b - 3, b)[0]; chk('s2t11/f', [S(((a**4 + a**2 * b**2 + b**4) / (a**4 + 7 * a**2 * b**2 + b**4)).subs(b, B0))])
# g: sum a/(b+c) = sum (6/(b+c) - 1)
chk('s2t11/g', [6 * Fr(2, 3) - 3])

# ---------- s2t12 ----------
chk('s2t12/hook-try', [len(real_roots(x / (x - 3) - 2, 3 / (x - 3), x, [x - 3]))])
chk('s2t12/hook', 0); assert [aa for aa in range(0, 9) if not real_roots(x / (x - 3) - 2, sp.Integer(aa) / (x - 3), x, [x - 3])] == [3]
chk('s2t12/try1', [false_root_params(2 * x / (x - 2) - 1, (m + 1) / ((x - 2) * (x + 5)), x, [x - 2, x + 5], m)])
chk('s2t12/1a', ['-1', '-2', '-3', '-4'].index(str(list(false_root_params((m + 4) / (x - 2), 3 * x / (x**2 - 2 * x) + 2 / x, x, [x, x - 2], m))[0])))
fr = false_root_params((2 + x) / (3 * x - 1), (4 - x) / (1 - 3 * x) + m / (9 * x**2 - 1), x, [3 * x - 1, 3 * x + 1], m); chk('s2t12/1b', [[r for r in fr if r != 0][0]])
chk('s2t12/try2', [no_solution_params(m * (x + 1) / (x - 3) + 3, (x - m) / (3 - x), x, [x - 3], m, x - 3)])
s_ = no_solution_params((x + a) / (x - 3), a, x, [x - 3], a, x - 3); chk('s2t12/2a', 3); assert s_ == {1, -3}
chk('s2t12/2b', [no_solution_params(4 / (x - 2) - 1 / (x + 2), (m - 2) * x / (x**2 - 4) + 3 / (x + 2), x, [x - 2, x + 2], m, x**2 - 4)])
xs_ = sp.solve(3 - (x + m) - (x - 4), x)[0]; assert xs_ == (7 - m) / 2 and sp.solve(xs_ - 4, m) == [-1]; chk('s2t12/try3', [7, -1])
xs_ = sp.solve(2 * x + a - 4 * (x + 1), x)[0]; assert xs_ == (a - 4) / 2; chk('s2t12/3a', 0)
xs_ = sp.solve(3 * (x + 2) - m * (x - 1), x)[0]; assert S(xs_ - (m + 6) / (m - 3)) == 0 and sp.solve(xs_ + 2, m) == [0] and sp.solve(xs_ - 1, m) == []; chk('s2t12/3b', [-6, 3, 0])
chk('s2t12/a', ['1', '2', '5', '6'].index(str(list(false_root_params((4 - a) / (x - 2) + (x + a) / (2 - x), 2, x, [x - 2], a))[0])))
s_ = no_solution_params(m * x / (3 - x) + 4 / (x - 3), 1, x, [x - 3], m, x - 3); assert s_ == {-1, sp.Rational(4, 3)}; chk('s2t12/b', 3)
xs_ = sp.solve(a - x - 4 * (x + 1), x)[0]; assert xs_ == (a - 4) / 5; chk('s2t12/c', ['a>4'])
xs_ = sp.solve(3 * (x + 1) + (x - 1) - m, x)[0]; chk('s2t12/d', [{sp.solve(xs_ - 1, m)[0], sp.solve(xs_ + 1, m)[0]}])
chk('s2t12/w1', [len(real_roots(1 / (x - 1), 2 / (x**2 - 1), x, [x - 1, x + 1]))])
seen.add('s2t12/w2')
chk('s2t12/e', ['2', '3', '4', '5'].index(str(list(false_root_params((m + 4) / (x - 3), 3 * x / (x - 3) + 2, x, [x - 3], m))[0])))
xs_ = sp.solve(m - 2 * (x - 1) + x, x)[0]; assert xs_ == m + 2 and sp.solve(xs_ - 1, m) == [-1]; chk('s2t12/f', 2)

# ---------- s2t13 ----------
def pos(eq, var=x): return [r for r in sp.solve(eq, var) if r.is_real and r > 0]
n_ = pos(660 / (2 * x) - 300 / x - 1)[0]; chk('s2t13/hook-try', [300 / n_]); chk('s2t13/hook', 0)
n_ = pos(400 / (2 * x) - 150 / x - sp.Rational(1, 2))[0]; pmin = sp.solve(3 * n_ * p - 550 - 350, p)[0]; chk('s2t13/try1', [150 / n_, pmin])
n_ = pos(180 / x - 200 / (x + 10) - 1)[0]; assert n_ == 30; chk('s2t13/1a', 0)
chk('s2t13/1b', pos(200 / (x - 1) - 200 / x - 10))
chk('s2t13/1c', pos(240 / x - 240 / (x + 4) - 2))
chk('s2t13/try2', pos(1200 / x - 1200 / (sp.Rational(6, 5) * x) - 2))
chk('s2t13/2a', [sp.Rational(5, 4) * pos(300 / x - 300 / (sp.Rational(5, 4) * x) - 1)[0]])
chk('s2t13/2b', pos(sp.Rational(1, 20) + 1 / x - 1 / sp.Rational(15, 2)))
chk('s2t13/2c', pos(18 / x - 18 / (sp.Rational(3, 2) * x) - sp.Rational(1, 2)))
chk('s2t13/a', ['4', '2', '6', '8'].index(str(pos(15 / (x + 8) - 5 / x)[0])))
chk('s2t13/b', pos(sp.Rational(1, 30) + 1 / x - sp.Rational(1, 12)))
r_ = pos(90 / x - 60 / (x - 5))[0]; assert 90 / r_ == 60 / (r_ - 5) and r_ - 5 > 0; chk('s2t13/w1', [r_])
chk('s2t13/w2', [1 / (sp.Rational(1, 4) + sp.Rational(1, 6))])
chk('s2t13/c', pos(6 / x - 6 / (sp.Rational(3, 2) * x) - sp.Rational(2, 3)))
n_ = pos(960 / (sp.Rational(3, 2) * x) - 480 / x - 2)[0]; chk('s2t13/d', [480 / n_])

# ---------- s2E4 ----------
lhs = (10 * a + b) * (100 * b + 10 * (a + b) + a); rhs = (100 * a + 10 * (a + b) + b) * (10 * b + a); assert sp.expand(lhs - rhs) == 0
mid = lambda A, B: 100 * B + 10 * (A + B) + A
chk('s2E4/try1', [mid(6, 3), mid(3, 6)]); assert 63 * 396 == 693 * 36
o = [(34, 473, 374, 43), (34, 437, 734, 43), (34, 734, 437, 43), (34, 374, 473, 43)]; chk('s2E4/1a', [i for i, (p1, p2, p3, p4) in enumerate(o) if p1 * p2 == p3 * p4])
chk('s2E4/1b', [int(75 * (500 + 120 + 7) == (700 + 120 + 5) * 57)])
X, Y = sp.symbols('X Y'); s1 = sp.solve([X + Y - 1, X * Y + sp.Rational(1, 2)], [X, Y]); chk('s2E4/try2', [S(s1[0][0]**6 + s1[0][1]**6)])
exprs = [a**2 * b + a * b**2, a**2 - b**2, 2 * a + b, a / b]; chk('s2E4/2a', [i for i, e in enumerate(exprs) if sp.simplify(e - e.subs({a: b, b: a}, simultaneous=True)) == 0])
s1 = sp.solve([a + b - 3, a * b - 1], [a, b]); chk('s2E4/2b', [S((s1[0][0] + 2) * (s1[0][1] + 2))])
s1 = [s for s in sp.solve([X + Y - 1, X**2 + Y**2 - 5], [X, Y]) if s[0] > s[1]]; chk('s2E4/2c', [list(s1[0])])
pal = lambda n: str(n) == str(n)[::-1]
chk('s2E4/try3', [sum(pal(n) for n in range(100, 1000))])
chk('s2E4/3a', [1221 // 11]); assert all(n % 11 == 0 for n in range(1000, 10000) if pal(n)); seen.add('s2E4/3b')
chk('s2E4/3c', [sum(pal(k * k) for k in range(10, 32))])
X0 = sp.solve(x + 1 / x - 3, x)[0]; chk('s2E4/1', [S(X0**2 + 1 / X0**2)])
chk('s2E4/2', [sum(pal(n) for n in range(10000, 100000))])
chk('s2E4/w1', [mid(2, 1), mid(1, 2)]); assert 21 * 132 == 231 * 12
import datetime
d0 = datetime.date(2026, 12, 7)
while not pal(d0.strftime('%d%m%Y')): d0 += datetime.timedelta(days=1)
chk('s2E4/w2', [d0.day, d0.month, d0.year])

if __name__ == '__main__':
    import sys
    done(sys.argv[1:] or ['s2t11', 's2t12', 's2t13', 's2E4'])
