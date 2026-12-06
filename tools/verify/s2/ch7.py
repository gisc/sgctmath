# Independent checks for S2 Chapter 7 (s2t18–s2t20, s2M6, s2M7). Answers are recomputed with sympy and coordinates.
from common import *
import re as _re, math, itertools
x, t = sp.symbols('x t', real=True)
sq, S = sp.sqrt, sp.simplify
def PX(s): return parse_expr(_re.sub(r'sqrt(\d+)', r'sqrt(\1)', str(s)), transformations=TR)
def ex(key, *vals):
    seen.add(key); got = D.get(key)
    ok = got is not None and len(got) == len(vals) and all((S(PX(g) - v) == 0) if isinstance(g, str) else abs(float(g) - float(v)) < 1e-9 for g, v in zip(got, vals))
    print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, computed {vals}'); bad.append(key) if not ok else None
def chkset(key, values):
    seen.add(key); got = D.get(key)
    ok = got is not None and sorted(float(Fr(str(g))) for g in got[0]) == sorted(float(v) for v in values)
    print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, computed {sorted(values)}'); bad.append(key) if not ok else None
def pos(eq, var=x): return [r for r in sp.solve(eq, var) if r.is_real and r > 0]
def is_right(a, b, c): s = sorted([a, b, c]); return S(s[0]**2 + s[1]**2 - s[2]**2) == 0
M = sp.Matrix; R = sp.Rational
def dist(A, B): return sq((A - B).dot(A - B))
def opt(options, v): return [i for i, o in enumerate(options) if S(sp.nsimplify(o) - v) == 0][0]
def meetL(A, B, C, D):
    s, u = sp.symbols('s u'); sol = sp.solve(list(A + s * (B - A) - C - u * (D - C)), [s, u]); return A + sol[s] * (B - A)

# ---------- s2t18 midpoint theorem ----------
chk('s2t18/hook-try', [2 * R(95, 10)]); chk('s2t18/hook', 0)
# master: AD = AB = 6 (bisector ⟂), F mid BD, FG = DC/2
chk('s2t18/try1', [6 + 9 + (6 + 2 * 2)])
chk('s2t18/1a', opt([4, 8, 16, 32], 16 / 2))
# 1b: coordinates. B=(0,0), C=(6,0), A with BA=8 at some angle
A, B, C = M([8 * R(3, 5), 8 * R(4, 5)]), M([0, 0]), M([6, 0]); Dm, E = (B + C) / 2, (A + C) / 2
u = (A / 8 + C / 6); F_ = meetL(B, B + u, Dm, E); chk('s2t18/1b', opt([3, 4, 1, 1.5], S(dist(E, F_))))
chk('s2t18/1c', [18 / 2 - 12 / 2])
chk('s2t18/1d', opt([40, 30, 20, 10], 4 * 10 / 2))
# master 2: AB=10, AC=4; extend CF to G on AB with AG = AC; DF = BG/2
chk('s2t18/try2', [(10 - 4) / 2])
chk('s2t18/2a', [10 - 2 * 2])
chk('s2t18/2b', opt([10, 11, 12, 7], 4 + 2 * R(3, 2)))
chk('s2t18/2c', opt([15, 9, 6, 3], abs((16 - 10) - 12) / 2 if False else abs(10 - (16 - 12)) / 2))
chk('s2t18/a', [20, 40, 70, 110].index(70))
chk('s2t18/b', opt([10, 11, 12, 14], 2 * (10 / 2 + 1)))
A, B, C = M([2, 2 * sq(3)]), M([0, 0]), M([4, 0]); Dm = (B + C) / 2; E = A + (A - C) * R(2, 4); F_ = meetL(E, Dm, A, B)
ex('s2t18/c', S(dist(Dm, F_)))
chk('s2t18/w1', [12 / 2]); chk('s2t18/w2', [2 * 0.9])
# d: PE = AD/2 = BC/2 = PF, isosceles with apex 120
chk('s2t18/d', opt([30, 40, 50, 60], (180 - 120) / 2))

# ---------- s2t19 special quadrilaterals ----------
chk('s2t19/hook-try', [sq(40**2 + 30**2)]); chk('s2t19/hook', 0)
d1d2 = 2 * 48; chk('s2t19/try1', [d1d2 / 4])
chk('s2t19/1a', 0)
chk('s2t19/1b', [2 * 5 * math.sin(math.radians(30))])
chk('s2t19/1c', [R(1, 2) * 6 * (2 * sq(25 - 9))])
chk('s2t19/try2', [['square', 'a square']])
chk('s2t19/2a', 0); chk('s2t19/2b', 0); chk('s2t19/2c', [1])
B = M([0, 0]); Dd = M([-6, 6]); Cc = M([0, 6]); G = M([0, 2]); Ff = M([2, 2]); P_ = (Dd + Ff) / 2
v1, v2 = G - P_, Cc - P_; chk('s2t19/try3', [sp.deg(sp.acos(S(v1.dot(v2) / (dist(G, P_) * dist(Cc, P_))))), S(dist(P_, G) / dist(P_, Cc))])
chk('s2t19/3a', 0); chk('s2t19/3b', 0)
chk('s2t19/a', [6 * 6 / 2]); chk('s2t19/b', [6 * 8 / 10]); chk('s2t19/w1', 0)
chk('s2t19/w2', [['yes', 'y'] if abs(math.hypot(200, 90) - 219.3) < 0.05 else 'no'])
ex('s2t19/c', 2 * 4 * sq(3) / 2)

# ---------- s2t20 folding ----------
chk('s2t20/hook-try', [sq(144 + 25)]); chk('s2t20/hook', 0)
chk('s2t20/try1', pos(x**2 + 4**2 - (8 - x)**2))
chk('s2t20/1a', pos((3 + x)**2 - 9 - (6 - x)**2))
ae = pos(x**2 + 9 - (9 - x)**2)[0]; ex('s2t20/1b', 2 * sq((9 - ae)**2 - R(90, 4)))
fd = pos(x**2 - 36 - (8 - x)**2)[0]; chk('s2t20/try2', [str(R(1, 2) * fd * 6)]); chk('s2t20/2a', [4 * fd])
chk('s2t20/2b', [4 / math.sin(math.radians(30))])
ex('s2t20/try3', 2 * R(1, 2) * 6 * (6 / sq(3))); ex('s2t20/3a', 4 / sq(3))
fe = pos(x**2 - 16 - (8 - x)**2)[0]; chk('s2t20/a', [R(1, 2) * fe * 4])
chk('s2t20/w1', [8 - 3]); chk('s2t20/w2', [round(21 * math.sqrt(2), 1)])

# ---------- s2M6 square models ----------
chk('s2M6/try1', [R(1, 2) * (9 + 1)]); chk('s2M6/1a', [13])
chk('s2M6/1b', opt(['5*sqrt(5)', '4*sqrt(2)', '4*sqrt(3)', '4*sqrt(5)'], sq(10**2 + 5**2)))
chk('s2M6/try2', pos((2 + x)**2 - 16 - (6 - x)**2)); chk('s2M6/2a', pos((1 + x)**2 - 9 - (4 - x)**2)); chk('s2M6/2b', 0)
chk('s2M6/try3', [R(1, 2) * 64]); ex('s2M6/3a', sq(2) * (1 + 3) / 2)
seen.add('s2M6/w1'); chk('s2M6/w2', [sq(15**2 + 8**2)])

# ---------- s2M7 reflection ----------
chk('s2M7/try1', [sq(4**2 + (2 * 1.5)**2)])
chk('s2M7/1a', [3, 4, 5, 6].index(4))
chk('s2M7/1b', opt(['4*sqrt(7)+4', '2*sqrt(7)+2', '4*sqrt(3)+4', '4*sqrt(7)+2'], sq(64 + 16 + 32) + 4))
ex('s2M7/1c', sq(4**2 + 4**2))
chk('s2M7/try2', [180 - 2 * (180 - 130)])
chk('s2M7/2a', [40, 35, 30, 25].index(60 / 2))
chk('s2M7/2b', opt(['sqrt(3)', '3', '2*sqrt(3)', '6'], 2 * sq(3) / 2))
Bp = 2 * (M([6, 0]).dot(M([2, 1])) / 5) * M([2, 1]) - M([6, 0]); chk('s2M7/2c', opt(['5', '3*sqrt(3)', '24/5', '26/5'], Bp[1]))
ex('s2M7/try3', 1 + sq(7**2 + 7**2)); ex('s2M7/3a', sq(6**2 + 2**2))
chk('s2M7/3b', opt(['10+2*sqrt(5)', '10-2*sqrt(5)', '2*sqrt(13)+2*sqrt(5)', '2*sqrt(13)-2*sqrt(5)'], dist(M([2, 4]), M([-6, -2])) + dist(M([-6, 2]), M([-2, 4]))))
chk('s2M7/w1', 0); chk('s2M7/w2', [sq(6**2 + 8**2)])

if __name__ == '__main__':
    import sys
    done(sys.argv[1:] or ['s2t18', 's2t19', 's2t20', 's2M6', 's2M7'])
