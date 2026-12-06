# Independent checks for the S2 Challenge Space (s2CZ), by brute force where possible.
from common import *
import itertools, math
x, k = sp.symbols('x k', real=True)
best = max(((251 - C - D) // 2) * ((251 - C - D) - (251 - C - D) // 2) * C * D for C in range(1, 61) for D in range(1, 55)); chk('s2CZ/a', [best])
def ndiv(a):
    e2 = a[2] + 2 * a[4] + a[6] + 3 * a[8]; e3 = a[3] + a[6] + 2 * a[9]; return (e2 + 1) * (e3 + 1) * (a[5] + 1) * (a[7] + 1)
chk('s2CZ/b', [max(ndiv(dict(zip(range(1, 10), p))) for p in itertools.permutations(range(1, 10)))])
a_, b_, n_, m_ = sp.symbols('a b n m', positive=True)
assert sp.simplify((a_ - b_) / (sp.sqrt(a_) + sp.sqrt(b_)) - (sp.sqrt(a_) - sp.sqrt(b_))) == 0
for nv, mv in [(5, 2), (9, 4), (7.5, 1.2)]:
    assert abs(1 - mv / (math.sqrt(nv * (nv - mv)) + nv) - math.sqrt(nv - mv) / math.sqrt(nv)) < 1e-12
seen.add('s2CZ/c')
assert sp.expand((n_ - a_) * (n_ - b_) - (n_ - a_ - b_) * n_) == a_ * b_; seen.add('s2CZ/d')
chk('s2CZ/e', [round(sum(1 / (math.sqrt(i) + math.sqrt(i + 1)) for i in range(1, 100)), 9)])
xs = 3 / (k + 1); S1 = sp.Intersection(sp.solveset(xs > 0, k, sp.S.Reals), sp.solveset(5 - xs > 0, k, sp.S.Reals))
got = D['s2CZ/f'][0]; ok = S1 == sp.Interval.open(sp.Rational(-2, 5), sp.oo) and got == 'k>-2/5'; seen.add('s2CZ/f'); print(('OK  ' if ok else 'BAD ') + f's2CZ/f: {got} vs {S1}'); bad.append('s2CZ/f') if not ok else None
chk('s2CZ/g', [len({tuple(sorted((12, b))) for b in range(1, 200) for c in range(1, 200) if 144 + b * b == c * c})])
if __name__ == '__main__':
    done(['s2CZ'])
