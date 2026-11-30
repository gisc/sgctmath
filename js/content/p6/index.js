// Primary 6 topics. Each unit file exports its topics by id (p6t01, p6S1, …).
import unit1 from './unit1.js';
import unit2 from './unit2.js';
export const TOPICS = { ...unit1, ...unit2 };
