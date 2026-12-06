# Independent checks for the S3 Challenge Space (s3CZ).
from common import *
import numpy as np
# a: BC = 2 sin(α/2) for AB = AC = 1
for a in (20, 75, 130):
    B, C = on((0, 0), 1, 0), on((0, 0), 1, a); assert abs(math.dist(B, C) - 2*math.sin(math.radians(a/2))) < 1e-12
seen.add('s3CZ/a')
P5 = [on((0, 0), 1, 90 + 72*k) for k in range(5)]; s = math.dist(P5[0], P5[1]); chkn('s3CZ/b', [math.dist(P5[0], P5[2])/s])
xs = np.linspace(-5, 15, 200001)
chkn('s3CZ/c', [round(min(sum(abs(k - x) for k in range(1, 10)) for x in xs), 9)])
chkn('s3CZ/d', [round(min(sum(abs(k - x) for k in range(1, 11)) for x in xs), 9)])
# e: equal circles through A, B; random line through A
A, B = (0, 0), (2, 0); O1, O2 = (1, 1.5), (1, -1.5); R = math.dist(O1, A)
for t in (10, 40, 75, 120):
    u = (math.cos(math.radians(t)), math.sin(math.radians(t)))
    P = tuple(A[i] + 2*(u[0]*(O1[0]-A[0]) + u[1]*(O1[1]-A[1]))*u[i] for i in range(2)); Q = tuple(A[i] + 2*(u[0]*(O2[0]-A[0]) + u[1]*(O2[1]-A[1]))*u[i] for i in range(2))
    assert abs(math.dist(B, P) - math.dist(B, Q)) < 1e-9
seen.add('s3CZ/e')
# f: random search for min B/T with sum 0
rng = np.random.default_rng(1); best = 9
for _ in range(200000):
    a = rng.normal(size=4); a -= a.mean(); T = max(abs(a)); Bv = max(abs(a - np.roll(a, -1))); best = min(best, Bv/T)
assert best >= 1 - 1e-9 and best < 1.05
a = np.array([1, 0, -1, 0]); chkn('s3CZ/f', [max(abs(a - np.roll(a, -1)))/max(abs(a))])
C = math.degrees(math.acos((49 + 64 - 169)/(2*7*8))); chkn('s3CZ/g', [0.5*7*8*math.sin(math.radians(C))])
pts = [(5*math.cos(t), 5*math.sin(t)) for t in np.linspace(0, math.pi/2, 20001)]
L = sum(math.dist(((pts[i][0])/2, (pts[i][1])/2), ((pts[i+1][0])/2, (pts[i+1][1])/2)) for i in range(len(pts) - 1)); chkn('s3CZ/h', [L], tol=1e-6)
chkn('s3CZ/i', [min(math.sqrt(x*x + 9) + math.sqrt((8 - x)**2 + 1) for x in np.linspace(0, 8, 800001))], tol=1e-8)
# j: obtuse A
B, C = on((0, 0), 3, 200), on((0, 0), 3, 340); A = on((0, 0), 3, 280)
assert ang(B, A, C) > 90 and abs(math.dist(B, C)/math.sin(math.radians(ang(B, A, C))) - 6) < 1e-9; seen.add('s3CZ/j')
done(['s3CZ'])
