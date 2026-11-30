// Primary 3 topics. Each unit file exports its topics by id (p3t01, p3S1, …).
import unit1 from './unit1.js';
import unit2 from './unit2.js';
import unit3 from './unit3.js';
import unit4 from './unit4.js';
import unit5 from './unit5.js';
import unit6 from './unit6.js';
export const TOPICS = { ...unit1, ...unit2, ...unit3, ...unit4, ...unit5, ...unit6 };
