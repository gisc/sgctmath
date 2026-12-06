# Independent checks for S2 Chapter 6 (s2t16, s2t17). Answers are recomputed with sympy and coordinates.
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

# ---------- s2t16 ----------
chk('s2t16/hook-try', [sq(60**2 + 45**2)]); chk('s2t16/hook', [i for i, s in enumerate([(5, 12, 13), (4, 5, 6), (6, 8, 9), (7, 8, 10)]) if is_right(*s)][0])
ex('s2t16/try1', sq(3**2 + 4**2), sq(4**2 - 3**2))
ex('s2t16/1a', sp.Rational(1, 2) * 9 * 12, sp.Rational(1, 2) * 9 * sq(12**2 - 9**2))
BD, CD = sq(15**2 - 12**2), sq(20**2 - 12**2); chk('s2t16/1b', [{(BD + CD) * 6, (CD - BD) * 6}])
# 1c: coordinates. B=(0,0), C=(9,0), A=(4.5, 9√3/2). P on BA at distance 9-2t from B, Q on BC at 2t.
def pq(tv):
    A = sp.Matrix([sp.Rational(9, 2), 9 * sq(3) / 2]); P = A * (9 - 2 * tv) / 9; Q = sp.Matrix([2 * tv, 0]); B = sp.Matrix([0, 0])
    return P, Q, B
roots = set()
for tv in sp.solve(((pq(t)[0] - pq(t)[1]).T * (pq(t)[2] - pq(t)[1]))[0], t) + sp.solve(((pq(t)[1] - pq(t)[0]).T * (pq(t)[2] - pq(t)[0]))[0], t):
    if 0 < tv < sp.Rational(9, 2): roots.add(float(tv))
chk('s2t16/1c', [roots])
# master 2: B=(-4,0), C=(4,0), A=(0,4), D=(-3,0)
A, D_ = sp.Matrix([0, 4]), sp.Matrix([-3, 0]); ad2 = (A - D_).dot(A - D_); chk('s2t16/try2', [ad2]); assert 1 + 49 == 2 * ad2
bc = 2 * 10 / 5; chk('s2t16/2a', [4, 3, 5, 4.5].index(math.sqrt(25 - bc**2)))
chk('s2t16/2b', [2 * sq(34) - 6, sp.Integer(2), sp.Integer(4), sp.Integer(8)].index(sq(100 - 36) - 6))
# 2c proof: numeric check of AD² = AC² + BD² on random triangles
for (cx, cy) in [(3, 5), (7, 2), (4, 4)]:
    C, A, B = sp.Matrix([0, 0]), sp.Matrix([cx, 0]), sp.Matrix([0, cy]); M = B / 2
    u = (B - A) / sq((B - A).dot(B - A)); Dp = A + u * (M - A).dot(u)
    assert S((Dp - A).dot(Dp - A) - (A - C).dot(A - C) - (Dp - B).dot(Dp - B)) == 0
seen.add('s2t16/2c')
chk('s2t16/try3', [['yes', 'y']]); assert is_right(20, 21, 29)
chk('s2t16/3a', [i for i, s in enumerate([(9, 40, 41), (6, 7, 9), (10, 20, 25), (8, 14, 16)]) if is_right(*s)][0])
chk('s2t16/3b', [4**2 - 1, 2 * 4, 4**2 + 1]); assert is_right(15, 8, 17)
ang = math.degrees(math.acos((30**2 + 40**2 - 49**2) / (2 * 30 * 40))); assert ang < 90; chk('s2t16/3c', [['smaller', 'smaller than 90', 'less', 'acute']])
chk('s2t16/a', [round(math.hypot(15, 7), 1)])
chk('s2t16/b', [str(pos((12 - x)**2 - 25 - x**2)[0])])
ex('s2t16/w1', sq(12**2 - 5**2)); chk('s2t16/w2', [sq(13**2 - 12**2)])
h = sq(13**2 - 5**2); chk('s2t16/c', [sp.Rational(1, 2) * 10 * h])

# ---------- s2t17 ----------
chk('s2t17/hook-try', [sq(16**2 + (2 * 3 * 4 / 2)**2)]); chk('s2t17/hook', 0)
assert min(math.hypot(16, s) + 12 - s for s in [i / 10 for i in range(121)]) == 20
chk('s2t17/try1', pos(x**2 + 3**2 - (9 - x)**2))
e = pos(x**2 + 4 - (6 - x)**2)[0]; chk('s2t17/1a', [str(sp.Rational(1, 2) * 2 * e)])
chk('s2t17/1b', [float(pos(x**2 + (sq(3**2 + 4**2) - 3)**2 - (4 - x)**2)[0])])
chk('s2t17/1c', pos(x**2 - 9 - (9 - x)**2))
L, W, H = 7, 5, 9; chk('s2t17/try2', [min(sq((p + q)**2 + r**2) for p, q, r in itertools.permutations([L, W, H]))])
chk('s2t17/2a', [17, 18, 19, 20].index(sq(8**2 + 15**2)))
chk('s2t17/2b', [14, 15, 16, 17].index(sq(8**2 + (3 * (sp.Rational(7, 2) + sp.Rational(3, 2)))**2)))
chk('s2t17/2c', [4, 4.3, 5, 6].index(float(2 * sq(2**2 + sp.Rational(3, 2)**2))))
chk('s2t17/2d', [sq(9**2 + (4 + 8)**2)])
# master 3: B=(0,0), C=(12,0), A=(12,5); P=(2t,0)
A = sp.Matrix([12, 5]); P = sp.Matrix([2 * t, 0]); B = sp.Matrix([0, 0]); d2 = lambda U, V: (U - V).dot(U - V)
ts = set()
for eq in [d2(A, P) - d2(B, P), d2(B, P) - d2(A, B), d2(A, P) - d2(A, B)]:
    ts |= {r for r in sp.solve(eq, t) if r > 0}
chkset('s2t17/try3', ts)
A = sp.Matrix([16, 8]); P = sp.Matrix([4 * t, 0]); ts = set()
for eq in [d2(A, P) - d2(B, P), d2(A, P) - d2(A, B)]: ts |= {r for r in sp.solve(eq, t) if r > 0}
assert ts == {sp.Rational(5, 2), 8}; chk('s2t17/3a', 3)
# 3b: D=(0,0), A=(0,4), C=(3,0), B=(-7,0); P = C - (2t, 0)
A, C = sp.Matrix([0, 4]), sp.Matrix([3, 0]); P = C - sp.Matrix([2 * t, 0]); ts = set()
for eq in [d2(C, P) - d2(C, A), d2(A, P) - d2(A, C), d2(P, A) - d2(P, C)]: ts |= {r for r in sp.solve(eq, t) if 0 < r <= 5}
chkset('s2t17/3b', ts)
# 3c: C=(0,0), A=(0,8), B=(6,0). Path A→C→B→A, length 24.
A, C, B = (0, 8), (0, 0), (6, 0)
def ptime(tv):
    if tv <= 8: return (0, 8 - tv)
    if tv <= 14: return (tv - 8, 0)
    f = (tv - 14) / 10; return (6 - 6 * f, 8 * f)
hits = []
for k in range(1, 24000):
    tv = k / 1000; p = ptime(tv)
    if abs(math.dist(p, A) - math.dist(p, B)) < 2e-3: hits.append(tv)
groups = sorted({round(h, 1) for h in hits}); assert any(abs(g - 6.25) < 0.1 for g in groups) and any(abs(g - 19) < 0.1 for g in groups) and len({round(g) for g in groups}) == 2
chk('s2t17/3c', 2)
fd = pos(x**2 - 16 - (8 - x)**2)[0]; chk('s2t17/a', [sp.Rational(1, 2) * fd * 4])
chk('s2t17/b', [round(14.6 - math.hypot(24 / 3, 10), 1)])
cands = [math.hypot(15, 5), math.hypot(10, 15), math.hypot(20, 5)]; assert abs(min(cands) - 5 * math.sqrt(10)) < 1e-9
chk('s2t17/w1', [2 * math.sqrt(5), 5 * math.sqrt(10), 5 * math.sqrt(5), 2 * math.sqrt(10)].index(5 * math.sqrt(10)))
chk('s2t17/w2', [sq(16**2 + 12**2)]); assert abs(0.5 * math.pi * 32 / math.pi - 16) < 1e-12

if __name__ == '__main__':
    import sys
    done(sys.argv[1:] or ['s2t16', 's2t17'])
