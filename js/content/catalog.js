// Course map. Topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original.
// fit: how a topic sits against the MOE P4 syllabus, taken from its own "Notes for parents & teachers":
//   'in' = within P4, 'mix' = starts with P4 work then goes further, 'stretch' = mostly beyond P4.
// It shows as a small tag on topic cards and topic pages (see FIT in app.js).
export const PARTS = [
  { id: 'A', title: 'Maths Abilities', blurb: 'Build number sense, calculation power, spatial sense, logical thinking and modelling.', color: '#0f9d94' },
  { id: 'B', title: 'Maths Methods', blurb: 'Learn powerful problem-solving strategies used in Singapore maths.', color: '#ff6b5b' },
];
export const UNITS = [
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#0f9d94',
    topics: [
      { id: 't01', n: 1, title: 'Decimals That Stop and Decimals That Go On', fit: 'stretch' },
      { id: 't02', n: 2, title: 'Comparing Recurring Decimals', fit: 'stretch' },
      { id: 't03', n: 3, title: 'Proper Fractions, Improper Fractions and Mixed Numbers', fit: 'in' },
      { id: 't04', n: 4, title: 'Using Letters to Stand for Numbers', fit: 'stretch' },
      { id: 'L1', n: 'Life', title: 'Maths in Life: Spread the Risk', feature: true, fit: 'in' },
    ] },
  { id: 2, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#4aa8ff',
    topics: [
      { id: 't05', n: 5, title: 'Smart Multiplication with the Distributive Law', fit: 'mix' },
      { id: 't06', n: 6, title: 'Place Value Puzzles', fit: 'mix' },
    ] },
  { id: 3, part: 'A', title: 'Seeing Shapes', icon: 'geometry', color: '#7b61ff',
    topics: [
      { id: 't07', n: 7, title: 'Cutting Up Shapes', fit: 'stretch' },
      { id: 't08', n: 8, title: 'Finding Angles Smartly', fit: 'stretch' },
      { id: 'L2', n: 'Life', title: 'Maths in Life: Beautiful Tessellations', feature: true, fit: 'stretch' },
    ] },
  { id: 4, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#f2a516',
    topics: [
      { id: 't09', n: 9, title: 'Planning Time Wisely', fit: 'stretch' },
      { id: 't10', n: 10, title: 'Choosing the Best Meeting Point', fit: 'stretch' },
      { id: 't11', n: 11, title: 'Detective Logic Games', fit: 'stretch' },
      { id: 't12', n: 12, title: 'Multiplication Digit Puzzles', fit: 'stretch' },
      { id: 't13', n: 13, title: 'Division Digit Puzzles', fit: 'stretch' },
      { id: 'S1', n: 'Story', title: 'Maths Story: The Sports Day Relay Plan', feature: true, fit: 'stretch' },
    ] },
  { id: 5, part: 'A', title: 'Maths Modelling', icon: 'model', color: '#ff6b5b',
    topics: [
      { id: 't14', n: 14, title: 'Boats Going Upstream and Downstream', fit: 'stretch' },
      { id: 't15', n: 15, title: 'Trains Crossing Bridges', fit: 'stretch' },
    ] },
  { id: 6, part: 'B', title: 'Draw a Model', icon: 'bar', color: '#0f9d94',
    topics: [
      { id: 't16', n: 16, title: 'Average', fit: 'stretch' },
      { id: 't17', n: 17, title: 'Excess and Shortage', fit: 'stretch' },
      { id: 't18', n: 18, title: 'Matching Quantities', fit: 'mix' },
      { id: 't19', n: 19, title: 'Number Patterns with a Common Difference', fit: 'mix' },
      { id: 'S2', n: 'Story', title: 'Maths Story: Counting the NDP Contingent', feature: true, fit: 'stretch' },
    ] },
  { id: 7, part: 'B', title: 'Work Backwards', icon: 'back', color: '#4aa8ff',
    topics: [{ id: 't20', n: 20, title: 'Working Backwards with Many Quantities', fit: 'mix' }] },
  { id: 8, part: 'B', title: 'Make a Supposition', icon: 'suppose', color: '#7b61ff',
    topics: [
      { id: 't21', n: 21, title: 'Chickens and Rabbits', fit: 'stretch' },
      { id: 't22', n: 22, title: 'Trying Out Specific Numbers', fit: 'stretch' },
      { id: 'S3', n: 'Story', title: 'Maths Story: Two Numbers, One Place', feature: true, fit: 'stretch' },
    ] },
  { id: 9, part: 'B', title: 'Addition Principle', icon: 'add', color: '#3dbb6b',
    topics: [{ id: 't23', n: 23, title: 'Page Number Problems', fit: 'stretch' }] },
  { id: 10, part: 'B', title: 'Multiplication Principle', icon: 'mult', color: '#f2a516',
    topics: [{ id: 't24', n: 24, title: 'Lining Up with Special Conditions', fit: 'stretch' }] },
  { id: 11, part: 'B', title: 'Overlapping Groups', icon: 'venn', color: '#ff6b5b',
    topics: [{ id: 't25', n: 25, title: 'Two and Three Overlapping Groups', fit: 'stretch' }] },
  { id: 12, part: 'B', title: 'Think About the Worst Case', icon: 'pigeon', color: '#0f9d94',
    topics: [{ id: 't26', n: 26, title: 'The Pigeonhole Principle', fit: 'stretch' }] },
  { id: 13, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#7b61ff',
    topics: [{ id: 'CZ', n: '★', title: 'Mixed Challenge Problems', feature: true, fit: 'stretch' }] },
];
