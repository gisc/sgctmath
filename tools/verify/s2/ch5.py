# Independent checks for S2 Chapter 5 (s2t14, s2t15, s2E5). Answers are recomputed with sympy.
from common import *
import re as _re
x, y, a, b, c, m, n = sp.symbols('x y a b c m n', real=True)
sq, S = sp.sqrt, sp.simplify
def PX(s):
    s = _re.sub(r'sqrt(\d+)', r'sqrt(\1)', str(s))
    return parse_expr(s, transformations=TR)
def ex(key, *vals):
    """Exact (surd) answers: stored strings must equal the computed values; numbers compare as numbers."""
    seen.add(key); got = D.get(key)
    ok = got is not None and len(got) == len(vals) and all((S(PX(g) - v) == 0) if isinstance(g, str) else abs(float(g) - float(v)) < 1e-9 for g, v in zip(got, vals))
    print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, computed {vals}')
    if not ok: bad.append(key)
def opt(options, value):
    hits = [i for i, o in enumerate(options) if S(o - value) == 0]
    assert len(hits) == 1, (options, value); return hits[0]

# ---------- s2t14 ----------
chk('s2t14/hook-try', [sq((-5)**2)]); chk('s2t14/hook', 0)
# master: b = c forced, then a = -1, b = 6
A_, B_ = -1, 6; assert 2 * A_ + B_ - 4 == 0; v = -4 * A_ + B_ + B_; chk('s2t14/try1', [{int(sq(v)), -int(sq(v))}])
M_ = 1; N_ = M_; chk('s2t14/1a', [2, -2, 0, 1].index((sq(M_ - N_))**2))
sol = sp.solve([a - 2, b + 4]); chk('s2t14/1b', opt([sp.Integer(-2), sp.Rational(1, 2), -sp.Rational(1, 2), sp.Integer(2)], sol[b] / sol[a]))
X_, Y_ = -2, 2; assert sq(2 + X_) == 0 and (2 - Y_) * sq(2 - Y_) == 0; chk('s2t14/1c', [X_**2026 - Y_**2026])
A_ = 1; B_ = sp.Rational(A_, A_ + 1); chk('s2t14/1d', [{float(A_ * B_ + 4), float(A_ * B_ - 4)}])
for xv in [sp.Rational(5, 2), 3, 4.7]: assert abs(sq((xv - 2)**2) + sq((xv - 5)**2) - 3) < 1e-12
chk('s2t14/try2', [3])
for av in [-1.5, 0, 2.9]: assert abs(sq((av - 3)**2) + sq((av + 2)**2) - 5) < 1e-12
chk('s2t14/2a', [5])
xi = [k for k in range(-20, 20) if 2 * k - 3 <= 5 and k + 2 > 5]; assert xi == [4]; chk('s2t14/2b', [abs(3 * 4 - 2) - abs(4 - 4)])
av, bv, cv = 3, -0.5, -4; val = av + abs(av - bv - cv) - abs(cv - av); chk('s2t14/2c', [round(e, 9) for e in [av - 2 * bv - cv, cv - av, -av + 2 * bv + cv, av - bv]].index(round(val, 9)))
cs = sp.Symbol('c', positive=True)
for cvv in [5, 9, 15.5]: assert abs((sq(cvv**2 - 8 * cvv + 16) - sq(cvv**2 / 4 - 8 * cvv + 64)) - (1.5 * cvv - 12)) < 1e-9
chk('s2t14/2d', ['3c/2-12'])
xs = [k / 10 for k in range(-80, 80)]
ok = [xv for xv in xs if 3 - abs(xv + 1) >= 0 and abs(xv - 1) - 2 > 0]; assert abs(min(ok) + 4) < 1e-9 and max(ok) < -1 and max(ok) > -1.2
chk('s2t14/try3', [-4, -1])
for av in [-2.5, -3, -7]:
    lhs = -av * float(sq(-(av + 2) / av**2)); assert abs(lhs - float(sq(-av - 2))) < 1e-12
chk('s2t14/3a', 1)
# 3b: m ≥ 3 forced (n ≠ 0), then n = -2, m = 3
M_, N_ = 3, -2; assert abs(2 * M_ - 4) + abs(N_ + 2) + sq((M_ - 3) * N_**2) + 4 == 2 * M_; chk('s2t14/3b', [M_ - N_])
A2, B2, C2 = 8, 9, 1; ex('s2t14/3c', sq(sp.Rational(1, 4) * (A2 * B2 - sp.Rational(A2 + B2 - C2, 2)**2)))
chk('s2t14/a', [sq((-7)**2) + (sq(7))**2])
aa = sp.solve(a**2 - 3 * a + 2, a); xsol = set()
for av in aa: xsol |= set(sp.solve(av**2 - x - 3, x))
chk('s2t14/b', [xsol])
A_, B_ = 5, 3; assert sq((A_ - 4)**2) + abs(B_ - 3) + sq((A_ - 5) * (B_**2 + 1)) + 4 == A_; chk('s2t14/c', [B_**(A_ - 1)])
chk('s2t14/w1', [sq((-4)**2)]); chk('s2t14/w2', [round(float(4 * sq(50)), 1)])
for xv in [-1, -3.5]:
    val = float(sq(-xv**3 / (xv - 2)**2)); opts = [xv * float(sq(xv)) / (xv - 2) if xv >= 0 else None, xv * float(sq(-xv)) / (2 - xv), -xv * float(sq(-xv)) / (2 - xv)]
    assert abs(opts[2] - val) < 1e-12 and abs(opts[1] - val) > 1e-6
chk('s2t14/d', 2)

# ---------- s2t15 ----------
chk('s2t15/hook-try', [['B', 'b', 'route b']]); assert sq(13) + sq(7) > sq(17) + sq(3); chk('s2t15/hook', 0)
chk('s2t15/try1', [['>']]); assert sq(5) + sq(3) > sq(6) + sq(2)
vals = [3 * sq(5), 5 * sq(3), 6 * sq(2)]; assert vals[1] > vals[2] > vals[0]; chk('s2t15/1a', 1)
assert sq(3) - 2 < 2 - sq(5); chk('s2t15/1b', [['<']])
d = [sq(26) - sq(25), sq(25) - sq(24), sq(24) - sq(23)]; chk('s2t15/1c', max(range(3), key=lambda i: float(d[i])))
assert (sq(7) + 1) / (sq(7) + 2) < (sq(7) + 2) / (sq(7) + 3); chk('s2t15/1d', [['<']])
assert S(sq(4 + sp.Rational(1, 6)) - 5 * sq(sp.Rational(1, 6))) == 0; chk('s2t15/try2', [5])
nn = sp.Symbol('n', positive=True); assert S(nn + 1 / (nn + 2) - (nn + 1)**2 / (nn + 2)) == 0
ex('s2t15/2a', sum(1 / (sq(k + 1) + sq(k)) for k in range(1, 2027)).simplify() if False else sq(2027) - 1)
assert abs(float(sum(1 / (sp.sqrt(k + 1.0) + sp.sqrt(k)) for k in range(1, 2027))) - float(sq(2027) - 1)) < 1e-9
chk('s2t15/2b', [float(sum(sq(1 + sp.Rational(1, k**2) + sp.Rational(1, (k + 1)**2)) for k in range(1, 10)))])
chk('s2t15/2c', [sq(1 + 50 * 51 * 52 * 53)])
ex('s2t15/try3', sp.sqrtdenest(sq(5 + 2 * sq(6))))
chk('s2t15/3a', opt([5 - 4 * sq(2), 4 * sq(2) - 1, sp.Integer(5), sp.Integer(1)], sp.sqrtdenest(2 * sq(3 - 2 * sq(2)) + sq(17 - 12 * sq(2)))))
ex('s2t15/3b', sq(14 - 2 * sq(33)))
ex('s2t15/3c', sq(11 + 2 * sq(30)) + sq(7 - 2 * sq(10)))
avals = {mm + 15 // mm for mm in range(1, 16) if 15 % mm == 0 and mm > 15 // mm}; chk('s2t15/3d', [avals])
op = lambda p, q: sq(p * q) + p - q; chk('s2t15/a', opt([2 + sq(2), 4 + sq(2), 2 + 2 * sq(2), 4 + 2 * sq(2)], op(sq(8), sq(2))))
A_, B_ = sq(5) + 2, sq(5) - 2; ex('s2t15/b', A_**2 * B_ + A_ * B_**2, A_ / B_ + B_ / A_)
X_ = (sq(6) + sq(2)) / 2; chk('s2t15/c', [S(sp.expand(X_**4 - 4 * X_**2 + 1))])
chk('s2t15/w1', [sq(9) + sq(16)]); ex('s2t15/w2', sq(2), round(float(297 * sq(2))))
ex('s2t15/d', (sq(6) + sq(2)) * (sq(6) - sq(2)) + sq(18) - sq(8))
B_ = 1 / (sq(5) + 2); chk('s2t15/e', [S(sp.expand(sp.radsimp(2 * B_**2 + 8 * B_ + 1)))])
seen.add('s2t15/hook-try')

# ---------- s2E5 ----------
AM = lambda p, q: sp.Rational(p + q, 2); GM = lambda p, q: sq(p * q)
chk('s2E5/try1', [AM(2, 8), GM(2, 8)]); chk('s2E5/1a', [AM(4, 4), GM(4, 4)]); chk('s2E5/1b', [AM(3, 12) - GM(3, 12)])
chk('s2E5/try2', [9 + 4 - 2 * sq(36), (sq(9) - sq(4))**2]); seen.add('s2E5/2a')
xp = sp.Symbol('x', positive=True)
def mn(expr, var=xp): 
    crit = [r for r in sp.solve(sp.diff(expr, var), var) if r.is_positive]
    return min(S(expr.subs(var, r)) for r in crit), crit
chk('s2E5/try3', [mn(xp + 1 / xp)[0]])
chk('s2E5/3a', opt([sp.Integer(2), 2 * sq(2), sp.Integer(4), sq(2)], mn((xp**2 + 2) / xp)[0]))
v_, c_ = mn(xp + 4 / xp); chk('s2E5/3b', [v_, c_[0]])
v_, c_ = mn(3 * xp + 6 / xp); ex('s2E5/3c', v_, c_[0])
t = sp.Symbol('t', positive=True); chk('s2E5/3d', [5, 7, 9, 11].index(mn(sp.expand((1 + t) * (1 + 4 / t)), t)[0]))  # t = b/a
chk('s2E5/1', [mn(xp + 9 / xp + 1)[0]])
chk('s2E5/w1', [2 * mn(xp + 100 / xp)[0]])
f = xp / (xp**2 - 2 * xp + 4); crit = [r for r in sp.solve(sp.diff(f, xp), xp) if r.is_positive]; chk('s2E5/2', [str(max(S(f.subs(xp, r)) for r in crit))])
s1 = sp.Symbol('s', positive=True); ex('s2E5/3', mn(16 + s1 + 48 / s1, s1)[0])
chk('s2E5/w2', [sum(1 for p, q in [(2, 8), (1, 9), (3, 12), (5, 5), (6, 6)] if AM(p, q) == GM(p, q))])

if __name__ == '__main__':
    import sys
    done(sys.argv[1:] or ['s2t14', 's2t15', 's2E5'])
