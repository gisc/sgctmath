# Independent check of every answer in js/content/p5/unit2.js (P5 Unit 2: Calculation Power).
from math import gcd, isqrt
ok = True
def chk(qid, got, stored):
    global ok
    good = got == stored; ok &= good
    print(f"{'OK ' if good else 'BAD'} {qid}: computed {got}  stored {stored}")
facs = lambda n: [d for d in range(1, n + 1) if n % d == 0]
def is_prime(n): return n > 1 and all(n % d for d in range(2, isqrt(n) + 1))

print('--- p5t02 Factors and Multiples')
chk('explore 36', (facs(36), len(facs(36))), ([1, 2, 3, 4, 6, 9, 12, 18, 36], 9))
# a: 6x8=48 statements
st = [48 % 6 == 0 and 48 % 8 == 0, 8 % 48 == 0, 48 % 6 == 0 and 48 % 8 == 0, 6 % 48 == 0]
chk('a', [i for i, t in enumerate(st) if t], [0, 2])
chk('b', (40 // 2, 40 // 10, 40 // 5, len(facs(40))), (20, 4, 8, 8))
# c: "always true" statements tested on 1..200
st = [all(min(k * n for k in range(1, 5)) == n for n in range(1, 201)),
      all(all(f < n for f in facs(n)) for n in range(1, 201)),
      all(n % 1 == 0 for n in range(1, 201)),
      all(len(facs(a)) <= len(facs(b)) for a in range(1, 60) for b in range(a + 1, 60))]
chk('c', [i for i, t in enumerate(st) if t], [0, 2])
chk('d', [n for n in range(31, 60) if n % 6 == 0 and n % 8 == 0], [48])
chk('e', ([n for n in facs(45) if n % 3 == 0 and 10 < n < 40], [n for n in facs(48) if n % 6 == 0 and 20 < n < 40]), ([15], [24]))
N = 2 * 5 * 7
chk('f', (len(facs(N)), max(f for f in facs(N) if f < N)), (8, 35))
chk('g', sum(1 for d in facs(60) if d > 1 and 60 // d > 1), 10)
chk('h', sum(1 for n in range(1, 51) if len(facs(n)) % 2), 7)
chk('i', [n for n in range(31, 100) if n % 2 and len(facs(n)) == 3], [49])

print('--- p5t03 HCF and LCM')
from math import lcm
chk('explore', (gcd(42, 30), (42 // 6) * (30 // 6), lcm(42, 30), gcd(42, 30) * lcm(42, 30) == 42 * 30), (6, 35, 210, True))
chk('a', (gcd(12, 18), lcm(12, 18)), (6, 36))
chk('b', (gcd(45, 75), 45 // 15 + 75 // 15), (15, 8))
chk('c', (lcm(4, 6), gcd(24, 36), lcm(5, 8), gcd(20, 28)), (12, 12, 40, 4))
t = 6 * 60 + 30 + lcm(12, 15); chk('d', (t // 60, t % 60), (7, 30))
# e: brute force greatest prefects p: 62 = p*k + 2 (p > 2) and 45 + 3 = p*m
chk('e', max(p for p in range(3, 63) if 62 % p == 2 and 48 % p == 0), 12)
chk('f', min(n for n in range(1, 1000) if n % 3 == 2 and n % 4 == 3 and n % 5 == 4), 59)
chk('g', [n for n in range(51, 100) if n % 4 == 1 and n % 6 == 1 and n % 9 == 1], [73])
chk('h', [(x, y) for x in range(1, 80) for y in range(x, 80) if x + y == 80 and gcd(x, y) == 8 and lcm(x, y) == 168], [(24, 56)])
chk('i', sum(1 for s in range(0, 601) if s % 6 == 0 and s % 8 == 0 and s % 10 == 0), 6)

print('--- p5t04 Primes and composites')
P = [n for n in range(2, 200) if is_prime(n)]
chk('explore', ([n for n in range(1, 51) if is_prime(n)], is_prime(91), facs(13), facs(1)), ([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], False, [1, 13], [1]))
chk('a', [i for i, n in enumerate([21, 29, 39, 41, 51, 57]) if is_prime(n)], [1, 3])
pr = sum(1 for n in range(1, 31) if is_prime(n)); chk('b', (pr, 30 - pr - 1, 1), (10, 19, 1))
def two_primes(n): return [(a, n // a) for a in P if a * a <= n and n % a == 0 and is_prime(n // a)]
chk('c', (two_primes(26), two_primes(65), two_primes(91)), ([(2, 13)], [(5, 13)], [(7, 13)]))
chk('d', [(a, b) for a in P for b in P if a < b and a + b == 45], [(2, 43)])
chk('e', [(c, 125 // c) for c in range(1, 126) if 125 % c == 0 and is_prime(c) and len(facs(125 // c)) > 2], [(5, 25)])
chk('f', [a + b + c for a in P for b in P for c in P if a < b < c and a + b == 16 and b + c == 24], [29])
chk('g', sum(1 for n in range(60, 81) if is_prime(n)), 5)
chk('h', [(p, q) for p in P for q in P if 3 * p + 5 * q == 43], [(11, 2)])
# i: smallest M such that 8 primes <= M (repeats allowed) can sum to 200 (DP)
def can(M):
    ps = [p for p in P if p <= M]; reach = {0}
    for _ in range(8): reach = {r + p for r in reach for p in ps if r + p <= 200}
    return 200 in reach
chk('i', min(M for M in P if can(M) and M in P and any(True for _ in [0])), 29)
print('ALL OK' if ok else 'PROBLEMS FOUND')
