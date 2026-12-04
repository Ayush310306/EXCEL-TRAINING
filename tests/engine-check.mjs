import {mk,prep,val} from '../src/engine.js';
import {build,EX} from '../src/data.js';
import {LN,FN} from '../src/module1.js';
const m1=EX.filter(e=>e.mod===1);console.log('items',m1.length,'tasks',m1.filter(e=>e.chk).length);
const fresh=()=>mk(build());let bad=0;
// reference solutions must pass their own evaluator
for(const e of m1.filter(e=>e.chk)){const hf=fresh(),id=hf.getSheetId(e.sheet);hf.setCellContents({sheet:id,row:1,col:7},prep(e.sol));const r=e.chk(hf);if(!r.ok){bad++;console.log('FAIL',e.id,e.sol,r.msg)}}
console.log('self-check failures',bad);
// per-topic counts & duplicates
for(const f of FN){const t=m1.filter(e=>e.fn===f);const c=k=>t.filter(e=>e.kind===k).length;const sols=t.filter(e=>e.sol).map(e=>e.sol);if(c('demo')!==1||c('guided')!==3||c('indep')!==5||c('adv')!==2||new Set(sols).size!==sols.length)console.log('COUNT/DUP issue',f,c('demo'),c('guided'),c('indep'),c('adv'),sols.length-new Set(sols).size)}
// demos
for(const e of m1.filter(e=>e.demo)){const hf=fresh(),id=hf.getSheetId(e.demo[0]);hf.setCellContents({sheet:id,row:1,col:7},prep(e.demo[1]));const v=val(hf.getCellValue({sheet:id,row:1,col:7}));if(typeof v==='string'&&v[0]==='#'||v==='')console.log('DEMO issue',e.id,v)}
// negatives
const T=(id,f)=>{const e=EX.find(x=>x.id===id),hf=fresh(),i=hf.getSheetId(e.sheet);hf.setCellContents({sheet:i,row:1,col:7},prep(f));const r=e.chk(hf);console.log(id,JSON.stringify(f),'=>',r.ok,r.msg,'|',r.fix||'')};
T('SUM-G1','5000');T('SUM-G1','=SUM(D2:D56');T('SUM-G1','=AVERAGE(D2:D56)');T('SUM-G1','=SUM(D1:D56)');T('SUM-G1','=SUM(D2:D55)');T('SUM-G1','=SUM(1,2)');T('SUM-G1','=sum(D2:D56)');T('SUM-G1','=SUMM(D2:D56)');T('SUM-G1','=SUM(Q2:Q9)');
const x=EX.find(e=>e.id==='VLOOKUP-G1');console.log(x.task,x.sol);T('VLOOKUP-G1',x.sol.replace('FALSE','FALSE'));T('VLOOKUP-G1',x.sol.replace('FALSE','TRUE'));
console.log(EX.find(e=>e.id==='XLOOKUP-G1').sol);
