// Secondary 2 course map. The order follows the source workbook's contents (topics only);
// every question, story and picture here is original and set in Singapore.
// Ids carry an "s2" prefix. Pages: s2tNN topics, s2MN method pages, s2EN investigations, s2CZ challenge set.
export const PARTS = [
  { id: 'C1', tag: 'Chapter 1', title: 'Triangles and Congruent Triangles', blurb: 'The triangle side rule, areas that share a height or a base, congruent triangles, and the classic models and helper lines that unlock harder problems.', color: '#4b4fc9' },
  { id: 'C2', tag: 'Chapter 2', title: 'Reflection Symmetry', blurb: 'The perpendicular bisector, isosceles triangles with more than one answer, and an investigation: is it really isosceles?', color: '#0f9d94' },
  { id: 'C3', tag: 'Chapter 3', title: 'Expanding and Factorising', blurb: 'Laws of powers, the special products, simplify-then-evaluate, and factorising by grouping and by the cross method.', color: '#ff6b5b' },
  { id: 'C4', tag: 'Chapter 4', title: 'Algebraic Fractions', blurb: 'Simplify and evaluate, fractional equations with unknown constants, and real problems that lead to them.', color: '#f2a516' },
  { id: 'C5', tag: 'Chapter 5', title: 'Square Roots and Surds', blurb: 'Properties of square roots, comparing and simplifying surds, and patterns hidden in them.', color: '#7b61ff' },
  { id: 'C6', tag: 'Chapter 6', title: 'Pythagoras\' Theorem', blurb: 'Every case of a right-angled triangle, folding, shortest paths and moving points.', color: '#3dbb6b' },
  { id: 'C7', tag: 'Chapter 7', title: 'Quadrilaterals', blurb: 'The midpoint theorem, special quadrilaterals, folding, square models and shortest paths by reflection.', color: '#e0564a' },
  { id: 'C8', tag: 'Chapter 8', title: 'Linear Functions', blurb: 'Lines and equations, lines and inequalities, moving lines, lines with geometry, and linear models of real life.', color: '#2a8fd6' },
  { id: 'CZ', tag: 'Challenge', title: 'Challenge Space', blurb: 'Hard problems to stretch you, including proofs you check yourself.', color: '#23304a' },
];
export const UNITS = [
  { id: 1, part: 'C1', kicker: 'Chapter 1', title: 'Question Types', chapter: 'Triangles', icon: 'geometry', color: '#4b4fc9',
    topics: [
      { id: 's2t01', n: 1, title: 'The Triangle Side Rule' },
      { id: 's2t02', n: 2, title: 'Areas in Triangles' },
      { id: 's2t03', n: 3, title: 'Congruent Triangles' },
    ] },
  { id: 2, part: 'C1', kicker: 'Chapter 1', title: 'Methods', chapter: 'Triangles', icon: 'geometry', color: '#6a5acd',
    topics: [
      { id: 's2M1', n: 'Method', title: 'Method: Angle-Bisector Models', feature: true },
      { id: 's2M2', n: 'Method', title: 'Method: Two Congruence Models', feature: true },
      { id: 's2M3', n: 'Method', title: 'Method: Helper Lines for Congruence', feature: true },
    ] },
  { id: 3, part: 'C2', kicker: 'Chapter 2', title: 'Question Types and Investigation', chapter: 'Reflection Symmetry', icon: 'geometry', color: '#0f9d94',
    topics: [
      { id: 's2t04', n: 4, title: 'The Perpendicular Bisector' },
      { id: 's2t05', n: 5, title: 'Isosceles Triangles' },
      { id: 's2E1', n: 'Explore', title: 'Investigation: Is It Really Isosceles?', feature: true },
    ] },
  { id: 4, part: 'C3', kicker: 'Chapter 3', title: 'Question Types', chapter: 'Expanding and Factorising', icon: 'calc', color: '#ff6b5b',
    topics: [
      { id: 's2t06', n: 6, title: 'Laws of Powers' },
      { id: 's2t07', n: 7, title: 'The Special Products' },
      { id: 's2t08', n: 8, title: 'Simplify, Then Evaluate' },
      { id: 's2t09', n: 9, title: 'Factorising' },
      { id: 's2t10', n: 10, title: 'Using Factorisation' },
    ] },
  { id: 5, part: 'C3', kicker: 'Chapter 3', title: 'Methods and Investigations', chapter: 'Expanding and Factorising', icon: 'calc', color: '#e0564a',
    topics: [
      { id: 's2M4', n: 'Method', title: 'Method: Factorise by Substitution', feature: true },
      { id: 's2M5', n: 'Method', title: 'Method: Split a Term, Add a Term', feature: true },
      { id: 's2E2', n: 'Explore', title: 'Investigation: Letters for Numbers', feature: true },
      { id: 's2E3', n: 'Explore', title: 'Investigation: Factorising and Passwords', feature: true },
    ] },
  { id: 6, part: 'C4', kicker: 'Chapter 4', title: 'Question Types and Investigation', chapter: 'Algebraic Fractions', icon: 'calc', color: '#f2a516',
    topics: [
      { id: 's2t11', n: 11, title: 'Simplifying and Evaluating' },
      { id: 's2t12', n: 12, title: 'Fractional Equations with Unknown Constants' },
      { id: 's2t13', n: 13, title: 'Fractional Equations in Real Life' },
      { id: 's2E4', n: 'Explore', title: 'Investigation: Symmetry Everywhere', feature: true },
    ] },
  { id: 7, part: 'C5', kicker: 'Chapter 5', title: 'Question Types and Investigation', chapter: 'Square Roots and Surds', icon: 'number', color: '#7b61ff',
    topics: [
      { id: 's2t14', n: 14, title: 'Properties of Square Roots' },
      { id: 's2t15', n: 15, title: 'Working with Surds' },
      { id: 's2E5', n: 'Explore', title: 'Investigation: All Kinds of Averages', feature: true },
    ] },
  { id: 8, part: 'C6', kicker: 'Chapter 6', title: 'Question Types', chapter: 'Pythagoras\' Theorem', icon: 'geometry', color: '#3dbb6b',
    topics: [
      { id: 's2t16', n: 16, title: 'Pythagoras\' Theorem' },
      { id: 's2t17', n: 17, title: 'Using Pythagoras\' Theorem' },
    ] },
  { id: 9, part: 'C7', kicker: 'Chapter 7', title: 'Question Types', chapter: 'Quadrilaterals', icon: 'geometry', color: '#e0564a',
    topics: [
      { id: 's2t18', n: 18, title: 'The Midpoint Theorem' },
      { id: 's2t19', n: 19, title: 'Special Quadrilaterals' },
      { id: 's2t20', n: 20, title: 'Folding Quadrilaterals' },
    ] },
  { id: 10, part: 'C7', kicker: 'Chapter 7', title: 'Methods', chapter: 'Quadrilaterals', icon: 'geometry', color: '#c94a3f',
    topics: [
      { id: 's2M6', n: 'Method', title: 'Method: Square Models', feature: true },
      { id: 's2M7', n: 'Method', title: 'Method: Shortest Paths by Reflection', feature: true },
    ] },
  { id: 11, part: 'C8', kicker: 'Chapter 8', title: 'Question Types', chapter: 'Linear Functions', icon: 'calc', color: '#2a8fd6',
    topics: [
      { id: 's2t21', n: 21, title: 'Lines and Equations' },
      { id: 's2t22', n: 22, title: 'Lines and Inequalities' },
      { id: 's2t23', n: 23, title: 'Moving Lines' },
      { id: 's2t24', n: 24, title: 'Lines and Geometry' },
      { id: 's2t25', n: 25, title: 'Does Such a Point Exist?' },
      { id: 's2t26', n: 26, title: 'Linear Functions in Real Life' },
    ] },
  { id: 12, part: 'C8', kicker: 'Chapter 8', title: 'Method', chapter: 'Linear Functions', icon: 'calc', color: '#1f74b5',
    topics: [
      { id: 's2M8', n: 'Method', title: 'Method: Put Geometry on a Grid', feature: true },
    ] },
  { id: 13, part: 'CZ', kicker: 'Challenge', title: 'Challenge Space', chapter: 'Challenge', icon: 'star', color: '#23304a',
    topics: [
      { id: 's2CZ', n: 'Challenge', title: 'Challenge Space', feature: true },
    ] },
];
