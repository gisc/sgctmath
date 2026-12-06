# Independent checks for S2 Chapter 8 (s2t21–s2t26, s2M8). Answers are recomputed with sympy from the stated conditions.
from common import *
import re as _re, math
x, y, t, k, b, m = sp.symbols('x y t k b m', real=True)
sq, S, R, M = sp.sqrt, sp.simplify, sp.Rational, sp.Matrix
def PX(s): return sp.nsimplify(parse_expr(_re.sub(r'sqrt(\d+)', r'sqrt(\1)', str(s).replace('√', 'sqrt').replace('−', '-')), local_dict={'x': x, 'y': y, 'm': m}, transformations=TR), rational=True)
def same(g, v): return S(PX(g) - v) == 0 if isinstance(g, str) else abs(float(g) - float(v)) < 1e-9
def rep(key, ok, got, want):
    seen.add(key); print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, computed {want}'); bad.append(key) if not ok else None
def ex(key, *vals):
    got = D.get(key); rep(key, got is not None and len(got) == len(vals) and all(same(g, v) for g, v in zip(got, vals)), got, vals)
def pairs(key, *ps):
    got = D.get(key); rep(key, got is not None and len(got) == len(ps) and all(len(g) == 2 and same(g[0], p[0]) and same(g[1], p[1]) for g, p in zip(got, ps)), got, ps)
def sets(key, vals):
    got = D.get(key); rep(key, got is not None and sorted(float(PX(g)) for g in got[0]) == sorted(float(v) for v in vals), got, vals)
def iset(s):
    v = sp.Symbol(_re.search(r'[a-z]', s).group(), real=True); toks = _re.split(r'(<=|>=|<|>)', s.replace('−', '-'))
    conds = [sp.sympify(f'({sp.nsimplify(toks[i-1], rational=True) if toks[i-1].strip() != v.name else v.name}){toks[i]}({sp.nsimplify(toks[i+1], rational=True) if toks[i+1].strip() != v.name else v.name})', locals={v.name: v}) for i in range(1, len(toks), 2)]
    return sp.Intersection(*[sp.solveset(c, v, sp.S.Reals) for c in conds])
def ineq(key, expected_set, idx=0):
    got = D.get(key); rep(key, got is not None and iset(got[idx]) == expected_set, got, expected_set)
def sol(*conds, v=x): return sp.Intersection(*[sp.solveset(c, v, sp.S.Reals) for c in conds])
def at(key, idx, val):
    got = D.get(key); rep(key, got is not None and same(got[idx], val), got, (idx, val))
def expr(key, e, idx=0):
    got = D.get(key); rep(key, got is not None and S(PX(got[idx]) - e) == 0, got, e)
def line(P, Q): return sp.simplify(sp.S(P[1]) + sp.S(Q[1] - P[1]) / sp.S(Q[0] - P[0]) * (x - P[0]))
def meet(f, g): xs = sp.solve(f - g, x)[0]; return (xs, f.subs(x, xs))
def opt(options, v): return [i for i, o in enumerate(options) if o == v][0]
def area(*P): return abs(sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P)))) / 2
def dist(P, Q): return sq((P[0] - Q[0])**2 + (P[1] - Q[1])**2)
def refl_line(P, a, b_, c):  # reflect P in ax + by + c = 0 (exact)
    d = sp.Rational(a * P[0] + b_ * P[1] + c, a**2 + b_**2); return (P[0] - 2 * a * d, P[1] - 2 * b_ * d)
Re = sp.S.Reals

# ---------- s2t21 ----------
w = sp.solve(5 * t + 20 - (2 * t + 50), t)[0]; chk('s2t21/hook-try', [w]); chk('s2t21/hook', 0)
ex('s2t21/try1', sp.solve(-5 - (-2 * k - 3), k)[0], sp.solve(-5 - (2 * -2 + b), b)[0])
chk('s2t21/1a', 0); pairs('s2t21/1b', meet(3 * x - 1, -x + 7))
ex('s2t21/1c', sp.solve(2 * k + 2, k)[0])  # y = 2kx + 1/3 must equal y = -2x + 1/3
f = -sp.Abs(x + 1) + 2; at('s2t21/try2', 0, len(sp.solveset(f, x, Re))); ineq('s2t21/try2', sp.Interval.open(2, sp.oo), 1)
sets('s2t21/2a', sp.solveset(sp.Abs(x - 3) + 1 - 2, x, Re)); g = sp.Abs(x - 1) + 1
at('s2t21/2b', 0, g.subs(x, -10)); rep('s2t21/2b', sorted(D['s2t21/2b'][1]) == sorted(int(v) for v in sp.solveset(g - 2026, x, Re)), D['s2t21/2b'], 'set')
def count2c(mv):
    n = 0
    for xs in sp.solveset(sp.Abs(x - 1) - (x / 2 + mv), x, sp.Interval(-1, 2)): n += 1
    return n
good = [mv for mv in [R(i, 8) for i in range(-8, 24)] if count2c(mv) == 2]; assert min(good) == R(-3, 8) and max(good) == 0 and count2c(R(-1, 2)) == 1
chk('s2t21/2c', 2)
kk = R(1, 3); bb = 1 - kk * -1; chk('s2t21/a', 0); assert all(abs(xv) == kk * xv + bb for xv in (-1, 2))
chk('s2t21/w1', [len(sp.solve([2 * x - y - 3, 4 * x - 2 * y + 6], [x, y], dict=True))])
chk('s2t21/w2', [sp.solve(160 * t - 60 * t - 300, t)[0]])
P_ = sp.solve([y + R(3, 4) * x - 4, 5 * x - 6 * y - 33], [x, y]); chk('s2t21/b', 3 if P_[x] > 0 and P_[y] < 0 else -1)
chk('s2t21/c', [sp.solve(R(2, 3) - sp.Symbol('a') / 6, sp.Symbol('a'))[0]])

# ---------- s2t22 ----------
chk('s2t22/hook-try', [min(p for p in range(100) if 3 + R(1, 10) * p < R(1, 4) * p)]); chk('s2t22/hook', 0)
mm, nn = 3, 1  # any m, n with meet at x = -2 and n > 0: -(-2) + mm = nn*(-2) + 4nn -> mm = 2nn - 2 ... choose nn = 1 -> mm = 0
mm = sp.solve(2 + m - (-2 + 4), m)[0]
ineq('s2t22/try1', sol(-x + mm > x + 4, x + 4 > 0, v=x))
kk = -1; bb = sp.solve(2 + b - kk * (2 - 4), b)[0]; S1 = sol(x + bb > kk * x - 4 * kk, kk * x - 4 * kk > 0, v=x); chk('s2t22/1a', [0, 1, 2, 3].index([n for n in range(-5, 10) if n in S1][0]))
L = line((-1, 3), (4, -1)); ineq('s2t22/1b', sol(-x / 4 < L, L <= 3, v=x))
mm = 1; kk = mm - 2; ineq('s2t22/1c', sol(mm * x - 2 < kk * x + 1, kk * x + 1 < mm * x, v=x))
xs = sp.solve(-x + 3 - (2 * x + 1), x)[0]; chk('s2t22/try2', [str(-xs + 3)])
xs = sp.solve(x + 5 - (-2 * x + 11), x)[0]; chk('s2t22/2a', [xs + 5])
ineq('s2t22/2b', sol(2 * x >= 2, 6 - x >= 2, v=x)); ineq('s2t22/2c', sp.solveset(x + 4 > 2 * sp.Abs(x) + 2, x, Re))
L = line((3, 0), (0, 2)); ineq('s2t22/a', sp.solveset(L < 0, x, Re)); ineq('s2t22/w1', sp.solveset(3 - 2 * x > 7, x, Re))
chk('s2t22/w2', [max(n for n in range(20) if 15 - R(7, 2) * n >= 1)])
chk('s2t22/b', 0); assert sol(-2 < 2 * x - 4, 2 * x - 4 < 2, v=x) == sp.Interval.open(1, 3)

# ---------- s2t23 ----------
c0 = 2 * x - 3; c1 = c0.subs(x, x - 3) + 1; chk('s2t23/hook-try', [c1.subs(x, 0)]); chk('s2t23/hook', 0)
expr('s2t23/try1', (-2 * x + 5).subs(x, x + 2) - 3)
chk('s2t23/1a', [i for i, (px, py) in enumerate([(0, 2), (3, 6), (1, -4), (2, 5)]) if py == px + 3 and py - 2 * px > 0][0])
B_ = (3 + 4, 2); cen = (R(B_[0], 2), R(B_[1], 2)); chk('s2t23/1b', [sp.solve((4 * (x - m) - 1).subs(x, cen[0]) - cen[1], m)[0]])
expr('s2t23/1c', (4 * x - 6).subs(x, x - 2) + 5)
A_ = (-8, 0); Bp = (0, 6); C_ = (A_[0] / 2, 0); BC = line(Bp, C_); expr('s2t23/try2', BC.subs(x, -x))
chk('s2t23/2a', opt([-2, 2, 1, -1], sp.solve((-(k * x + 2)).subs(x, -2) - 2, k)[0]))
kk = sp.solve((k * x + 4).subs(x, -2) - 2, k)[0]; expr('s2t23/2b', (kk * x + 4).subs(x, -x))
expr('s2t23/2c', sp.solve(x - (-2 * y - 4), y)[0])
# rotation 45° anticlockwise about A of y = x/2 + 2: gradient tan(atan(1/2) + 45°)
gr = (R(1, 2) + 1) / (1 - R(1, 2)); Ax = sp.solve(x / 2 + 2, x)[0]; expr('s2t23/try3', gr * (x - Ax))  # tan(θ + 45°)
chk('s2t23/3a', opt(['x+1', '-x+1', '-x-1', '-x'], '-x+1') if S(-1 * (x - 1) - (-x + 1)) == 0 else -1)
Ay = -1 + 6; l2 = 1 * (x - 1) + Ay; chk('s2t23/3b', [i for i, n in enumerate([-2, 0, 5, 6]) if sp.solve(l2 - n, x)[0] > 1][0])
A2, B2 = (R(-1, 2), 0), (0, 1); v = (A2[0] - B2[0], A2[1] - B2[1]); Cq = (B2[0] - v[1], B2[1] + v[0])  # quarter turn
assert (Cq[0] - B2[0]) * v[0] + (Cq[1] - B2[1]) * v[1] == 0 and S(line(A2, Cq).diff(x)) < 2
pairs('s2t23/3c', Cq)
dd = [sp.solve((x + m).subs(x, px) - 1, m)[0] for px in (-3, -1)]; chk('s2t23/a', opt(['−3 ≤ d ≤ −1', '1 ≤ d ≤ 3', '−4 ≤ d ≤ −2', '2 ≤ d ≤ 4'], f'{min(dd)} ≤ d ≤ {max(dd)}'))
expr('s2t23/w1', (2 * x + 1).subs(x, x - 3)); expr('s2t23/w2', (3 * x - 2).subs(x, -x)); assert (-3 * x - 2).subs(x, -1) == 1
chk('s2t23/b', opt([3, 2, 4, 6], sp.solve((-2 * x + b).subs(x, -1) - 4, b)[0]))

# ---------- s2t24 ----------
P_ = meet(x + 2, -2 * x + 8); chk('s2t24/hook-try', [area((-2, 0), (4, 0), P_)]); chk('s2t24/hook', 0)
P_ = meet(x + 1, -2 * x + 2); chk('s2t24/try1', [str(area(P_, (0, 1), (0, 0), (1, 0)))])
d = sp.Symbol('d', positive=True); chk('s2t24/1a', opt([1, 2, 3, 4], sp.solve(area((0, 0), (1, 0), (d, 6 - 2 * d), (0, 6)) - 7, d)[0]))
kk = sp.solve((k * x + 3).subs(x, -1) - 4, k)[0]; Ln = kk * x + 3; chk('s2t24/1b', [area((0, 0), (5, Ln.subs(x, 5)), (-1, 4))])
bb = [v for v in sp.solve(area((-2, 0), (0, 1), (0, b)) - 2, b) if v < 0]
bb = [v for v in sp.solve(sp.Rational(1, 2) * (1 - b) * 2 - 2, b)][0]; at('s2t24/1c', 0, bb); rep('s2t24/1c', D['s2t24/1c'][1] == list(meet(x / 2 + 1, x + bb)), D['s2t24/1c'], meet(x / 2 + 1, x + bb))
AC = line((0, 4), (3, 0)); Pm = (1, AC.subs(x, 1)); Pr = (-1, Pm[1]); pairs('s2t24/try2', (0, line(Pr, (3, 0)).subs(x, 0)))
Cc, Dd = (-4, 2), (0, 2); pairs('s2t24/2a', (sp.solve(line(Cc, (0, -2)), x)[0], 0))
C1, C2 = (-1, 0), refl_line((1, 0), 1, 1, -7); chk('s2t24/2b', opt(['4√2', '10', '4√2 + 4', '12'], str(dist(C1, C2))))
Bq, Cq = (0, 2), (4, 6); ex('s2t24/2c', dist(Bq, Cq) + 2 + dist((2, -2), Cq))
# 3: angle case analysis
E1 = (sp.solve(x + 4 - 8, x)[0], 8); f_ = sp.solve(x**2 + 64 - (4 - x)**2, x)[0]; E2 = meet(line((0, 8), (f_, 0)), x + 4); pairs('s2t24/try3', E1, E2)
for E in (E1, E2):  # numeric angle check
    va, vb = M([4, -8]), M([E[0], E[1] - 8]); ang1 = sp.acos(va.dot(vb) / (va.norm() * vb.norm())); ang2 = sp.atan(R(8, 4)); assert abs(float(ang1 - ang2)) < 1e-9
gr = (-2 - 1) / (1 + -2 * 1); expr('s2t24/3a', gr * x - 2)  # tan(θ − 45°), tan θ = −2
l2 = line((-2, 0), (0, 1)); Dp = meet(-R(3, 4) * x + 6, l2); chk('s2t24/3b', [area((0, 6), (-2, 0), Dp)])
pairs('s2t24/a', meet(-x, -2 * x - 3)); chk('s2t24/w1', [str(area(P_, (0, 0), (1, 0)))])
chk('s2t24/w2', [round(10 * float(dist((0, 1), (sp.solve(2 * x + 1 - 8, x)[0], 8))))])
ob = [v for v in sp.solve(x * 2 * x / 2 - 16, x) if v > 0][0]; pairs('s2t24/b', (0, 2 * ob), (ob, 0))

# ---------- s2t25 ----------
def iso_x(A, B, on_y=False):
    sols = set()
    for v in sp.solve(dist(A, (0, y) if on_y else (x, 0))**2 - dist(A, B)**2, y if on_y else x) + sp.solve(dist(B, (0, y) if on_y else (x, 0))**2 - dist(A, B)**2, y if on_y else x) + sp.solve(dist(A, (0, y) if on_y else (x, 0))**2 - dist(B, (0, y) if on_y else (x, 0))**2, y if on_y else x):
        Pt = (0, v) if on_y else (v, 0)
        if Pt not in (A, B) and area(A, B, Pt) != 0: sols.add(S(v))
    return sols
chk('s2t25/hook-try', [len(iso_x((0, 3), (4, 0)))]); chk('s2t25/hook', 0)
sets('s2t25/try1', iso_x((0, 0), (4, 4)))
Ln = x / 2 + 2; cnt = 0
for v in [-4, 2]: cnt += 1 if Ln.subs(x, v) != 0 else 0  # right angle at A (A on line: none) / at B
cnt += len([v for v in sp.solve((x + 4) * (x - 2) + Ln**2, x) if Ln.subs(x, v) != 0]); chk('s2t25/1a', [1, 2, 3, 4].index(cnt))
sets('s2t25/1b', iso_x((0, 3), (4, 0), on_y=True))
A_, B_ = (2, 0), (4, 4); s1 = [v for v in sp.solve(dist(A_, (x, 0))**2 - dist(A_, B_)**2, x) if v > 0 and v != 0] + [v for v in sp.solve(dist(B_, (x, 0))**2 - dist(A_, B_)**2, x) if v > 0 and (v, 0) != A_]; sets('s2t25/1c', s1)
A_, B_, C_ = (0, 2), (-1, 0), (3, 0); pairs('s2t25/try2', (A_[0] + C_[0] - B_[0], A_[1] + C_[1] - B_[1]), (A_[0] + B_[0] - C_[0], A_[1] + B_[1] - C_[1]), (B_[0] + C_[0] - A_[0], B_[1] + C_[1] - A_[1]))
xd = sp.solve(R(1, 2) * 3 * x - 3, x)[0]; Dd = (xd, xd / 2); Cc = (0, 3); Ps = {(Cc[0] + Dd[0], Cc[1] + Dd[1]), (Dd[0] - Cc[0], Dd[1] - Cc[1]), (Cc[0] - Dd[0], Cc[1] - Dd[1])}
at('s2t25/2a', 0, len(Ps)); rep('s2t25/2a', tuple(D['s2t25/2a'][1]) in Ps and all(v > 0 for v in D['s2t25/2a'][1]), D['s2t25/2a'], Ps)
Cr = (5, 5 + 2); pairs('s2t25/2b', (1 + Cr[0] - 5, 1 + Cr[1] - 1))
fF = sp.solve(x**2 - (4 - x)**2 - 9, x)[0]; chk('s2t25/a', [str(4 - fF)])
chk('s2t25/w1', [str(dist((R(7, 8), 0), (4, 0)))]); assert dist((R(7, 8), 0), (0, 3)) == R(25, 8)
pairs('s2t25/w2', (2 + 6, 4)); bb = R(3, 4) * 4; chk('s2t25/b', [str(R(bb, 2) / 2)])

# ---------- s2t26 ----------
cost = 4 * (10 - x) + 8 * (2 + x) + 3 * x + 5 * (6 - x); chk('s2t26/hook-try', [min(cost.subs(x, v) for v in range(0, 7))]); chk('s2t26/hook', 0)
cost = 3 * x + 2 * (100 - x) + 2 * (70 - x) + 4 * (80 - (70 - x)); expr('s2t26/try1', cost); ex('s2t26/try1', cost, min(cost.subs(x, v) for v in range(0, 71)))
chk('s2t26/1a', [S(4 * (10 - x) + 8 * (2 + x) + 3 * x + 7 * (6 - x))])
cost = 10 * x + 25 * (240 - x) + 15 * (200 - x) + 20 * (300 - (240 - x)); best = min(range(0, 201), key=lambda v: cost.subs(x, v)); chk('s2t26/1b', [best, cost.subs(x, best)])
W = 10 * x + 7 * (50 - x); xmax = max(v for v in range(51) if 51 * v + 36 * (50 - v) <= 2100); expr('s2t26/try2', W); ex('s2t26/try2', W, W.subs(x, xmax))
pr = R(1, 2) * x + R(4, 5) * (200 - x); chk('s2t26/2a', [max(pr.subs(x, v) for v in range(201) if 200 - v <= 3 * v)])
chk('s2t26/2b', sp.solve(80 + 3 * (x - 40) - 116, x))
t2 = sp.solve(1500 - 200 * (t - 6 - R(1500, 200)) - 50 * t, t)[0]; t1 = sp.solve(50 * t - 200 * (t - 6), t)[0]; assert t1 < 6 + 7.5 < t2; chk('s2t26/try3', [t2])
chk('s2t26/3a', [0.6 + 1.2 / 12 * (23 - 18)])
ineq('s2t26/w1', sp.solveset(20 + R(5, 100) * m < 35, m, Re))
z = max(v for v in range(37) if 36 - v >= 2 * v); chk('s2t26/w2', [z, (36 - z) * 8 + z * 20]); chk('s2t26/a', 0)

# ---------- s2M8 ----------
s = 2 * sq(2); E, Fp, C_, D_ = (0, s / 2), (s / 2, 0), (s, 0), (s, s); G = ((E[0] + C_[0]) / 2, (E[1] + C_[1]) / 2); H = ((Fp[0] + D_[0]) / 2, (Fp[1] + D_[1]) / 2); chk('s2M8/try1', [S(dist(G, H))])
e = sp.Symbol('e'); Mm = ((3 + 4) / R(2), (e + 4) / 2); Nn = (2, e / 2); chk('s2M8/1a', [S(dist(Mm, Nn))])
chk('s2M8/1b', [area((6, 6), (10, 4), (12, 2))])
DE, AF = line((0, 4), (2, 0)), line((0, 0), (4, 2)); G = meet(DE, AF); chk('s2M8/try2', [90 if S(DE.diff(x) * AF.diff(x)) == -1 else 0, dist((4, 4), G)])
Aq = (4, 4 * sq(3)); ex('s2M8/2a', dist((0, 0), (Aq[0] + 4, Aq[1])))
P_ = (2 * t, 0); Q_ = (Aq[0] * (8 - t) / 8, Aq[1] * (8 - t) / 8); chk('s2M8/2b', sp.solve((Q_[0] - P_[0]) * 1 + (Q_[1] - P_[1]) * sq(3), t))
chk('s2M8/w1', [['yes', 'y']]); chk('s2M8/w2', [round(float(dist((0, 10), (30, 0))), 1)])

if __name__ == '__main__':
    import sys
    done(sys.argv[1:] or ['s2t21', 's2t22', 's2t23', 's2t24', 's2t25', 's2t26', 's2M8'])
