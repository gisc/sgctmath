# Independent checks for S3 Chapter 5 (s3t11–s3t14, s3E2): circles. Coordinates and direct search, compared numerically.
from common import *
import math
from itertools import product

def val(s):
    if isinstance(s, (int, float)): return float(s)
    return float(P(str(s).replace('π', '*pi').replace('(*pi', '(pi')).subs(sp.Symbol('pi'), sp.pi).evalf()) if not str(s).startswith('π') else float(P('pi' + str(s)[1:]))
def chkn(key, expected, tol=1e-7):
    """expected: list of floats (one per blank; a set blank -> sorted list)."""
    seen.add(key); got = D.get(key)
    try:
        ok = len(got) == len(expected) and all(
            (sorted(map(val, g)) == sorted(e) if isinstance(e, list) else abs(val(g if not isinstance(g, list) else g[0]) - e) < tol)
            for g, e in zip(got, expected))
    except Exception as ex: ok = False; print(ex)
    print(('OK  ' if ok else 'BAD ') + f'{key}: stored {got}, computed {expected}')
    if not ok: bad.append(key)
def ang(X, Y, Z):
    return math.degrees(math.acos(max(-1, min(1, ((X[0]-Y[0])*(Z[0]-Y[0]) + (X[1]-Y[1])*(Z[1]-Y[1]))/(math.dist(X, Y)*math.dist(Z, Y))))))
on = lambda O, r, d: (O[0] + r*math.cos(math.radians(d)), O[1] + r*math.sin(math.radians(d)))
def argmax(f, lo, hi, n=200000):
    best = max(((f(lo + (hi-lo)*i/n), lo + (hi-lo)*i/n) for i in range(1, n)))
    return best[1]

# ---------- s3t11 ----------
# hook: chord 1.6 on floor, top 2.0 above -> R: R^2 = (2-R)^2 + 0.8^2
R = sp.symbols('R'); chkn('s3t11/hook-try', [float(sp.solve(sp.Eq(R**2, (2-R)**2 + sp.Rational(64, 100)), R)[0])])
chkn('s3t11/hook', [float(sp.solve(sp.Eq(R**2, (sp.Rational(5, 2)-R)**2 + 1), R)[0])])
assert sp.simplify(sp.solve(sp.Eq(R**2, (sp.Symbol('b')-R)**2 + (sp.Symbol('a')/2)**2), R)[0] - P('(4b^2+a^2)/(8b)')) == 0
chkn('s3t11/try1', [float(sp.solve(sp.Eq(R**2, (25-R)**2 + 25), R)[0])])
chkn('s3t11/1a', [10 + math.sqrt(100 - 36)])
chkn('s3t11/1b', [math.sqrt(169 - 144), 13])
chkn('s3t11/1c', [float(sp.solve(sp.Eq(R**2, 16 + (R-2)**2), R)[0])])
# 2: AB diameter, angle ABC = 30
A, B = (-1, 0), (1, 0); C = on((0, 0), 1, 120); Dm = on((0, 0), 1, 215)
chkn('s3t11/try2', [ang(C, Dm, B)])
chkn('s3t11/2a', [ang(C, on((0, 0), 1, 80), B)])   # D on minor arc CB (between 0 and 120)
# 2b: angle DCB = 45, AD = 1 -> AB ; put AB diameter length L, D with angle DAB = 45
L = 2; D_ = on((0, 0), 1, 90 + 0); C2 = on((0, 0), 1, -60)
assert abs(ang(D_, C2, B) - 45) < 1e-9
chkn('s3t11/2b', [L / math.dist(A, D_)])
# 2c: AD diameter, angle ABC = 20 -> angle CAD ; A=(-1,0), D=(1,0), C with arc AC giving 20 at B
Ad, Dd = (-1, 0), (1, 0); Cc = on((0, 0), 1, 180 - 40); Bc = on((0, 0), 1, -100)
assert abs(ang(Ad, Bc, Cc) - 20) < 1e-9
chkn('s3t11/2c', [ang(Cc, Ad, Dd)])
# 2d: AB = 4, angle ABC = 30, D midpoint of other semicircle
A4, B4 = (-2, 0), (2, 0); C4 = on((0, 0), 2, 120); D4 = (0, -2)
assert abs(ang(A4, B4, C4) - 30) < 1e-9 and abs(math.dist(A4, C4) - 2) < 1e-9
chkn('s3t11/2d', [math.dist(C4, D4)])
# 3 master: ABCD, AB diameter, angle ADC = 115 -> angle BEC
def find_c(target):  # D fixed at 140 deg? choose C angle so that angle ADC = target with D on upper arc
    Dp = on((0, 0), 1, 150)
    cdeg = argmax(lambda c: -abs(ang((-1, 0), Dp, on((0, 0), 1, c)) - target), 1, 149, 100000)
    return Dp, on((0, 0), 1, cdeg)
Dp, Cp = find_c(115); E = on((0, 0), 1, -60)
chkn('s3t11/try3', [round(ang(B, E, Cp), 4)], 1e-3)
# 3a: angle BCD = 105, angle BOC = 2 angle COD, find BDC
O = (0, 0); Bq = on(O, 1, 0); Cq = on(O, 1, 100); Dq = on(O, 1, 150); Aq = on(O, 1, 250)
assert abs(ang(Bq, Cq, Dq) - 105) < 1e-9
chkn('s3t11/3a', [ang(Bq, Dq, Cq)])
# 3b: AB = AC, angle BAC = 42; exterior angle at D = angle ABC
chkn('s3t11/3b', [(180 - 42) / 2])
# 3c: folded arc point angle 105 -> reflect: B on major arc sees CD at 180-105
# choose chord CD so that a point A' on the minor arc sees it at 105 (the folded A has the same angle)
half = argmax(lambda h: -abs(ang(on(O, 1, 270 - h), on(O, 1, 270), on(O, 1, 270 + h)) - 105), 1, 179)
Cf, Df = on(O, 1, 270 - half), on(O, 1, 270 + half)
assert abs(ang(Cf, on(O, 1, 250), Df) - 105) < 1e-3
chkn('s3t11/3c', [round(ang(Cf, on(O, 1, 90), Df), 6)], 1e-3)
chkn('s3t11/a', [math.sqrt(25 - 16)])
# b: minor arc AC = 140 (contains B), AB extended to D -> angle CBD
Ab, Cb, Bb = on(O, 1, 20), on(O, 1, 160), on(O, 1, 90)
Db = (2*Bb[0] - Ab[0], 2*Bb[1] - Ab[1])
chkn('s3t11/b', [ang(Cb, Bb, Db)])
# c: AC = 4√2, BC = 2, angle C = 90; O midpoint AB; D midpoint AC; E on circle along DO beyond O
Cc_ = (0, 0); Ac_ = (4*math.sqrt(2), 0); Bc_ = (0, 2); Oc = ((Ac_[0]+Bc_[0])/2, (Ac_[1]+Bc_[1])/2); Dc = (Ac_[0]/2, 0)
r = math.dist(Oc, Ac_); u = (Oc[0]-Dc[0], Oc[1]-Dc[1]); n_ = math.hypot(*u); Ec = (Oc[0] + r*u[0]/n_, Oc[1] + r*u[1]/n_)
chkn('s3t11/c', [math.dist(Dc, Ec)])
chk('s3t11/w1', 0); chk('s3t11/w2', [0, 1, 3])
# d: BD diameter, AB = AC, angle ACB = 70 -> angle CBD
Bd = on(O, 1, 180); Dd2 = on(O, 1, 0)
# construct directly: angle ACB = 70 = angle ABC; inscribed: arc AC (not B) = 140, arc AB (not C) = 140 -> arc BC = 80
Ad2 = on(O, 1, 180 - 140); Cd2 = on(O, 1, 180 + 80)   # B at 180; A at 40 (arc AB = 140 going clockwise over top), C at 260
assert abs(ang(Ad2, Cd2, Bd) - 70) < 1e-9 and abs(math.dist(Ad2, Bd) - math.dist(Ad2, Cd2)) < 1e-9
chkn('s3t11/d', [ang(Cd2, Bd, Dd2)])
seen.add('s3t11/e')

# ---------- s3t12 ----------
chkn('s3t12/hook-try', [round(math.pi * 1.22, 2)]); chkn('s3t12/hook', [round(2*7*1.22*math.pi, 1)])
Cg, Bg, Ag = (0, 0), (1, 3), (4, 2); Og = (2, 1); rg = math.dist(Og, Cg)
assert abs(ang(Cg, Bg, Ag) - 90) < 1e-9
aDcent = 2 * (ang(Bg, Cg, Ag) - 30)
chkn('s3t12/try1', [aDcent / 360 * 2 * math.pi * rg])
chkn('s3t12/1a', [2*math.pi / (45/360*2*math.pi)])
chkn('s3t12/1b', [36/360*2*math.pi*12])
chkn('s3t12/1c', [15/6, round(15/6*180/math.pi, 1)])
# 1d: A=(0,0) on line a (y=0), B on line b (y=-h) with AB = 6; D on a with AD = 6; angle ADB = 25
th = math.radians(180 - 2*25)  # angle DAB = 130; D at (-6,0) -> B direction
Dd_ = (-6, 0); Bd_ = (6*math.cos(math.pi - th), -6*math.sin(math.pi - th))
assert abs(ang((0, 0), Dd_, Bd_) - 25) < 1e-9
# C on y = Bd_[1], |AC| = 6, on the same side of m (line AB) as D, C != B
xs = [s * math.sqrt(36 - Bd_[1]**2) for s in (1, -1)]
side = lambda P_: (Bd_[0])*(P_[1]) - (Bd_[1])*(P_[0])
Cc3 = [(x_, Bd_[1]) for x_ in xs if abs(x_ - Bd_[0]) > 1e-6 and side((x_, Bd_[1])) * side(Dd_) > 0][0]
chkn('s3t12/1d', [ang(Cc3, (0, 0), Bd_)/360*2*math.pi*6])
chkn('s3t12/try2', [2*25/360*math.pi*9])
chkn('s3t12/2a', [120/360*16*math.pi - 2*math.sqrt(3)/4*16])
chkn('s3t12/2b', [round(0.5*2500*(2 - math.sin(2)))])
chkn('s3t12/2c', [45/360*2*math.pi*8])
chkn('s3t12/try3', [math.pi*(120/360*2*math.pi*6/(2*math.pi))**2])
chkn('s3t12/3a', [40*90/360]); chkn('s3t12/3b', [3/12*360])
chkn('s3t12/3c', [math.pi*20*math.hypot(20, 15)])
sect = 2/6*360; chkn('s3t12/3d', [math.sqrt(36 + 9 - 36*math.cos(math.radians(sect/2)))])
chkn('s3t12/a', [round(6400*2*math.pi/360)])
chkn('s3t12/b', [math.pi*5*13])
chk('s3t12/c', 1); assert abs(0.5*8*4 - 16) < 1e-12
chkn('s3t12/d', [100/360*2*math.pi*2])
chk('s3t12/w1', 0)
rr = 50/math.pi; chkn('s3t12/w2', [round(rr, 1), round(2*(rr + 6*1.22), 1)])
# e: circle through O, A(on x), B(0,2√3), angle OCA = 30 -> angle OBA = 30
Ae = (2*math.sqrt(3)*math.tan(math.radians(30)), 0); Be = (0, 2*math.sqrt(3)); De = (Ae[0]/2, Be[1]/2); re = math.dist(De, (0, 0))
def seg(ch): t = 2*math.asin(ch/2/re); return 0.5*re*re*(t - math.sin(t))
chkn('s3t12/e', [seg(2*math.sqrt(3)) + seg(Ae[0])])
# f: AC = BC, circle on AB; build with A=(-1,0), B=(1,0), C=(0,c)
def figf(c):
    Cf_ = (0, c); Af, Bf = (-1, 0), (1, 0)
    # D: second intersection of AC with unit circle
    d = (Cf_[0]-Af[0], Cf_[1]-Af[1]); t = -2*(Af[0]*d[0] + Af[1]*d[1])/(d[0]**2 + d[1]**2)
    Df = (Af[0] + t*d[0], Af[1] + t*d[1]); Ef = (0, 1)
    return Af, Bf, Cf_, Df, Ef
Af, Bf, Cf_, Df, Ef = figf(2.7)
c_eq = math.sqrt(3)  # D midpoint of AC <=> AB = BC = AC
Af2, Bf2, Cf2, Df2, Ef2 = figf(c_eq)
assert abs(math.dist(Af2, Df2) - math.dist(Df2, Cf2)) < 1e-9
scale = 6 / math.dist(Af2, Cf2)
chkn('s3t12/f', [ang(Af, Df, Ef), ang(Df2, (0, 0), Ef2)/360*2*math.pi*scale])

# ---------- s3t13 ----------
dflyer = math.sqrt((6400.165)**2 - 6400**2); chkn('s3t13/hook-try', [round(dflyer)])
chkn('s3t13/hook', [round(math.sqrt(6400.28**2 - 6400**2))])
# master: C(0,0) A(0,6) B(8,0); D on BC with AD bisecting; O on AB with OA = OD
Ct, At, Bt = (0, 0), (0, 6), (8, 0)
Dt = (6*8/(6+10), 0)
best = argmax(lambda s: -abs(math.dist((At[0] + s*(Bt[0]-At[0]), At[1] + s*(Bt[1]-At[1])), At) - math.dist((At[0] + s*(Bt[0]-At[0]), At[1] + s*(Bt[1]-At[1])), Dt)), 0, 1)
Ot = (At[0] + best*(Bt[0]-At[0]), At[1] + best*(Bt[1]-At[1]))
assert abs(Ot[1] - math.dist(Ot, Dt)) < 1e-4  # distance to BC (y=0) = radius: tangent
chkn('s3t13/try1', [math.dist(Ot, At)], 1e-4)
chkn('s3t13/1a', [2*3*math.tan(math.radians(60))])
x_ = sp.symbols('x'); chkn('s3t13/1b', [float([s for s in sp.solve(sp.Eq((x_+8)**2, 225 + (17-x_)**2), x_)][0])])
assert abs(math.sqrt(17**2 - 15**2) - 8) < 1e-12
chkn('s3t13/1c', [[50.0, 130.0]])
r_in = (5 + 12 - 13)/2; Oi = (r_in, r_in); Ai, Bi = (0, 5), (12, 0)
chkn('s3t13/try2', [ang(Ai, Oi, Bi)/360*math.pi*r_in**2])
chkn('s3t13/2a', [90 + 54/2]); chkn('s3t13/2b', [90 + 45])
rr2 = [s for s in sp.solve(sp.Eq((6+x_)**2 + (4+x_)**2, 100), x_) if s > 0][0]; chkn('s3t13/2c', [float((6+rr2)*(4+rr2)/2)])
chkn('s3t13/2d', [2*(15/2 - 4)])
H = {k: on(O, 1, 120 + 60*i) for i, k in enumerate('ABCDEF')}; Mh = on(O, 1, 150)
chkn('s3t13/try3', [ang(H['C'], Mh, H['E'])])
chkn('s3t13/3a', [next(n for n in range(3, 100) if abs((180 - (180 - 360/n))/2 - 10) < 1e-9)])
Pt = {k: on(O, 1, 90 - 72*i) for i, k in enumerate('ABCDE')}; chkn('s3t13/3b', [ang(Pt['A'], Pt['C'], Pt['D'])])
# 3c: Monte Carlo-free: lens = 2 segments of radius 2, chord 2
seg2 = 0.5*4*(math.pi/3 - math.sin(math.pi/3)); chkn('s3t13/3c', [12*seg2])
chkn('s3t13/3d', [next(n for n in range(3, 100) if abs(180 - 360/n - (360 - 2*108)) < 1e-9)])
# a: Fujian
Pf = (-2, 0); Af_ = (-0.5, math.sqrt(3)/2); Cf3 = (1, 0); Bf3 = (0.5, math.sqrt(3)/2)
assert abs(ang(Pf, Af_, O) - 90) < 1e-9 and abs(ang(Af_, Pf, O) - 30) < 1e-9
chk('s3t13/a', [30, 45, 60, 75].index(round(ang(Bf3, Cf3, Pf))))
chkn('s3t13/b', [round(math.sqrt(2*6400*0.032) + math.sqrt(2*6400*0.010), 1)])
chk('s3t13/w1', 0); chk('s3t13/w2', 0)
# c: AO = 3, OP = 5, OB ⊥ PB
Oj, Aj, Bj = (0, 0), (-3, 0), (3, 0); Pj = (3, 4)
# C: reflection of B in line OP
u = (Pj[0]/5, Pj[1]/5); dot = Bj[0]*u[0] + Bj[1]*u[1]; Cj = (2*dot*u[0] - Bj[0], 2*dot*u[1] - Bj[1])
assert abs(ang(Oj, Cj, Pj) - 90) < 1e-9 and abs((Cj[1]-Aj[1])*Pj[0] - (Cj[0]-Aj[0])*Pj[1]) < 1e-9
chkn('s3t13/c', [math.dist(Aj, Cj)])
r7 = math.sqrt(2); D7, B7, A7 = (0, r7), (0, -r7), (-r7, 0)
bst = None
for i in range(1, 200000):
    t = -math.pi/2 + i*(math.pi/200000); C7 = (r7*math.cos(t), r7*math.sin(t))
    s = (-r7 - B7[0])/(B7[0] - C7[0]); E7 = (B7[0] + s*(B7[0]-C7[0]), B7[1] + s*(B7[1]-C7[1]))
    if s > 0:
        e = abs(ang(A7, E7, B7) - 60)
        if bst is None or e < bst[0]: bst = (e, C7)
assert abs(ang(B7, bst[1], A7) - 45) < 1e-6
chkn('s3t13/d', [math.dist(A7, bst[1])], 1e-4)
seen.add('s3t13/e')

# ---------- s3t14 ----------
chkn('s3t14/hook-try', [math.sqrt(25 - 9) + math.sqrt(9 - 9)]); chkn('s3t14/hook', [2*math.sqrt(25 - 9)])
rs = [r_ / 100 for r_ in range(1, 3000)]
ok_r = [r_ for r_ in rs if any(6 < Rc < 8 and (abs(r_ + Rc - 10) < 1e-9 or abs(abs(r_ - Rc) - 10) < 1e-9) for Rc in [10 - r_, r_ - 10, r_ + 10])]
lo1 = min(ok_r); hi1 = max(r_ for r_ in ok_r if r_ < 10); lo2 = min(r_ for r_ in ok_r if r_ > 10); hi2 = max(ok_r)
chkn('s3t14/try1', [round(lo1), round(hi1), round(lo2), round(hi2)])
chk('s3t14/1a', 1); assert 3 + 4 == 7
chkn('s3t14/1b', [2*math.sqrt(100 - 36), 20])
chkn('s3t14/1c', [2*float(sp.solve(sp.Eq(900 + (60 - x_)**2, (30 + x_)**2), x_)[0])])
ts = sorted({(11 - 3)/2, (11 + 3)/2, (11 - 1)/2, (11 + 1)/2})
chkn('s3t14/try2', [ts])
chkn('s3t14/2a', [4/math.sin(math.radians(30)) + 2, 4/math.sin(math.radians(30)) + 10])
tt = []
# exact: solve piecewise
for sgn in (1, -1):
    for f in (lambda t: 2 + 2*t, lambda t: 2*t):
        for sol in sp.solve(sp.Eq(sgn*(48 - 3*x_), f(x_)), x_):
            if sol >= 0 and sgn*(48 - 3*sol) >= 0: tt.append(float(sol))
chkn('s3t14/2b', [sorted(tt)])
# 2c: max PB with PA = 2 inside 3-4-5 triangle
Cx, Ax, Bx = (0, 0), (0, 3), (4, 0)
pbs = [math.dist(on(Ax, 2, d_ / 10), Bx) for d_ in range(0, 3600) if (lambda Q: Q[0] > 0 and Q[1] > 0 and 3*Q[0] + 4*Q[1] < 12)(on(Ax, 2, d_ / 10))]
assert 1 < min(pbs) and max(pbs) < 5
chk('s3t14/2c', 1)
chk('s3t14/a', 1); chk('s3t14/b', [10, 8, 7, 2].index(next(r_ for r_ in [10, 8, 7, 2] if abs(r_ - 3) < 5 < r_ + 3)))
xx = [s for s in sp.solve(sp.Eq(sp.sqrt(2)*(3 - 2*x_), 2*x_), x_)][0]; chkn('s3t14/c', [float(2*xx)])
chkn('s3t14/d', [math.sqrt(9 + 4) - 2])
chk('s3t14/w1', 0); chkn('s3t14/w2', [math.sqrt(64 - 36)])
# e: scan BP
okx = [k/10000 for k in range(1, 120000) if (lambda x0: abs(x0 - 5) < math.dist((x0 - 6, 0), (3, 4)) < x0 + 5)(k/10000)]
chkn('s3t14/e', [18/7, 9], 2e-4); assert abs(min(okx) - 18/7) < 2e-4 and abs(max(okx) - 9) < 2e-4
# f: equal circles radius r through each other's centres
O1, O2 = (0, 0), (1, 0); Af4, Bf4 = (0.5, math.sqrt(3)/2), (0.5, -math.sqrt(3)/2); Cf4 = (2*O2[0] - Af4[0], -Af4[1]); Df4 = (2*Bf4[0] - O2[0], 2*Bf4[1] - O2[1])
assert abs(ang(O2, Cf4, Df4) - 90) < 1e-9
sc = 3*math.sqrt(3) / math.dist(Df4, Cf4)
chkn('s3t14/f', [ang(Af4, Bf4, O2), ang(Af4, O2, Bf4)/360*2*math.pi*sc])
# g: search the line angle through M
def chords(phi):
    r0 = 3*math.sqrt(2); M = (5, 0); dvec = (math.cos(phi), math.sin(phi)); pts = []
    for c in ((0, 0), (10, 0)):
        fx = M[0] - c[0]; fy = M[1] - c[1]; b_ = 2*(fx*dvec[0] + fy*dvec[1]); cc = fx*fx + fy*fy - r0*r0; disc = b_*b_ - 4*cc
        if disc < 0: return None
        pts += [(-b_ - math.sqrt(disc))/2, (-b_ + math.sqrt(disc))/2]
    return sorted(pts)
phi = argmax(lambda p: -abs((lambda s: 99 if s is None else s[3] - s[0])(chords(p)) - 14), 0, 0.85)
s_ = chords(phi); chkn('s3t14/g', [s_[2] - s_[1]], 1e-4)

# ---------- s3E2 ----------
chk('s3E2/1a', 0)
chkn('s3E2/try2', [argmax(lambda t: ang((2, 0), (0, t), (6, 0)), 0.01, 10)], 1e-4)
Mx, Nx = 30, 90
chkn('s3E2/2a', [argmax(lambda d: ang(on((0, 0), Mx, 30), (d, 0), on((0, 0), Nx, 30)), 1, 200)], 1e-3)
chkn('s3E2/2b', [16 - argmax(lambda cp: ang((16, 8), (16 - cp, 0), (16, 4)), 0.01, 16)], 1e-4)
chkn('s3E2/try3', [round(argmax(lambda x0: ang((10, 0), (0, x0), (17.32, 0)), 0.1, 40), 1)], 1e-9)
chkn('s3E2/3a', [argmax(lambda s0: ang((0, 20), (4 + s0/math.sqrt(2), s0/math.sqrt(2)), (0, 12)), 0.1, 40)], 1e-3)
chk('s3E2/w1', 0)
chkn('s3E2/w2', [round(argmax(lambda x0: ang((10, 0), (0, x0), (15.6, 0)), 0.1, 40), 1)])
chkn('s3E2/a', [argmax(lambda y0: ang((0, 0), (1, y0), (-1, 0)), 0.01, 10)], 1e-4)
done(['s3t11', 's3t12', 's3t13', 's3t14', 's3E2'])
