# SG Maths Thinkers · Primary 1 to Secondary 3

Free, interactive maths-thinking practice for pupils from Primary 1 to Secondary 3 in Singapore.
**Live site:** https://gisc.github.io/sgctmath/ (the home page lists every level; pick any level and jump straight to any topic)

- 🔍 **Let's Explore**: worked examples revealed one step at a time
- 💡 **Remember**: the key ideas in a few sentences
- ✏️ **Practise**: questions rated ★ to ★★★ with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser (localStorage)

Questions and stories are **original** and set in everyday Singapore life (kopitiam, prata shop, MRT, HDB estates). Each level's topic sequence is modelled on the contents list of a maths-thinking workbook for that level. No text or images from those books are reproduced. Scene illustrations at every level (P1 to P6 and Sec 1) are AI-generated; Leo the mascot and all maths diagrams are hand-coded SVG drawn to match each question.

## Contents
**Primary 1** (`#/p1`): complete. 10 units, 32 pages (25 topics, 2 Maths Stories, 4 Maths in Life pages and a Challenge Zone), 262 questions, following the P1 workbook's topic sequence: place value to 100, reading numbers, comparing length, mass and speed, missing signs, comparing with < and >, adding in columns, making tens, from points to solids, solids and flat shapes, cutting and joining shapes, number patterns, repeating patterns, missing digits, counting triangles, counting trips, making numbers from digit cards, queues, give and make equal, sum and difference, and undoing number sentences.

**Primary 2** (`#/p2`): complete. 10 units, 33 pages (24 topics, 3 Maths Stories, 5 Maths in Life pages and a Challenge Zone), 297 questions, following the P2 workbook's topic sequence: odd and even, length and mass, the meaning of × and ÷, brackets, splitting and making tens, multiplication and division, perimeter and area on grids, adding, taking and moving cubes, missing digits, filling in signs, number patterns, shapes for numbers, trees and intervals, stairs, sawing logs, queues, sum and times, difference and times, working backwards with halves, and fixing + − mistakes.

**Primary 3** (`#/p3`): complete. 12 units, 34 pages (26 topics, 3 Maths Stories, 4 Maths in Life pages and a Challenge Zone), 306 questions, following the P3 workbook's topic sequence: decimals and fractions, units of area and volume, grouping to calculate, perimeters and areas, magic shapes, table reasoning, patterns and calendars, meeting and catching up, model drawing, age problems, repeating patterns, intervals, working backwards, passing the ball, one-stroke routes, counting shapes, making numbers and overlapping groups.

**Secondary 1** (`#/s1`): complete. 6 chapters, 37 pages (24 topics, 7 method pages, 5 investigations and a Challenge Space), 428 questions including 6 self-check proofs, following the Sec 1 problem-solving workbook's sequence: real numbers (number lines, comparing, clever calculation, absolute value, new definitions, flowcharts and number bases, square and cube roots), algebraic expressions and patterns, linear and simultaneous equations, linear inequalities, geometry basics (cube nets, segments, angles, parallel lines, Euler's formula) and the coordinate plane. Each topic is split into question types: a worked example revealed step by step with a "why" note beside each step, then follow-ups, then Topic Practice ending in an Exam Style band. Pages beyond the Sec 1 syllabus carry a tag ("Sec 2 topic", "Beyond Sec 1").

**Secondary 3** (`#/s3`): in progress. 8 chapters planned (37 pages: 25 topics, 6 method pages, 5 investigations and a Challenge Space), following the Sec 3 problem-solving workbook's sequence: quadratic equations, quadratic functions, inverse proportion graphs, rotation, circles, similarity, trigonometry and new-style problems. Ready now: Chapter 1, Quadratic Equations (the discriminant, sum and product of roots, quadratic equations in real life). Every topic opens with a real Singapore puzzle to try before the method, has explorers to drag, and includes 21st Century Competencies tasks. Topics from Additional Mathematics or beyond O-level carry a tag ("A-Math topic", "Beyond O-level").

**Primary 4** (`#/p4`): all 13 units are complete, with 28 topics and about 280 practice questions.

**Primary 5** (`#/p5`): complete. 13 units, 34 pages (26 topics, 4 Maths Stories, 3 Maths in Life pages and a Challenge Zone), 298 questions, following the P5 workbook's topic sequence: number sense, factors and primes, area and surface area, logical thinking, journey graphs, drawing diagrams, supposition, equations, counting routes, colouring maps, overlapping, the worst case and the pigeonhole principle.

**Primary 6** (`#/p6`): complete. 9 units, 29 pages (21 topics, 3 Maths Stories, 4 Maths in Life pages and a Challenge Zone), 261 questions, following the P6 workbook's topic sequence: clever calculation, recurring decimals, defined operations, inequalities, powers, negative numbers, circles, cylinders and cones, arrangements and choosing groups, clock hands, work problems, letting a part be unknown, equations for fraction and percentage problems, and biggest and smallest.

Primary 4:

| Part | Units |
|---|---|
| A · Maths Abilities | 1 Number Sense · 2 Calculation Power · 3 Seeing Shapes · 4 Logical Thinking · 5 Maths Modelling |
| B · Maths Methods | 6 Draw a Model · 7 Work Backwards · 8 Make a Supposition · 9 Addition Principle · 10 Multiplication Principle · 11 Overlapping Groups · 12 Think About the Worst Case · 13 Challenge Zone |

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where possible, and checks that each puzzle has exactly one solution.

## Develop
A plain static site, with no build step.
```
python3 -m http.server   # then open http://localhost:8000
node tests.mjs           # checks every answer key against the site's own checker
for f in tools/verify/*.py tools/verify/p3/*.py tools/verify/p5/*.py tools/verify/p6/*.py; do python3 $f | tail -1; done   # independent recomputation
for f in tools/verify/s3/ch*.py; do PYTHONDONTWRITEBYTECODE=1 python3 $f | tail -1; done   # Sec 3 (needs sympy)
```
Content lives in `js/content/unitN.js` (P4), `js/content/p1/unitN.js` (P1), `js/content/p2/unitN.js` (P2), `js/content/p3/unitN.js` (P3), `js/content/p5/unitN.js` (P5), `js/content/p6/unitN.js` (P6) and `js/content/s1/` (Sec 1). SVG drawings (Leo and the maths diagrams) are in `js/art.js` and the unit files; AI illustrations are in `img/p1/`, `img/p2/`, `img/p3/`, `img/p4/`, `img/p5/`, `img/p6/` and `img/s1/`. The old P4 SVG scenes are kept in `img/p4/svg-backup/`. See `AUTHORING.md` before adding content.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0 © ComputingSG.
