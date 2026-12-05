import assert from 'node:assert/strict';
import {MODULE3_TOPICS,MODULE3_EXERCISES} from '../src/module3-data.js';
assert.equal(MODULE3_TOPICS.length,8);
assert(MODULE3_TOPICS.every(t=>t.exercises.length===3));
assert.equal(MODULE3_EXERCISES.length,24);
assert(MODULE3_TOPICS.every(t=>t.exercises.every(e=>e.length===5)));
const used=new Set(MODULE3_TOPICS.flatMap(t=>t.exercises.map(e=>e[4])));
assert.deepEqual([...used].sort(),['Customer Master','Meal Details','Menu','Nutrition','Summary']);
console.log('Meal-data tools module checks passed.');
