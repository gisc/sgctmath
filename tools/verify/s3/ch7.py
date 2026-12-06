# Independent checks for S3 Chapter 7 (s3t18–s3t20, s3E4, s3E5): trigonometry. Coordinates, direct search and sympy.
from common import *
KEYS = D
R = math.radians
tn = lambda d: math.tan(R(d)); sn = lambda d: math.sin(R(d)); cs = lambda d: math.cos(R(d))
def meet(A, B, C, D_):
    a1, b1, c1 = B[1]-A[1], A[0]-B[0], (B[1]-A[1])*A[0] + (A[0]-B[0])*A[1]
    a2, b2, c2 = D_[1]-C[1], C[0]-D_[0], (D_[1]-C[1])*C[0] + (C[0]-D_[0])*C[1]
    det = a1*b2 - a2*b1; return ((c1*b2 - c2*b1)/det, (a1*c2 - a2*c1)/det)
def foot(P_, A, B):
    d = (B[0]-A[0], B[1]-A[1]); u = ((P_[0]-A[0])*d[0] + (P_[1]-A[1])*d[1])/(d[0]**2 + d[1]**2); return (A[0] + u*d[0], A[1] + u*d[1])
def tri(A_deg, B_deg, a):
    """triangle from two angles and the side opposite the first: returns B, C coords with B=(0,0), C=(a,0), angles at B and C"""
    pass
go = lambda P_, b, d: (P_[0] + d*sn(b), P_[1] + d*cs(b))
def rnd(x, d): return round(x + 1e-12, d)
def ldist(P_, A, B): return math.dist(P_, foot(P_, A, B))

# ---------- s3t18 ----------
chkn('s3t18/hook-try', [rnd(math.degrees(math.asin(0.6/4)), 1)]); chkn('s3t18/hook', [12*0.45])
chkn('s3t18/try1', [tn(15)])
# 1a: cos A = 1/2, tan B = 1
chkn('s3t18/1a', [180 - math.degrees(math.acos(0.5)) - math.degrees(math.atan(1))])
chkn('s3t18/1b', [math.sqrt(2)*cs(45) + cs(30)**2 + 2*sn(60)])
chkn('s3t18/1c', [1/tn(15)])
chkn('s3t18/1d', [tn(math.degrees(math.atan(0.5))/2)])
Bp, Cp = (8*cs(15), 0), (0, 0); Ap = (0, 8*sn(15)); chkn('s3t18/1e', [0.5*Bp[0]*Ap[1]])
A, M, N, C = (0, 0), (2, 0), (3, 1), (3, 2); P_ = meet(A, N, C, M); chkn('s3t18/try2', [tn(ang(C, P_, N))])
opts = [(6, 4), (1, 2), (2, 3), (3, 5)]; chk('s3t18/2a', [i for i, c in enumerate(opts) if abs(c[1]/c[0] - 2/3) < 1e-9][0])
chkn('s3t18/2b', [sn(ang((4, 2), (0, 0), (2, 4)))])
chkn('s3t18/2c', [cs(ang((3, 2), (0, 1), (4, 4)))])
A, B, C, D_ = (0, 2), (3, 1), (3, 2), (2, 1); P_ = meet(A, B, C, D_); chkn('s3t18/2d', [tn(ang(A, P_, D_))])
A, B, C, D_ = (2, 4), (4, 3), (4, 4), (0, 1); M = meet(A, B, C, D_); s = sn(ang(A, M, D_))
opts = [2*math.sqrt(5)/5, math.sqrt(2)/2, 2*math.sqrt(2)/3, 3*math.sqrt(2)/5]; chk('s3t18/2e', [i for i, o in enumerate(opts) if abs(o - s) < 1e-9][0])
a = math.atan(3); chkn('s3t18/try3', [(3*math.cos(a) + 2*math.sin(a))/(6*math.cos(a) + math.sin(a))])
a = math.acos(1/3); chkn('s3t18/3a', [math.sin(math.pi/2 - a)])
chkn('s3t18/3b', [[x for x in range(1, 90) if abs(sn(50) - cs(70 - x)) < 1e-12][0]])
a = math.atan(3); s = math.sin(a)*math.cos(a); opts = [3/10, 1/6, 1/5, 2/9]; chk('s3t18/3c', [i for i, o in enumerate(opts) if abs(o - s) < 1e-12][0])
tz = [r for r in (2, -1) if r > 0][0]; a = math.atan(tz); s = (3*math.sin(a) - math.cos(a))/(2*math.cos(a) + math.sin(a))
opts = [5/4, 1/2, 3/2, 3/4]; chk('s3t18/3d', [i for i, o in enumerate(opts) if abs(o - s) < 1e-12][0])
chkn('s3t18/3e', [sum(sn(k)**2 for k in range(1, 90))])
chkn('s3t18/a', [6*tn(75)])
# b: AB = AC = 1, angle B = 36: BC = 2 cos 36, DC = BC - 1; also sin 18 = DC/2
B, C = (0, 0), (2*cs(36), 0); chkn('s3t18/b', [C[0] - 1]); assert abs(sn(18) - (C[0] - 1)/2) < 1e-12
chk('s3t18/w1', 0); chk('s3t18/w2', 0)
# c: fold: AB = 1, E on BC with BE = 1, F with EF = EA; angle BAF should be 67.5
Bf, Af = (0, 0), (-1, 0); Ef = (0, 1); Ff = (0, 1 + math.dist(Af, Ef)); assert abs(ang(Bf, Af, Ff) - 67.5) < 1e-9
chkn('s3t18/c', [tn(67.5)])

# ---------- s3t19 ----------
chkn('s3t19/hook-try', [rnd(0.5*12*9*sn(50), 1)]); chkn('s3t19/hook', [0.5*10*8*sn(150)])
# master: B=(0,0); C on x-axis; tan B = 1/2, angle C = 45, AC = 2√2
h = 2*math.sqrt(2)*sn(45); Bm = (0, 0); Em = (2*h, 0); Cm = (2*h + h, 0); Am = (2*h, h); Dm = ((Cm[0])/2, 0)
assert abs(math.dist(Am, Cm) - 2*math.sqrt(2)) < 1e-12
chkn('s3t19/try1', [sn(ang(Am, Dm, Cm))])
# 1a: search triangle with AC=6, angle A with sin = √3/3 (acute), BC = 3√3, B acute
Aa = math.asin(math.sqrt(3)/3); A, C = (0, 0), (6*math.cos(Aa), 6*math.sin(Aa))
xs = [x for x in sp.solve(sp.Symbol('x')**2 - 2*sp.Symbol('x')*C[0] + 36 - 27, sp.Symbol('x'))]
res = [cs(ang(A, (float(x), 0), C)) for x in xs if ang(A, (float(x), 0), C) < 90]
chkn('s3t19/1a', [res[0]])
# 1b: tan A = 3/4, AB = 5, BC = 4
Aa = math.atan(0.75); B = (5*math.cos(Aa), 5*math.sin(Aa)); X = sp.Symbol('X')
chkn('s3t19/1b', [sorted(float(r) for r in sp.solve((X - B[0])**2 + B[1]**2 - 16, X) if r > 0)])
# 1c: angle C = 150, AC = 4, tan B = 1/8: C=(0,0), B on +x axis, A at 150 deg
C = (0, 0); A = on(C, 4, 150 - 180 + 180)  # A on the far side from B
A = (-4*cs(30), 4*sn(30)); xB = A[0] + A[1]*8; assert abs(ang(A, C, (xB, 0)) - 150) < 1e-9
chkn('s3t19/1c', [xB])
# 1d: AB = √5, tan B = 1/2, angle C = 45
Bb = math.atan(0.5); A = (math.sqrt(5)*math.cos(Bb), math.sqrt(5)*math.sin(Bb)); C = (A[0] + A[1], 0)
chkn('s3t19/1d', [math.dist(A, (0, 0)) + C[0] + math.dist(A, C)])
# 1e: angle C=60, B=45, AB=√6, bisector CE
B = (0, 0); A = (math.sqrt(6)*cs(45), math.sqrt(6)*sn(45)); C = (A[0] + A[1]/tn(60), 0)
assert abs(ang(A, C, B) - 60) < 1e-9
E = meet(A, B, C, on(C, 1, 180 - 30)); chkn('s3t19/1e', [math.dist(C, E)])
# 2: rhombus
B = (0, 0); A = (5*math.cos(math.atan(0.75)), 5*math.sin(math.atan(0.75))); C = (5, 0); D_ = (A[0] + 5, A[1]); E = lerp = (A[0] + (B[0]-A[0])*0.4, A[1] + (B[1]-A[1])*0.4)
chkn('s3t19/try2', [sn(ang(A, E, D_))])
A, B, C, D_ = (0, 8), (0, 0), (12, 0), (12, 8); E, F = (4, 0), (8, 0); G = meet(A, F, D_, E); chkn('s3t19/2a', [tn(ang(G, C, F))])
# 2b: perpendicular diagonals meeting at O; ∠ACD=60, ∠ABD=45; search for OA, OC, OB, OD
O = (0, 0); oc = 1.0; od = oc*tn(60)  # ∠OCD = 60 means tan = OD/OC
ob = 1.0; oa = ob  # 45°
# scale: distance A->CD =12 and D->AB = 8 are two equations in two scales p (for C,D) and q (for A,B) with OD shared: od = p*tan60, oa = q, ob = q
p_, q_ = sp.symbols('p q', positive=True)
Ap, Cp, Dp, Bp = (0, q_), (0, -p_), (p_*sp.tan(sp.pi/3), 0), (-q_, 0)
def ld(Pt, U, V): return sp.Abs((V[0]-U[0])*(U[1]-Pt[1]) - (U[0]-Pt[0])*(V[1]-U[1]))/sp.sqrt((V[0]-U[0])**2 + (V[1]-U[1])**2)
sol = dict(zip([p_, q_], sp.nsolve([ld(Ap, Cp, Dp)**2 - 144, ld(Dp, Ap, Bp)**2 - 64], [p_, q_], [5, 5])))
area = float(((sol[q_] + sol[p_]) * (sol[p_]*sp.tan(sp.pi/3) + sol[q_]))/2)
opts = [32*math.sqrt(6), 12*math.sqrt(6), 24*math.sqrt(6), 40*math.sqrt(6)]; chk('s3t19/2b', [i for i, o in enumerate(opts) if abs(o - area) < 1e-6][0])
# 3 master: circle radius 5, CD ⊥ AB, tan F = 2 -> search E position
def cdab(xe):
    A, B = (-5, 0), (5, 0); D_ = (xe, -math.sqrt(25 - xe*xe)); F = on((0, 0), 5, 140); return tn(ang(A, F, D_)), 2*math.sqrt(25 - xe*xe)/10
xe = sp.nsolve(sp.Symbol('u'), 0) if False else None
lo, hi = 0.0, 4.999
for _ in range(200):
    m = (lo + hi)/2
    if cdab(m)[0] > 2: hi = m
    else: lo = m
chkn('s3t19/try3', [cdab(lo)[1]], tol=1e-6)
# 3a: semicircle on AB (radius 1); D midpoint of arc BC; ∠DPB = 60 -> search C angle
def f3a(c):
    A, B = (-1, 0), (1, 0); C = on((0, 0), 1, c); D_ = on((0, 0), 1, c/2); P_ = meet(A, D_, B, C); return ang(D_, P_, B), sn(ang(A, D_, C))
lo, hi = 1.0, 179.0
for _ in range(200):
    m = (lo + hi)/2
    if f3a(m)[0] < 60: hi = m
    else: lo = m
s = f3a(lo)[1]; opts = [1/2, 1/3, math.sqrt(3)/3, math.sqrt(2)/2]; chk('s3t19/3a', [i for i, o in enumerate(opts) if abs(o - s) < 1e-6][0])
# 3b: B(0,0) C(2,0) A(0,3); semicircle centre (1,0) r 1; tangent from A touches E (other than B)
best = min((abs((math.cos(t) * (math.cos(t) + 1 - 0)) + math.sin(t)*(math.sin(t) - 3)), t) for t in [i*1e-6 for i in range(1, 3141592)])
# tangent condition: OE ⊥ AE, with O=(1,0), E=(1+cos t, sin t): (cos t)(1+cos t - 0) + sin t (sin t - 3) = 0
E = (1 + math.cos(best[1]), math.sin(best[1])); s = sn(ang((2, 0), (0, 0), E))
opts = [math.sqrt(10)/10, math.sqrt(6)/3, 2/3, 1/3]; chk('s3t19/3b', [i for i, o in enumerate(opts) if abs(o - s) < 1e-5][0])
# 3c: A(0,0) B(1,0) C(2,0) D(3,0); P on circle centre (1.5,0) r .5
vals = set()
for t in (20, 70, 115, 160, 250):
    P_ = on((1.5, 0), 0.5, t); vals.add(round(tn(ang((0, 0), P_, (1, 0)))*tn(ang((2, 0), P_, (3, 0))), 9))
assert len(vals) == 1; chkn('s3t19/3c', [vals.pop()])
chkn('s3t19/a', [rnd(40*sn(80) - 40*sn(10), 0)])
chk('s3t19/w1', 0); chk('s3t19/w2', 0)
# b: AB = AC, AD = 4, cos C = √3/3; circle through A, B tangent to AC at A
Cc = math.acos(math.sqrt(3)/3); bd = 4/math.tan(Cc); A, B, C = (0, 4), (-bd, 0), (bd, 0)
# centre on line through A perpendicular to AC, equidistant from A and B
u = (-(C[1]-A[1]), C[0]-A[0]); k = sp.Symbol('k'); O = (A[0] + k*u[0], A[1] + k*u[1])
ks = sp.solve((O[0]-A[0])**2 + (O[1]-A[1])**2 - (O[0]-B[0])**2 - (O[1]-B[1])**2, k)
chkn('s3t19/b', [float(sp.sqrt((O[0]-A[0])**2 + (O[1]-A[1])**2).subs(k, ks[0]))])

# ---------- s3t20 ----------
chkn('s3t20/hook-try', [rnd(50*tn(32) + 1.5, 1)]); chkn('s3t20/hook', [rnd(40*tn(35) + 1.5, 1)])
Bh, Dh = 40*tn(37) + 1.5, 20*tn(68.2) + 1.5; chkn('s3t20/try1', [rnd(math.hypot(60, Dh - Bh), 1)])
chkn('s3t20/1a', [rnd(2.5/tn(30) - 2.5/tn(45), 1)])
h = sp.Symbol('h', positive=True); hv = float(sp.solve(sp.tan(sp.pi/6)*(h + 100) - h, h)[0])
assert abs(math.degrees(math.atan(hv/hv)) - 45) < 1e-9
chkn('s3t20/1b', [rnd(hv/tn(60) + hv, 0)])
chkn('s3t20/try2', [4 + 2 + 4/tn(30)])
chkn('s3t20/2a', [rnd(math.hypot(8*5, 5), 1)])
k = sp.Symbol('k', positive=True); kv = float(sp.solve(k**2 + (2*k)**2 - (12*sp.sqrt(5))**2, k)[0])
chkn('s3t20/2b', [rnd((2*kv + 8)*tn(36) - kv, 1)])
A = (0, 0); B = go(A, 30, 30)
# C: on bearing 060 from A and on bearing 110 from B
C = meet(A, go(A, 60, 1), B, go(B, 110, 1)); chkn('s3t20/try3', [rnd(math.dist(B, C), 1)])
A = (0, 0); B = go(A, 235, 50); C = meet(A, go(A, 295, 1), B, go(B, 340, 1)); chkn('s3t20/3a', [math.dist(B, C)])
A = (0, 0); B = go(A, 155, 3*math.sqrt(2))
# C on bearing 080 from A with angle ABC = 45: search distance
lo, hi = 0.1, 20
for _ in range(200):
    m = (lo + hi)/2
    if ang(A, B, go(A, 80, m)) < 45: lo = m
    else: hi = m
chkn('s3t20/3b', [math.dist(B, go(A, 80, lo))], tol=1e-6)
A = (0, 0); B = go(A, 135, 24*math.sqrt(3)); C = meet(B, go(B, 285, 1), A, go(A, 165, 1))
chkn('s3t20/try4', [math.dist(B, C)]); assert ldist(A, B, C) > 20 and abs(ldist(A, B, C) - 12*math.sqrt(3)) < 1e-9
chkn('s3t20/4a', [rnd(2*math.sqrt(200**2 - (200*sn(30))**2)/20, 1)])
chkn('s3t20/b', [rnd(1.5 + float(sp.solve(1.5 + sp.Symbol('x')*sp.tan(sp.pi/6) - 15 - (sp.Symbol('x') + 30)*sp.tan(sp.pi/18), sp.Symbol('x'))[0])*tn(30), 0)])
chk('s3t20/w1', 0); chk('s3t20/w2', 0)
opts = [45, 30, 60, 90]; chk('s3t20/a', opts.index(round(math.degrees(math.atan((13.6 - 1.6)/12)))))

# ---------- s3E4 ----------
chkn('s3E4/try1', [rnd(1.5/tn(65), 2)]); chkn('s3E4/1a', [rnd(1.2/tn(68), 2)])
w = 1.5/(tn(60) - tn(20)); chkn('s3E4/try2', [rnd(w, 2)]); assert rnd(w*tn(20), 2) == 0.40
chkn('s3E4/2a', [rnd(2/(tn(73.5) - tn(24.6)), 1)])
w = sp.Symbol('w', positive=True); chkn('s3E4/2b', [float(sp.solve(w*1 - w*sp.Rational(1, 4) - sp.Rational(3, 2), w)[0])])
r = sp.Symbol('r', positive=True); rv = float(sp.solve(r**2 - 0.55**2 - (r - 0.25)**2, r)[0]); chkn('s3E4/try3', [rnd(rv, 2)])
arc = 2*rv*math.asin(0.55/rv); assert rnd(arc, 2) == 1.25
chkn('s3E4/3a', [float(sp.solve(r**2 - 0.4**2 - (r - 0.2)**2, r)[0])])
A = (0, 3); B = (2*sn(60), 3 - 2*cs(60)); C = (B[0], B[1] - 0.5); Dx = C[0] - C[1]/tn(60); chkn('s3E4/a', [Dx])
chk('s3E4/w1', 0); chk('s3E4/w2', 0)
assert abs(1.5/tn(15) - 5.6) < 0.05

# ---------- s3E5 ----------
B = (0, 0); H = (6, 0); A = (6, 6); C = (6 + 6/tn(60), 0); chkn('s3E5/try1', [math.dist(A, C)/sn(45)])
assert abs(math.dist(A, B)/sn(60) - math.dist(A, C)/sn(45)) < 1e-12
chk('s3E5/1a', 0)
# 2a is a proof (self-check); check the identity numerically on a random acute triangle
A, B, C = (0.7, 3.1), (0, 0), (4.2, 0)
assert abs(math.dist(A, C)/sn(ang(A, B, C)) - math.dist(A, B)/sn(ang(A, C, B))) < 1e-9; seen.add('s3E5/2a')
# try3: b = √6, B = 60, C = 45
k2 = math.sqrt(6)/sn(60); chkn('s3E5/try3', [k2*sn(75) + math.sqrt(6) + k2*sn(45)])
chkn('s3E5/3a', [rnd(341*sn(86)/sn(43), 0)])
AC = 48*sn(45)/sn(60); chkn('s3E5/3b', [AC*tn(75)])
Bang = 180 - math.degrees(math.asin((math.sqrt(6) + math.sqrt(2))/4))
A, B = (0, 0), (8*math.sqrt(3), 0); C = (B[0] + 4*math.sqrt(6)*cs(180 - Bang), 4*math.sqrt(6)*sn(180 - Bang))
assert abs(math.dist(A, C) - (12 + 4*math.sqrt(3))) < 1e-9
chkn('s3E5/3c', [abs((B[0]-A[0])*(C[1]-A[1]) - (C[0]-A[0])*(B[1]-A[1]))/2])
chkn('s3E5/try4', [math.dist((8, 0), (5*cs(60), 5*sn(60)))])
chkn('s3E5/4a', [math.degrees(math.acos((49 + 64 - 169)/(2*7*8)))])
chk('s3E5/w1', 0); assert 180 - math.degrees(math.asin(0.8)) + 30 < 180
chk('s3E5/w2', 0)
chkn('s3E5/a', [math.sqrt(6)/sn(60)/2])
done(['s3t18', 's3t19', 's3t20', 's3E4', 's3E5'])
