// Engine + evaluator tests for lookups, absolute refs, cross-sheet refs, missing values, XLOOKUP, using the app's own code paths.
import {mk,prep,unprep,val} from '../src/engine.js';
import {build,EX,emp,prod,sales,buildModule2,MODULE2_TOPICS,MODULE2_EXERCISES} from '../src/data.js';
let fails=0;const eq=(n,a,b)=>{const ok=typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-6:a===b;if(!ok){fails++;console.log('FAIL',n,'actual:',a,'expected:',b)}else console.log('ok  ',n,'=',a)};
const hf=mk(build()),S=hf.getSheetId('Sales'),E=hf.getSheetId('Employees'),P=hf.getSheetId('Products');
const put=(sid,r,c,f)=>hf.setCellContents({sheet:sid,row:r,col:c},prep(f)),get=(sid,r,c)=>val(hf.getCellValue({sheet:sid,row:r,col:c}));
const price=id=>prod.find(p=>p[0]===id)[2];
// independent JS expectations (no engine involved)
const rev=sales.slice(1).map(x=>price(x[2])*x[3]),total=rev.reduce((a,b)=>a+b,0),north=sales.slice(1).reduce((a,x,i)=>a+(x[4]==='North'?rev[i]:0),0);
// 1 exact match FALSE (bare), also 0, and what TRUE does
put(S,1,8,'=VLOOKUP(C2,Products!A2:C13,3,FALSE)*D2');eq('VLOOKUP exact FALSE, cross-sheet',get(S,1,8),rev[0]);
put(S,1,8,'=VLOOKUP(C2,Products!A2:C13,3,0)*D2');eq('VLOOKUP exact 0',get(S,1,8),rev[0]);
// 2 absolute refs + fill down (relative adjusts, absolute stays)
put(S,1,5,'=VLOOKUP(C2,Products!$A$2:$C$13,3,FALSE)*D2');hf.copy({start:{sheet:S,row:1,col:5},end:{sheet:S,row:1,col:5}});for(let r=2;r<=90;r++)hf.paste({sheet:S,row:r,col:5});
eq('fill-down F2',get(S,1,5),rev[0]);eq('fill-down F50',get(S,49,5),rev[48]);eq('fill-down F91',get(S,90,5),rev[89]);
eq('F91 formula keeps absolute table',unprep(hf.getCellSerialized({sheet:S,row:90,col:5})),'=VLOOKUP(C91,Products!$A$2:$C$13,3,FALSE)*D91');
put(S,1,7,'=SUM(F2:F91)');eq('total revenue vs JS',get(S,1,7),total);
put(S,1,7,'=SUMIF(E2:E91,"North",F2:F91)');eq('North revenue vs JS',get(S,1,7),north);
// 3 missing values
put(E,1,7,'=VLOOKUP("E999",A2:E56,4,FALSE)');eq('VLOOKUP missing -> #N/A',get(E,1,7),'#N/A');
put(E,1,7,'=IFERROR(VLOOKUP("E999",A2:E56,4,FALSE),"Not found")');eq('IFERROR around missing',get(E,1,7),'Not found');
put(E,1,7,'=VLOOKUP("E012",A2:E56,4,FALSE)');eq('VLOOKUP found vs JS',get(E,1,7),emp[12][3]);
put(E,1,7,'=VLOOKUP("e012",A2:E56,4,FALSE)');eq('VLOOKUP case-insensitive like Excel',get(E,1,7),emp[12][3]);
// 4 custom XLOOKUP
put(P,1,7,'=XLOOKUP("P07",A2:A13,C2:C13)');eq('XLOOKUP found',get(P,1,7),price('P07'));
put(P,1,7,'=XLOOKUP("P99",A2:A13,C2:C13,"No such product")');eq('XLOOKUP not found + fallback','No such product',get(P,1,7));
put(P,1,7,'=XLOOKUP("P99",A2:A13,C2:C13)');eq('XLOOKUP not found, no fallback -> #N/A',get(P,1,7),'#N/A');
put(E,1,7,'=XLOOKUP(B10,B2:B56,A2:A56)');eq('XLOOKUP leftward',get(E,1,7),emp.find(x=>x[1]===emp[9][1])[0]);
put(S,1,7,'=XLOOKUP(C2,Products!A2:A13,Products!C2:C13)*D2');eq('XLOOKUP cross-sheet',get(S,1,7),rev[0]);
// 5 evaluator accepts equivalents, rejects wrong, using the real exercise objects
const ex=id=>EX.find(e=>e.id===id),run=(id,f)=>{const h=mk(build()),i=h.getSheetId(ex(id).sheet);if(id==='m2'||id==='m3'){h.setCellContents({sheet:i,row:1,col:5},prep('=VLOOKUP(C2,Products!$A$2:$C$13,3,FALSE)*D2'));h.copy({start:{sheet:i,row:1,col:5},end:{sheet:i,row:1,col:5}});for(let r=2;r<=90;r++)h.paste({sheet:i,row:r,col:5})}
 h.setCellContents({sheet:i,row:1,col:id==='m1'?5:7},prep(f));const r=ex(id).chk(h);console.log('     ['+id+'] '+f+' ->',r.msg);return r};
eq('m1 accepts FALSE',run('m1','=VLOOKUP(C2,Products!$A$2:$C$13,3,FALSE)*D2').ok,true);
eq('m1 accepts INDEX/MATCH? (must use VLOOKUP) -> rejected',run('m1','=INDEX(Products!C2:C13,MATCH(C2,Products!A2:A13,0))*D2').ok,false);
eq('m1 rejects approximate TRUE (wrong answer)',run('m1','=VLOOKUP(C2,Products!$A$2:$C$13,3,TRUE)*D2').ok,false);
eq('m1 rejects typed constant',run('m1','32500').ok,false);
eq('m2 accepts SUM(F2:F91)',run('m2','=SUM(F2:F91)').ok,true);
eq('m2 rejects SUM(F2:F90)',run('m2','=SUM(F2:F90)').ok,false);
eq('m3 accepts SUMIF North',run('m3','=SUMIF(E2:E91,"North",F2:F91)').ok,true);
eq('m3 rejects South',run('m3','=SUMIF(E2:E91,"South",F2:F91)').ok,false);
// Module 2 curriculum and connected workbook checks.
const wb=buildModule2();
eq('Module 2 topic count',MODULE2_TOPICS.length,12);
eq('Module 2 demonstration count',MODULE2_TOPICS.filter(t=>!!t.demo).length,12);
eq('Module 2 exercise count',MODULE2_EXERCISES.length,36);
eq('3 exercises per topic',MODULE2_TOPICS.every(t=>t.exercises.length===3),true);
eq('five initial Module 2 sheets',Object.keys(wb).join(','),'Sales,Products,Employees,Customers,Summary');
eq('100 Sales records',wb.Sales.length-1,100);
eq('40 Products',wb.Products.length-1,40);
eq('45 Employees',wb.Employees.length-1,45);
eq('50 Customers',wb.Customers.length-1,50);
const h2=mk(wb),s2=h2.getSheetId('Sales'),p2=h2.getSheetId('Products'),c2=h2.getSheetId('Customers'),sum2=h2.getSheetId('Summary');
const put2=(sid,r,c,f)=>h2.setCellContents({sheet:sid,row:r,col:c},prep(f)),get2=(sid,r,c)=>val(h2.getCellValue({sheet:sid,row:r,col:c}));
const firstSale=wb.Sales[1],firstProduct=wb.Products.find(row=>row[0]===firstSale[4]);
put2(s2,1,7,'=VLOOKUP(E2,Products!A2:D41,4,FALSE)');eq('Module 2 product VLOOKUP',get2(s2,1,7),firstProduct[3]);
put2(s2,1,8,'=F2*H2');h2.copy({start:{sheet:s2,row:1,col:8},end:{sheet:s2,row:1,col:8}});for(let r=2;r<=100;r++)h2.paste({sheet:s2,row:r,col:8});
eq('Module 2 relative formula copy result',get2(s2,100,8),wb.Sales[100][5]*wb.Sales[100][7]||0);
eq('Module 2 relative formula adjusted',unprep(h2.getCellSerialized({sheet:s2,row:100,col:8})),'=F101*H101');
const expectedRevenue=wb.Sales.slice(1).reduce((total,row)=>total+row[5]*row[7],0);
put2(sum2,2,1,'=SUM(Sales!I2:I101)');eq('Module 2 summary total revenue',get2(sum2,2,1),expectedRevenue);
put2(sum2,22,1,'=SUMIF(Sales!G2:G101,"North",Sales!I2:I101)');
const expectedNorth=wb.Sales.slice(1).reduce((total,row)=>total+(row[6]==='North'?row[5]*row[7]:0),0);eq('Module 2 regional revenue',get2(sum2,22,1),expectedNorth);
put2(s2,1,9,'=F2*H2*(1+Summary!$B$5)');h2.copy({start:{sheet:s2,row:1,col:9},end:{sheet:s2,row:1,col:9}});h2.paste({sheet:s2,row:2,col:9});
eq('Module 2 absolute tax reference copied',unprep(h2.getCellSerialized({sheet:s2,row:2,col:9})),'=F3*H3*(1+Summary!$B$5)');
put2(sum2,25,1,'=XLOOKUP(Sales!D2,Customers!A2:A51,Customers!D2:D51,"Not found")');
const cust=wb.Customers.find(row=>row[0]===firstSale[3]);eq('Module 2 XLOOKUP customer segment',get2(sum2,25,1),cust[3]);
const employee=wb.Employees.find(row=>row[0]===firstSale[2]);put2(sum2,27,1,'=XLOOKUP(Sales!C2,Employees!A2:A46,Employees!C2:C46,"Not found")');eq('Module 2 XLOOKUP employee department',get2(sum2,27,1),employee[2]);
// Mixed-reference sensitivity grid: copy right and down while $A locks the source column and $40 locks the rate row.
put2(sum2,40,1,'=$A41*(1-B$40)');h2.copy({start:{sheet:sum2,row:40,col:1},end:{sheet:sum2,row:40,col:1}});
for(let c=2;c<=3;c++)h2.paste({sheet:sum2,row:40,col:c});
for(let c=1;c<=3;c++){h2.copy({start:{sheet:sum2,row:40,col:c},end:{sheet:sum2,row:40,col:c}});for(let r=41;r<=42;r++)h2.paste({sheet:sum2,row:r,col:c})}
eq('Module 2 mixed reference copy across',unprep(h2.getCellSerialized({sheet:sum2,row:40,col:2})),'=$A41*(1-C$40)');
eq('Module 2 mixed reference copy down',unprep(h2.getCellSerialized({sheet:sum2,row:41,col:1})),'=$A42*(1-B$40)');
// Learner-created worksheets can be added, renamed, moved, copied and deleted.
const created=h2.addSheet('Practice');const practiceId=h2.getSheetId('Practice');h2.renameSheet(practiceId,'Regional Practice');
const copied=h2.addSheet('Regional Practice Copy');h2.setSheetContent(h2.getSheetId(copied??'Regional Practice Copy'),h2.getSheetSerialized(h2.getSheetId('Regional Practice')));
h2.moveSheet(h2.getSheetId('Regional Practice'),0);eq('Module 2 worksheet move to first',h2.getSheetNames()[0],'Regional Practice');
h2.removeSheet(h2.getSheetId('Regional Practice Copy'));eq('Module 2 worksheet delete copy',h2.getSheetId('Regional Practice Copy'),undefined);
console.log(fails?`\n${fails} FAILURES`:'\nAll existing and new Module 2 data/engine checks passed');process.exit(fails?1:0);
