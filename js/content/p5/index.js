// Primary 5 topics. Each unit file exports its topics by id (p5t01, p5S1, …).
import unit1 from './unit1.js';
import unit2 from './unit2.js';
export const TOPICS = { ...unit1, ...unit2 };
