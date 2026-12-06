// Secondary 3 course map. The order follows the source workbook's contents (topics only);
// every question, story and picture here is original and set in Singapore.
// Ids carry an "s3" prefix. Pages: s3tNN topics, s3MN method pages, s3EN investigations, s3CZ challenge set.
export const PARTS = [
  { id: 'C1', tag: 'Chapter 1', title: 'Quadratic Equations', blurb: 'What the discriminant says about the roots, the sum and product of the roots, and quadratic equations in real problems.', color: '#4b4fc9' },
  { id: 'C2', tag: 'Chapter 2', title: 'Quadratic Functions', blurb: 'Reading parabolas, linking graphs with equations and inequalities, moving and reflecting graphs, and the best value in real problems.', color: '#0f9d94' },
  { id: 'C3', tag: 'Chapter 3', title: 'Inverse Proportion Graphs', blurb: 'Graphs of y = k/x, what k tells you about areas, and where the curves meet straight lines.', color: '#ff6b5b' },
  { id: 'C4', tag: 'Chapter 4', title: 'Rotation', blurb: 'Two classic rotation methods that join scattered lengths into one triangle.', color: '#f2a516' },
  { id: 'C5', tag: 'Chapter 5', title: 'Circles', blurb: 'Chords and angles in circles, arcs, sectors and cones, tangents, and how two circles sit together.', color: '#7b61ff' },
  { id: 'C6', tag: 'Chapter 6', title: 'Similarity', blurb: 'Spotting similar triangles, measuring heights with shadows, moving points, and the classic similarity models.', color: '#3dbb6b' },
  { id: 'C7', tag: 'Chapter 7', title: 'Trigonometry', blurb: 'Trigonometric ratios, solving triangles, and heights, slopes and bearings in real life.', color: '#e0564a' },
  { id: 'C8', tag: 'Chapter 8', title: 'New-Style Problems', blurb: 'Constructions, new definitions, does such a figure exist, folding, and shortest and longest paths.', color: '#2a8fd6' },
  { id: 'CZ', tag: 'Challenge', title: 'Challenge Space', blurb: 'Hard problems to stretch you, including proofs you check yourself.', color: '#23304a' },
];
export const UNITS = [
  { id: 1, part: 'C1', kicker: 'Chapter 1', title: 'Question Types', chapter: 'Quadratic Equations', icon: 'calc', color: '#4b4fc9',
    topics: [
      { id: 's3t01', n: 1, title: 'The Discriminant' },
      { id: 's3t02', n: 2, title: 'Sum and Product of Roots' },
      { id: 's3t03', n: 3, title: 'Quadratic Equations in Real Life' },
    ] },
  { id: 2, part: 'C2', kicker: 'Chapter 2', title: 'Question Types', chapter: 'Quadratic Functions', icon: 'calc', color: '#0f9d94',
    topics: [
      { id: 's3t04', n: 4, title: 'Reading Quadratic Graphs' },
      { id: 's3t05', n: 5, title: 'Graphs, Equations and Inequalities' },
      { id: 's3t06', n: 6, title: 'Moving and Reflecting Parabolas' },
      { id: 's3t07', n: 7, title: 'Quadratic Functions in Real Life' },
    ] },
  { id: 3, part: 'C2', kicker: 'Chapter 2', title: 'Investigation', chapter: 'Quadratic Functions', icon: 'calc', color: '#0b7f78',
    topics: [
      { id: 's3E1', n: 'Explore', title: 'Investigation: Are the Traffic Lights Timed Well?', feature: true },
    ] },
  { id: 4, part: 'C3', kicker: 'Chapter 3', title: 'Question Types and Method', chapter: 'Inverse Proportion Graphs', icon: 'calc', color: '#ff6b5b',
    topics: [
      { id: 's3t08', n: 8, title: 'Graphs of y = k/x' },
      { id: 's3t09', n: 9, title: 'What k Tells You' },
      { id: 's3t10', n: 10, title: 'Curves Meet Straight Lines' },
      { id: 's3M1', n: 'Method', title: 'Method: Finding k with Algebra', feature: true },
    ] },
  { id: 5, part: 'C4', kicker: 'Chapter 4', title: 'Methods', chapter: 'Rotation', icon: 'geometry', color: '#f2a516',
    topics: [
      { id: 's3M2', n: 'Method', title: 'Method: Rotate to Join Three Lengths', feature: true },
      { id: 's3M3', n: 'Method', title: 'Method: The Fermat Point', feature: true },
    ] },
  { id: 6, part: 'C5', kicker: 'Chapter 5', title: 'Question Types', chapter: 'Circles', icon: 'geometry', color: '#7b61ff',
    topics: [
      { id: 's3t11', n: 11, title: 'Chords and Angles in Circles' },
      { id: 's3t12', n: 12, title: 'Arcs, Sectors and Cones' },
      { id: 's3t13', n: 13, title: 'Lines and Circles' },
      { id: 's3t14', n: 14, title: 'Two Circles' },
    ] },
  { id: 7, part: 'C5', kicker: 'Chapter 5', title: 'Investigation', chapter: 'Circles', icon: 'geometry', color: '#9a6cff',
    topics: [
      { id: 's3E2', n: 'Explore', title: 'Investigation: Where Should You Shoot from?', feature: true },
    ] },
  { id: 8, part: 'C6', kicker: 'Chapter 6', title: 'Question Types', chapter: 'Similarity', icon: 'geometry', color: '#3dbb6b',
    topics: [
      { id: 's3t15', n: 15, title: 'Similar Triangles' },
      { id: 's3t16', n: 16, title: 'Shadows and Heights' },
      { id: 's3t17', n: 17, title: 'Moving Points and Similar Triangles' },
    ] },
  { id: 9, part: 'C6', kicker: 'Chapter 6', title: 'Methods and Investigation', chapter: 'Similarity', icon: 'geometry', color: '#2f9e5a',
    topics: [
      { id: 's3M4', n: 'Method', title: 'Method: The A and 8 Shapes', feature: true },
      { id: 's3M5', n: 'Method', title: 'Method: Shared Angles and Three Equal Angles', feature: true },
      { id: 's3M6', n: 'Method', title: 'Method: Hand-in-Hand Figures', feature: true },
      { id: 's3E3', n: 'Explore', title: 'Investigation: The Remarkable Quadrilateral', feature: true },
    ] },
  { id: 10, part: 'C7', kicker: 'Chapter 7', title: 'Question Types', chapter: 'Trigonometry', icon: 'geometry', color: '#e0564a',
    topics: [
      { id: 's3t18', n: 18, title: 'Trigonometric Ratios' },
      { id: 's3t19', n: 19, title: 'Solving Triangles' },
      { id: 's3t20', n: 20, title: 'Heights, Slopes and Bearings' },
    ] },
  { id: 11, part: 'C7', kicker: 'Chapter 7', title: 'Investigations', chapter: 'Trigonometry', icon: 'geometry', color: '#c94a40',
    topics: [
      { id: 's3E4', n: 'Explore', title: 'Investigation: Design a Sunshade', feature: true },
      { id: 's3E5', n: 'Explore', title: 'Investigation: The Secret in the Sine', feature: true },
    ] },
  { id: 12, part: 'C8', kicker: 'Chapter 8', title: 'Question Types', chapter: 'New-Style Problems', icon: 'star', color: '#2a8fd6',
    topics: [
      { id: 's3t21', n: 21, title: 'Constructions' },
      { id: 's3t22', n: 22, title: 'New Definitions' },
      { id: 's3t23', n: 23, title: 'Does Such a Figure Exist?' },
      { id: 's3t24', n: 24, title: 'Folding Problems' },
      { id: 's3t25', n: 25, title: 'Shortest and Longest' },
    ] },
  { id: 13, part: 'CZ', kicker: 'Challenge', title: 'Challenge Space', chapter: 'Challenge', icon: 'star', color: '#23304a',
    topics: [
      { id: 's3CZ', n: 'Challenge', title: 'Challenge Space', feature: true },
    ] },
];
