import assert from 'node:assert/strict';
import {mk,prep,val} from '../src/engine.js';
import {build,EX} from '../src/data.js';
const pos=cell=>{const m=cell.match(/^([A-Z]+)(\d+)$/);return {col:[...m[1]].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1,row:Number(m[2])-1}};
const sheetsUsed=new Set();
for(const e of EX.filter(x=>x.chk)){
 const hf=mk(build()),id=hf.getSheetId(e.sheet),p=pos(e.cell);
 sheetsUsed.add(e.sheet);
 // the answer cell must start empty, then accept the model solution
 assert.equal(hf.getCellValue({sheet:id,row:p.row,col:p.col}),null,`${e.id}: answer cell ${e.sheet}!${e.cell} should start empty`);
 hf.setCellContents({sheet:id,row:p.row,col:p.col},prep(e.sol));
 const result=e.chk(hf);
 assert.equal(result.ok,true,`${e.id}: ${result.msg}`);
 const v=val(hf.getCellValue({sheet:id,row:p.row,col:p.col}));
 assert(!(typeof v==='string'&&v.startsWith('#')),`${e.id} returned ${v}`);
}
assert.deepEqual([...sheetsUsed].sort(),['Customer Master','Meal Details','Menu','Nutrition','Summary']);
console.log('Module 1 formula exercise checks passed on all 5 sheets.');
