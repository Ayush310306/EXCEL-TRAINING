import assert from 'node:assert/strict';
import {buildModule2,buildBase,MODULE2_TOPICS,MODULE2_EXERCISES} from '../src/data.js';
import {mk,prep,val} from '../src/engine.js';
const wb=buildModule2();
assert.deepEqual(Object.keys(wb),['Customer Master','Meal Details','Menu','Nutrition','Summary']);
assert.equal(MODULE2_TOPICS.length,12);
assert.equal(MODULE2_EXERCISES.length,36);
assert(!Object.keys(wb).some(x=>['Sales','Products','Employees','Students','Inventory','Formula Practice'].includes(x)));
// base data (no practice area) keeps the original table sizes
const base=buildBase();
assert.equal(base['Customer Master'].length,13);assert.equal(base['Meal Details'].length,13);assert.equal(base.Menu.length,127);assert.equal(base.Nutrition.length,18);
// removed columns
const cmHead=base['Customer Master'][0];
for(const gone of ['Rider Code','Gender','Location'])assert(!cmHead.includes(gone),`Customer Master must not contain ${gone}`);
assert.deepEqual(cmHead,['Sr No','Status','Client ID','Full Name','Default Address','V/NV','Allergy/Dislikes','Custom/GS','Meals (GS)','Day (GS)','Diet','CAT','Std/IC','CAT Check']);
assert(base['Customer Master'].every(r=>r.length===14));
assert.deepEqual(base.Nutrition[0],['Diet','CAT','MEAL','CAL','PROTEIN','CARBS','FATS']);
for(const gone of ['Recipe Protein','Recipe Carbs','Recipe Fats','Calorie Ratio'])assert(!base.Nutrition[0].includes(gone));
assert(base.Nutrition.every(r=>r.length===7));
assert(!JSON.stringify(base.Nutrition).includes('K2')&&!JSON.stringify(base.Nutrition).includes('H2*'),'no formula may still use Recipe/Ratio columns');
const md=base['Meal Details'];
assert(md[0].includes('B')&&md[0].includes('L')&&md[0].includes('S')&&md[0].includes('D'));
assert(md.slice(1).every(r=>[r[5],r[6],r[7],r[8]].every(v=>v===1||v===-1)));
// no #REF/#NAME errors anywhere after the column removal
const hf=mk(buildModule2());
for(const n of hf.getSheetNames()){const v=hf.getSheetValues(hf.getSheetId(n));v.forEach((row,r)=>row.forEach((x,c)=>{assert(!(x&&typeof x==='object'&&x.type)&&!(typeof x==='string'&&x.startsWith('#')),`${n} r${r+1}c${c+1}: ${JSON.stringify(x)}`)}))}
const cell=(s,a)=>{const m=a.match(/^([A-Z]+)(\d+)$/),col=[...m[1]].reduce((x,ch)=>x*26+ch.charCodeAt(0)-64,0)-1;return val(hf.getCellValue({sheet:hf.getSheetId(s),row:+m[2]-1,col}))};
const sum=(n)=>{const r=[...Array(11).keys()].map(i=>cell('Summary',`B${i+2}`));return r};
assert.deepEqual(sum(),[12,10,6,6,1,3.5,4,4,4,126,17]);   // summary metrics are unchanged by the column removal
// PF macro grams are now plain numbers; CS/Keto stay calculated
assert.equal(cell('Nutrition','E2'),15);assert.equal(cell('Nutrition','E8'),17);assert.equal(cell('Nutrition','G14'),Math.round(400*0.75/9));
// every exercise answer cell exists on its own sheet, starts empty and accepts its solution
const bySheet={};
for(const t of MODULE2_TOPICS){
 assert(t.exercises.every(e=>e.id&&e.kind));
 for(const e of t.exercises){
  if(e.action)continue;
  bySheet[e.sheet]=(bySheet[e.sheet]||0)+1;
  const h=mk(buildModule2()),id=h.getSheetId(e.target[0]);
  assert.equal(e.target[0],e.sheet);
  if(!e.inTable)assert.equal(h.getCellValue({sheet:id,row:e.target[1],col:e.target[2]}),null,`${e.id} answer cell should start empty`);
  h.setCellContents({sheet:id,row:e.target[1],col:e.target[2]},prep(e.formula));
  if(e.fillTo){h.copy({start:{sheet:id,row:e.target[1],col:e.target[2]},end:{sheet:id,row:e.target[1],col:e.target[2]}});for(let r=e.target[1]+1;r<=e.fillTo;r++)h.paste({sheet:id,row:r,col:e.target[2]})}
  const v=val(h.getCellValue({sheet:id,row:e.target[1],col:e.target[2]}));
  assert(v!==null&&v!==''&&!(typeof v==='string'&&v.startsWith('#')),`${e.id}: ${e.formula} -> ${v}`);
  assert(!e.task.includes('{cell}')&&e.task.includes(`${e.sheet}!${e.cell}`),`${e.id} task text must name its answer cell`);
  assert(!/Summary!B1[4-6]/.test(e.task)||e.sheet==='Summary');
 }
}
for(const s of ['Customer Master','Meal Details','Menu','Nutrition','Summary'])assert(bySheet[s]>=3,`${s} needs practice exercises (has ${bySheet[s]})`);
console.log('Module 2 exercise distribution:',bySheet);
console.log('Meal-planning workbook data checks passed.');
