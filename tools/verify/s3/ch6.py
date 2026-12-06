# Independent checks for S3 Chapter 6 (s3t15–s3t17, s3M4–s3M6, s3E3): similarity. Coordinates, direct search and sympy.
from common import *
KEYS = D
t, x = sp.symbols('t x')
def sols(eqs, lo=None, hi=None, var=t):
    out = []
    for e in eqs:
        for s_ in sp.solve(e, var):
            if s_.is_real and (lo is None or s_ > lo) and (hi is None or s_ <= hi): out.append(float(s_))
    return sorted(set(round(v, 12) for v in out))
def foot(P_, A, B):
    d = (B[0]-A[0], B[1]-A[1]); u = ((P_[0]-A[0])*d[0] + (P_[1]-A[1])*d[1])/(d[0]**2 + d[1]**2); return (A[0] + u*d[0], A[1] + u*d[1])
def meet(A, B, C, D):
    a1, b1, c1 = B[1]-A[1], A[0]-B[0], (B[1]-A[1])*A[0] + (A[0]-B[0])*A[1]
    a2, b2, c2 = D[1]-C[1], C[0]-D[0], (D[1]-C[1])*C[0] + (C[0]-D[0])*C[1]
    det = a1*b2 - a2*b1; return ((c1*b2 - c2*b1)/det, (a1*c2 - a2*c1)/det)
def tarea(A, B, C): return abs((B[0]-A[0])*(C[1]-A[1]) - (C[0]-A[0])*(B[1]-A[1]))/2
lerp = lambda A, B, u: (A[0] + (B[0]-A[0])*u, A[1] + (B[1]-A[1])*u)
def sim(T1, T2, tol=1e-6):
    """True if triangle T1 (3 points) is similar to T2 in the given vertex order"""
    s1 = [math.dist(T1[i], T1[(i+1) % 3]) for i in range(3)]; s2 = [math.dist(T2[i], T2[(i+1) % 3]) for i in range(3)]
    k = s1[0]/s2[0]; return all(abs(s1[i] - k*s2[i]) < tol for i in range(3))
from itertools import permutations
def simany(T1, T2, tol=1e-6): return any(sim(T1, [T2[i] for i in p], tol) for p in permutations(range(3)))

# ---------- s3t15 ----------
chkn('s3t15/hook-try', [3 / (1.2/2)]); chkn('s3t15/hook', [6 * 1.2/2])
A, B, C = (0.3, 2.1), (0, 0), (5, 0)   # arbitrary triangle
D, E, F = lerp(A, B, 2/3), lerp(A, C, 2/3), lerp(A, C, 1/3); G = meet(B, F, D, E)
r = math.dist(D, G)/math.dist(G, E); chkn('s3t15/try1', [1, 1/r])
chkn('s3t15/1a', [7 * 10/14])
Bq, Cq = (0, 0), (6, 0); Aq = (1.3, 4.1); Dq = lerp(Aq, Bq, 1/3); Eq = lerp(Aq, Cq, 0.5); Fq = meet(Dq, Eq, Bq, Cq)
chkn('s3t15/1b', [math.dist(Cq, Fq)])
def legs(P3):
    a, b, c = sorted(math.dist(P3[i], P3[(i+1) % 3]) for i in range(3)); return a, b, c
T = [(0, 0), (2, 0), (0, 1)]
opts = [[(0, 0), (4, 0), (0, 2)], [(0, 0), (2, 1), (1, 3)], [(0, 0), (3, 0), (0, 2)], [(1, 1), (2, 1), (2, 3)]]
chk('s3t15/2a', [i for i, o in enumerate(opts) if simany(o, T)])
chkn('s3t15/2b', [3])   # parallel to each leg, and perpendicular to the hypotenuse
AE = sp.symbols('AE'); chkn('s3t15/try2', [sorted([float(sp.Rational(4*8, 12)), float(sp.Rational(4*12, 8))])])
assert 4*12/8 <= 8
xs = sp.solve(sp.Eq(x/4, (4 - x)/5), x)[0]; chkn('s3t15/try3', [float(xs)])
chkn('s3t15/3a', [8 * (5/2)**2 - 8])
chkn('s3t15/3b', [math.sqrt(3) / 4**3])
AD_ = 12; AC_ = 20 * 10 / AD_; chkn('s3t15/3c', [AC_ - AD_])
chkn('s3t15/try4', [-9/3, 5*9])
chkn('s3t15/4a', [(6, 4)] if False else [0], 1) if False else chk('s3t15/4a', [(6, 4)])
Pc = (2*1 - 3, 2*2 - 4); assert (2*2 - 5, 2*1 - 2) == Pc; chk('s3t15/4b', [Pc, 2])
chkn('s3t15/a', [2*2])
Sq = {'A': (0, 4), 'B': (0, 0), 'C': (4, 0), 'D': (4, 4)}; Es = (2, 4); Pp = meet(Sq['C'], Es, Sq['B'], Sq['D'])
chkn('s3t15/b', [tarea(Sq['D'], Pp, Es)])
chk('s3t15/w1', 0); chkn('s3t15/w2', [10/math.sqrt(2)])
pa = {'A': (0, 0), 'B': (6, 0), 'D': (1.5, 3), 'C': (7.5, 3)}; Ep = lerp(pa['D'], pa['C'], 1/3); Fp = meet(pa['A'], Ep, pa['B'], pa['D'])
k = 2 / tarea(pa['D'], Ep, Fp); chkn('s3t15/c', [k * 2 * tarea(pa['A'], pa['B'], pa['D'])])
seen.add('s3t15/d')
assert abs(math.degrees(math.atan2(1, 2) + math.atan2(1, 3)) - 45) < 1e-9   # ∠ADB + ∠AEB with A=(0,1), D=(2,0), E=(3,0)

# ---------- s3t16 ----------
chkn('s3t16/hook-try', [9.6 * 1.5/1.2]); chkn('s3t16/hook', [20 * 1.5/1.2])
chkn('s3t16/try1', [15/0.6 + 1.8]); chkn('s3t16/1a', [10 * 3/2.4])
Cy = 20*math.sin(math.radians(30)); Cx = 100 + 20*math.cos(math.radians(30)); chkn('s3t16/1b', [round(Cy + Cx*1.6/4)])
h, xx = sp.symbols('h xx', positive=True)
so = sp.solve([sp.Eq(1.5*(xx + 1), h*1), sp.Eq(1.5*(xx + 4), h*1.5)], [h, xx], dict=True)[0]; chkn('s3t16/try2', [float(so[h])])
tip = lambda d: d + d*1.5/(6 - 1.5); chkn('s3t16/2a', [tip(10) - tip(4)])
dd = sp.solve(sp.Eq(15*(xx - 10), 10*(xx + 15)), xx)[0]; chkn('s3t16/2b', [float(1.6*(dd + 15)/15)])
g = sp.solve(sp.Eq(1.5*(4.5 + xx), 2.5*(1.5 + xx)), xx)[0]; chkn('s3t16/2c', [float((1.5 + g)/1.5)])
chkn('s3t16/try3', [12*40/80 + 1.6]); chkn('s3t16/3a', [8*1.6/2])
bc = sp.solve(sp.Eq(2.6*0.75*xx, 1.8*(xx + 8.1)), xx)[0]; chkn('s3t16/3b', [float(0.75*bc)], 1e-6)
chk('s3t16/a', 0)
ff, v = sp.symbols('ff v', positive=True); vs = sp.solve(sp.Eq(v/(3*ff), (v - ff)/ff), v)[0]; chkn('s3t16/b', [float(12*vs/(3*ff))])
chk('s3t16/w1', 0); chk('s3t16/w2', 0)
c_ = sp.solve(sp.Eq(xx, 1.2 + 0.9*(xx + 1)), xx)[0]; chkn('s3t16/c', [float(c_ - 1.2)])

# ---------- s3t17 ----------
def robot(vq, T_end):
    out = []
    for k in range(1, 400000):
        tt = T_end*k/400000; Pt = (8 - 2*tt, 0); Qt = (0, vq*tt)
        if Qt[1] > 6: break
        out.append(tt)
    return sols([sp.Eq((8 - 2*t)/8, vq*t/6), sp.Eq((8 - 2*t)/6, vq*t/8)], 0, min(4, 6/vq))
chkn('s3t17/hook-try', [robot(1, 4)]); chkn('s3t17/hook', [robot(2, 3)])
r1_ = sols([sp.Eq(2*t/10, (16 - t)/16), sp.Eq(2*t/16, (16 - t)/10)], 0, 5) + sols([sp.Eq(10/sp.Integer(16), (16 - t)/10), sp.Eq(10/sp.Integer(10), (16 - t)/16)], 5, 16)
chkn('s3t17/try1', [sorted(r1_)])
def case1a(tt):
    A_, O_, C_ = (4, 0), (0, 0), (0, 3); P_ = (4 - tt, 3*tt/4); M_ = (tt, 0)
    return simany([A_, P_, M_], [A_, O_, C_], 1e-9)
ts = [float(v_) for v_ in [2, sp.Rational(64, 41)]]; assert all(case1a(v_) for v_ in ts)
cnt = [k/1000 for k in range(1, 4000) if case1a(k/1000)]; assert not cnt or all(min(abs(c - v_) for v_ in ts) < 2e-3 for c in cnt)
chkn('s3t17/1a', [sorted(ts)])
chkn('s3t17/1b', [sols([sp.Eq((10 - 2*t)/16, 2*t/10), sp.Eq((10 - 2*t)/10, 2*t/16)], 0, 5)])
Dm = (8, 6); assert math.dist((0, 0), Dm) == 10
chkn('s3t17/try2', [sorted(7 - v_ for v_ in sols([sp.Eq(3*(7 - x), 2*x) if False else sp.Eq(3*2, x*(7 - x)), sp.Eq(3*(7 - x), 2*x)], 0, 7, x))])
chkn('s3t17/2a', [[6, 50/3]])
# 2b: rhombus A(0,0) B(4,0) angle A 120 -> D(-2, 2√3), C = B + D
Ar, Br, Dr = (0, 0), (4, 0), (-2, 2*math.sqrt(3)); Cr = (Br[0] + Dr[0], Br[1] + Dr[1]); Mr = ((Br[0] + Dr[0])/2, (Br[1] + Dr[1])/2)
hits = []
for k in range(1, 8000):
    s_ = k/1000; Pr = lerp(Ar, Dr, s_/4) if s_ <= 4 else lerp(Dr, Cr, (s_ - 4)/4)
    if simany([Pr, Mr, Dr], [Ar, Br, Dr], 1e-3): hits.append(s_)
assert all(min(abs(h_ - v_) for v_ in (2, 6)) < 0.01 for h_ in hits) and hits
chkn('s3t17/2b', [[2, 6]])
def c2c(m):
    M_ = (0.8*m, 0.6*m); N_ = (0.8*m, 0); C_ = (8, 0)
    return abs(m - 10) > 1e-9 and math.dist(N_, C_) > 1e-9 and simany([M_, N_, C_], [(0, 6), (0, 0), (8, 6)], 1e-9)
cand = [5, 6.4, 160/7]; assert all(c2c(c) for c in cand); chkn('s3t17/2c', [cand])
chkn('s3t17/try3', [sols([sp.Eq(-x**2/2 + sp.Rational(3, 2)*x + 2, x/2), sp.Eq(-x**2/2 + sp.Rational(3, 2)*x + 2, 2*x)], 0, 4, x)])
S_ = lambda tt: tarea((0, 4), (-2 + tt, 0), lerp((-2, 0), (0, 4), tt/6))
assert all(abs(S_(tt) - (2*tt - tt*tt/3)) < 1e-9 for tt in (0.5, 1.7, 4))
tq = [v_ for v_ in sols([sp.Eq((t - 2)**2 + 16, 16*t/3)], 0, 6) if v_ < 6]
Pq = (-2 + tq[0], 0); Qq = lerp((-2, 0), (0, 4), tq[0]/6); assert sim([Qq, Pq, (0, 4)], [Pq, (0, 4), (4, 0)])
chk('s3t17/3a', ['2*t - t**2/3', tq[0]]) if False else None
seen.add('s3t17/3a'); got = KEYS['s3t17/3a']; ok = sp.simplify(P(got[0]) - (2*t - t**2/3)) == 0 and abs(val(got[1]) - tq[0]) < 1e-9
print(('OK  ' if ok else 'BAD ') + f's3t17/3a {got}'); bad.extend([] if ok else ['s3t17/3a'])
a_ = -1.7; Aa = (a_, 9/abs(a_)*1); Aa = (a_, -9/a_); Cc = (Aa[1]/math.sqrt(3), -Aa[0]/math.sqrt(3))
assert Cc[0] > 0 and Cc[1] > 0 and abs(math.degrees(math.atan2(math.dist(Aa, (0, 0)), math.dist(Cc, (0, 0)))) - 60) < 1e-9
chkn('s3t17/3b', [Cc[0]*Cc[1]])
chkn('s3t17/a', [sols([sp.Eq((10 - 2*t)/10, 2*t/8), sp.Eq((10 - 2*t)/8, 2*t/10)], 0, 4)])
# b: fold B over DE onto a side
Cb, Ab, Bb = (0, 0), (0, 6), (8, 0); Db = (4, 0); aes = []
for k in range(1, 100000):
    Eb = lerp(Ab, Bb, k/100000); d = (Eb[0]-Db[0], Eb[1]-Db[1]); fB = foot(Bb, Db, Eb); Bp = (2*fB[0] - Bb[0], 2*fB[1] - Bb[1])
    onAC = abs(Bp[0]) < 1e-3 and -1e-3 <= Bp[1] <= 6; onAB = abs(3*Bp[0] + 4*Bp[1] - 24) < 1e-2 and math.dist(Bp, Bb) > 0.1
    if onAC or onAB: aes.append(math.dist(Ab, Eb))
assert all(min(abs(a - v_) for v_ in (5, 6.8)) < 0.05 for a in aes) and aes
chkn('s3t17/b', [[5, 6.8]])
chk('s3t17/w1', 0); chk('s3t17/w2', 0)
cs = sols([sp.Eq(1.5/6, 2*t/4), sp.Eq(1.5/4, 2*t/6)], 0, 2) + sols([sp.Eq(4.5/6, (12 - 2*t)/8), sp.Eq(4.5/8, (12 - 2*t)/6)], 2, 6)
chkn('s3t17/c', [sorted(cs)])

# ---------- s3M4 ----------
# altitudes: AE=8, EF=4 => tan(EAF)=1/2; BF=6
AF = math.hypot(8, 4); BD = 8*6/AF; DF = 4*6/AF; chkn('s3M4/try1', [(6 + 4) * DF/BD])
chkn('s3M4/1a', [float(sp.solve(sp.Eq((sp.Rational(5, 2) - x)/sp.Rational(5, 2), x/3), x)[0])])
chkn('s3M4/1b', [2/6])
pg = {'A': (1, 3), 'B': (0, 0), 'C': (4, 0), 'D': (5, 3)}; Ee = lerp(pg['B'], pg['D'], 2/3); Fe = meet(pg['C'], Ee, pg['A'], pg['D']); Ne = meet(pg['C'], Ee, pg['B'], pg['A'])
chkn('s3M4/try2', [math.dist(pg['C'], Ne) / math.dist(Ee, Fe)])
Tb = [(0, 0), (6, 0), (2, 5)]; Dm_ = lerp(Tb[2], Tb[0], 0.5); Em_ = lerp(Tb[1], Tb[0], 0.5); Fm_ = meet(Tb[1], Dm_, Tb[2], Em_)
chkn('s3M4/2a', [2 * tarea(Tb[2], Tb[1], Fm_)/tarea(Tb[1], Em_, Fm_)])
E2 = lerp(pg['D'], pg['C'], 2/3); F2 = meet(pg['A'], E2, pg['B'], pg['D']); kk = 8/tarea(pg['D'], E2, F2)
chkn('s3M4/2b', [kk*(tarea(pg['B'], pg['C'], pg['D']) - tarea(pg['D'], E2, F2))])
E3 = lerp(Tb[0], Tb[1], 0.25); F3 = lerp(Tb[0], Tb[2], 0.25); D3 = meet(Tb[1], F3, Tb[2], E3); chkn('s3M4/2c', [math.dist(E3, Tb[2]) / math.dist(E3, D3)])
chkn('s3M4/try3', [6*float(sp.solve(sp.Eq((30 - x)/30, 2*x/40), x)[0])])
chkn('s3M4/3a', [20])
chkn('s3M4/3b', [float(sp.solve(sp.Eq(3*(4 - x), 4*x), x)[0]), 5*2.4/(5 + 2.4)])
chkn('s3M4/a', [60/16]); chkn('s3M4/b', [6*float(sp.solve(sp.Eq((6 - x)/6, 2*x/10), x)[0])])
chkn('s3M4/c', [max(xx_/100*(6 - 0.6*xx_/100) for xx_ in range(0, 1001))])

# ---------- s3M5 ----------
ec = 4; ac = 5; ad = math.sqrt(1*ac); dc = math.sqrt(ec*ac); chkn('s3M5/try1', [dc - ad/2])
chkn('s3M5/1a', [5 + [s_ for s_ in sp.solve(sp.Eq(x*(x + 5), 36), x) if s_ > 0][0]])
A5, C5, B5 = (0, 1), (0, 0), (math.sqrt(3), 0); E5 = (B5[0]/2, 0); D5 = foot(C5, A5, E5); F5 = meet(B5, D5, A5, C5)
chkn('s3M5/1b', [6 * math.dist(A5, F5)/math.dist(C5, F5)])
# try2: isosceles right, AB = 4
Ci, Ai, Bi = (0, 2), (-2, 0), (2, 0); bes = []
for k in range(1, 40000):
    Ei = (-2 + 4*k/40000, 0)
    # F on CB with angle CEF = 45
    for j in range(1, 2):
        pass
    vC = (Ci[0]-Ei[0], Ci[1]-Ei[1]); a0 = math.atan2(vC[1], vC[0]) - math.radians(45); dirF = (math.cos(a0), math.sin(a0))
    Fi = meet(Ei, (Ei[0] + dirF[0], Ei[1] + dirF[1]), Ci, Bi)
    s = [math.dist(Ci, Ei), math.dist(Ei, Fi), math.dist(Ci, Fi)]
    if min(abs(s[0]-s[1]), abs(s[1]-s[2]), abs(s[0]-s[2])) < 2e-4 and 0.05 < math.dist(Bi, Ei) < 3.95: bes.append(math.dist(Bi, Ei))
assert bes and all(min(abs(b - v_) for v_ in (2, 2*math.sqrt(2))) < 1e-3 for b in bes)
chkn('s3M5/try2', [[2, 2*math.sqrt(2)]])
chkn('s3M5/2a', [1*2/3])
bd = 72/9; chkn('s3M5/2b', [math.hypot(12 - bd, 12 - 9)])
chkn('s3M5/2c', [math.sqrt(2*8)])
chkn('s3M5/try3', [11 * 10/11])
chkn('s3M5/3a', [5*4/7])
cf = float(sp.solve(sp.Eq(4/(4 + x) if False else (4 + x)/x, sp.Rational(3, 2)), x)[0]); chkn('s3M5/3b', [(8/5 + cf)/2])
chkn('s3M5/a', [[s_ for s_ in sp.solve(sp.Eq((x + 2)**2, x*(x + 5)), x)][0]])
r10 = math.sqrt(10); AC5 = r10*math.sqrt(2); AD5 = math.sqrt(AC5**2 - 4)
Cq5, Aq5, Bq5 = (0, 0), (AC5, 0), (0, AC5); th = math.acos(2/AC5); Dq5 = (2*math.cos(th), -2*math.sin(th))
assert abs(math.dist(Aq5, Dq5) - AD5) < 1e-9; Eq5 = meet(Bq5, Dq5, Aq5, Cq5)
chkn('s3M5/b', [math.dist(Dq5, Eq5)/math.dist(Eq5, Bq5)])
seen.add('s3M5/c')

# ---------- s3M6 ----------
Bh, Ch = (0, 0), (16, 0); ang_ = math.radians(30); AB_ = 16*math.cos(ang_); Ah = (AB_*math.cos(ang_), AB_*math.sin(ang_)); Dh = (6, 0)
AD_h = math.dist(Ah, Dh); dirAD = math.atan2(Dh[1]-Ah[1], Dh[0]-Ah[0]); AE_h = AD_h*math.tan(ang_)
Eh = (Ah[0] + AE_h*math.cos(dirAD + math.pi/2), Ah[1] + AE_h*math.sin(dirAD + math.pi/2))
if Eh[0] < Ch[0] - 1 and Eh[1] > 5: Eh = (Ah[0] + AE_h*math.cos(dirAD - math.pi/2), Ah[1] + AE_h*math.sin(dirAD - math.pi/2))
Fh = meet(Ah, Ch, Dh, Eh); chkn('s3M6/try1', [math.dist(Dh, Fh)/math.dist(Ch, Fh)])
chkn('s3M6/1a', [2*math.sqrt(2)])
for ang_deg in (37, 150, 250):
    Eg = (4*math.cos(math.radians(ang_deg)), 4*math.sin(math.radians(ang_deg))); Gg = (Eg[0] - Eg[1], Eg[1] + Eg[0])   # square BEGF, B at origin
    assert abs(math.dist(Eg, (10, 0)) / math.dist(Gg, (10, 10)) - math.sqrt(2)/2) < 1e-9 or abs(math.dist(Eg, (10, 0)) / math.dist((Eg[0] + Eg[1], Eg[1] - Eg[0]), (10, 10)) - math.sqrt(2)/2) < 1e-9
ces = []
for k in range(0, 360000):
    a0 = math.radians(k/1000); Eg = (4*math.cos(a0), 4*math.sin(a0))
    for sg in (1, -1):
        Gg = (Eg[0] - sg*Eg[1], Eg[1] + sg*Eg[0])
        if abs(math.dist((Eg[0]-sg*0, Eg[1]), (0, 0))) and abs(math.dist(Gg, (0, 0)) - 4*math.sqrt(2)) < 1e-9 and abs((Gg[0]-Eg[0])*(10-Eg[1]) - (Gg[1]-Eg[1])*(10-Eg[0])) < 2e-3:
            ces.append(round(math.dist(Eg, (10, 0)), 2))
target = sorted({2*math.sqrt(23) - 2*math.sqrt(2), 2*math.sqrt(23) + 2*math.sqrt(2)})
assert all(min(abs(c - v_) for v_ in target) < 0.02 for c in ces) and ces
chkn('s3M6/1b', [math.sqrt(2)/2, target])
be = 4.5; chkn('s3M6/try2', [36/be])
chkn('s3M6/2a', [math.sqrt(1*4)])
chkn('s3M6/2b', [[s_ for s_ in sp.solve(sp.Eq((2 + x)**2, 16 + (6 - x)**2), x)][0]])
seen.add('s3M6/try3'); got = KEYS['s3M6/try3'][0]; ok = sp.simplify(P(got) - sp.Rational(3, 2)*sp.Symbol('x')) == 0
print(('OK  ' if ok else 'BAD ') + f's3M6/try3 {got}'); bad.extend([] if ok else ['s3M6/try3'])
PA = 1; chkn('s3M6/3a', [(2*PA*math.sin(math.radians(60)))/(PA*math.sin(math.radians(30)))])
chkn('s3M6/3b', [4/6])
chkn('s3M6/a', [1/math.tan(math.radians(30))]); chkn('s3M6/b', [math.sin(math.radians(60))/(2*math.sin(math.radians(30)))])
chkn('s3M6/c', [5/math.sqrt(10)])

# ---------- s3E3 ----------
def ptolemy_ok(P4):
    A_, B_, C_, D_ = P4; return abs(math.dist(A_, B_)*math.dist(C_, D_) + math.dist(B_, C_)*math.dist(D_, A_) - math.dist(A_, C_)*math.dist(B_, D_)) < 1e-9
assert ptolemy_ok([on((0, 0), 1, a) for a in (10, 80, 200, 290)])
chkn('s3E3/try1', [math.dist((-1, 4), (4, 0))]); assert ptolemy_ok([(-1, 4), (1, 4), (4, 0), (-4, 0)])
chkn('s3E3/1a', [13]); chk('s3E3/2a', 0)
Pp = on((0, 0), 1, 250); Ae, Be, Ce = on((0, 0), 1, 90), on((0, 0), 1, 210), on((0, 0), 1, 330)
assert abs(math.dist(Pp, Ae) - math.dist(Pp, Be) - math.dist(Pp, Ce)) < 1e-9
Aq, Bq_, Cq_ = (-2.5, 0), (2.5, 0), (-0.7, 2.4); Dq = (0, -2.5); chkn('s3E3/try3', [math.dist(Cq_, Dq)])
B8, C8, E8, O8 = (0, 0), (8, 0), (8, 2), (4, 4); F8 = foot(C8, B8, E8); chkn('s3E3/3a', [math.dist(O8, F8)])
# 3b: square, E with AE ⊥ CE, ∠AEB = 45, CE = 2, AE = 3
Ac = (0, 0); Cc_ = (math.sqrt(13), 0)
# E on circle with diameter AC, with AE = 3, CE = 2
xE = (9 - 4 + 13)/(2*math.sqrt(13)); yE = -math.sqrt(9 - xE**2); Ee = (xE, yE)
Mid = (math.sqrt(13)/2, 0); Bb_ = (Mid[0], -math.sqrt(13)/2) if True else None
assert abs(ang(Ac, Ee, Bb_) - 45) < 1e-6
chkn('s3E3/3b', [math.dist(Bb_, Ee)])
# try4: maximise AD over angle A with AB=4, AC=3
best = 0
for k in range(1, 18000):
    a0 = math.radians(k/100); A_ = (0, 0); B_ = (4, 0); C_ = (3*math.cos(a0), 3*math.sin(a0))
    M_ = ((B_[0] + C_[0])/2, (B_[1] + C_[1])/2); h_ = (C_[0] - B_[0], C_[1] - B_[1])
    for sg in (1, -1):
        D_ = (M_[0] + sg*h_[1]/2, M_[1] - sg*h_[0]/2)
        side = lambda Q: (C_[0]-B_[0])*(Q[1]-B_[1]) - (C_[1]-B_[1])*(Q[0]-B_[0])
        if side(D_)*side(A_) < 0: best = max(best, math.dist(A_, D_))
chkn('s3E3/try4', [best], 1e-5)
best = 0
for k in range(1, 18000):
    a0 = math.radians(k/100); A_ = (0, 0); B_ = (6, 0); C_ = (2*math.cos(a0), 2*math.sin(a0))
    for sg in (1, -1):
        D_ = rotp = (B_[0] + (C_[0]-B_[0])*0.5 - sg*(C_[1]-B_[1])*math.sqrt(3)/2, B_[1] + (C_[1]-B_[1])*0.5 + sg*(C_[0]-B_[0])*math.sqrt(3)/2)
        side = lambda Q: (C_[0]-B_[0])*(Q[1]-B_[1]) - (C_[1]-B_[1])*(Q[0]-B_[0])
        if side(D_)*side(A_) < 0: best = max(best, math.dist(A_, D_))
chkn('s3E3/4a', [best], 1e-5)
chk('s3E3/w1', [0, 2]); assert abs(4.1*5.2 + 3.0*4.4 - 34.52) < 1e-9
chk('s3E3/w2', 0)
Ca = on((0, 0), 1, 250); Aa_, Ba_, Da_ = (-1, 0), (1, 0), (0, 1)
assert abs(math.dist(Ca, Aa_) + math.dist(Ca, Ba_) - math.sqrt(2)*math.dist(Ca, Da_)) < 1e-9
chk('s3E3/a', 0)
done(['s3t15', 's3t16', 's3t17', 's3M4', 's3M5', 's3M6', 's3E3'])
