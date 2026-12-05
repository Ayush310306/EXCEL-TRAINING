import {useEffect,useRef,useState} from 'react';
import {build,EX,MODS,buildModule2,MODULE2_TOPICS,MODULE2_EXERCISES,DATA_COLS,DATA_ROWS,PRACTICE_START} from './data.js';
import {mk,val,prep,unprep} from './engine.js';
import {LN,FN} from './module1.js';
import ModuleThree,{MODULE3_EXERCISES} from './module3.jsx';
import {handleSpreadsheetKeyDown} from './keyboard.js';
const L=n=>String.fromCharCode(65+n),sleep=ms=>new Promise(r=>setTimeout(r,ms)),num=v=>typeof v==='number'?Math.round(v*1e4)/1e4:String(v);
const LVL=['','Level 1: Basic','Level 2: Intermediate','Level 3: Advanced'];
const localDate=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const parseCell=cell=>{const m=String(cell||'A1').match(/^([A-Z]+)(\d+)$/);let c=0;for(const ch of m[1])c=c*26+ch.charCodeAt(0)-64;return {r:Number(m[2])-1,c:c-1}};
// Scroll only the spreadsheet box (never the web page) so the selected cell stays visible.
const scrollCellIntoBox=(wrap,selector)=>{const td=wrap?.querySelector?.(selector);if(!wrap||!td||!td.getBoundingClientRect)return;const w=wrap.getBoundingClientRect(),t=td.getBoundingClientRect();if(t.right>w.right)wrap.scrollLeft+=t.right-w.right+8;else if(t.left<w.left+46)wrap.scrollLeft-=w.left+46-t.left;if(t.bottom>w.bottom)wrap.scrollTop+=t.bottom-w.bottom+8;else if(t.top<w.top+30)wrap.scrollTop-=w.top+30-t.top};
const cycleReference=text=>{const value=String(text??'');const re=/(\$?)([A-Z]{1,3})(\$?)(\d+)/;const m=value.match(re);if(!m)return value;const states=[['$','$'],['','$'],['$',''],['','']];const current=states.findIndex(([col,row])=>col===m[1]&&row===m[3]);const next=states[(current+1)%states.length];return value.replace(re,`${next[0]}${m[2]}${next[1]}${m[4]}`)};

function ModuleTwo({done,mark}){
 const hf=useRef(null);if(!hf.current)hf.current=mk(buildModule2());
 const H=hf.current,[,refresh]=useState(0),redraw=()=>refresh(x=>x+1);
 const [topicIndex,setTopicIndex]=useState(0),[stage,setStage]=useState('concept'),[exerciseIndex,setExerciseIndex]=useState(0);
 const [sheet,setSheet]=useState('Customer Master'),[sel,setSel]=useState({r:1,c:0}),[range,setRange]=useState(null),[formulaText,setFormulaText]=useState(null);
 const gridRef=useRef(null),clipboardRef=useRef(false),formulaRef=useRef(null);
 const [hint,setHint]=useState(false),[submitted,setSubmitted]=useState(false),[showSolution,setShowSolution]=useState(false),[feedback,setFeedback]=useState(null);
 const [demoBusy,setDemoBusy]=useState(false),[demoResult,setDemoResult]=useState(null),[highlight,setHighlight]=useState(null);
 const [sheetName,setSheetName]=useState('Practice'),[fillEnd,setFillEnd]=useState('13'),[fillRightEnd,setFillRightEnd]=useState('D');
 const topics=MODULE2_TOPICS,topic=topics[topicIndex],exercise=topic.exercises[exerciseIndex],sheetNames=H.getSheetNames();
 const activeId=H.getSheetId(sheet),dims=H.getSheetDimensions(activeId),rows=Math.max(20,dims.height),cols=Math.max(10,dims.width);
 const addr=(r,c,s=activeId)=>({sheet:s,row:r,col:c}),practiceStart=PRACTICE_START[sheet]??Infinity;
 const letter=c=>{let n=c+1,out='';while(n){let rem=(n-1)%26;out=String.fromCharCode(65+rem)+out;n=Math.floor((n-1)/26)}return out};
 const raw=unprep(H.getCellSerialized(addr(sel.r,sel.c))??'');
 const setCell=(sh,r,c,value)=>{const id=H.getSheetId(sh);if(id===undefined)throw new Error(`Worksheet ${sh} was not found.`);H.setCellContents(addr(r,c,id),typeof value==='string'?prep(value):value)};
 const commit=()=>{if(formulaText!==null){setCell(sheet,sel.r,sel.c,formulaText);setFormulaText(null);redraw()}};
 const goSheet=name=>{if(H.getSheetId(name)!==undefined){setSheet(name);setSel({r:0,c:0});setRange(null);setFormulaText(null);redraw()}};
 const safe=(fn)=>{try{fn();redraw()}catch(e){setFeedback({ok:false,msg:e.message||'That worksheet operation could not be completed.'})}};
 const createSheet=()=>safe(()=>{const n=sheetName.trim();if(!n)throw new Error('Enter a worksheet name first.');if(H.getSheetId(n)!==undefined)throw new Error('A worksheet with that name already exists.');const created=H.addSheet(n);if(created===undefined)throw new Error('Could not create the worksheet.');setSheet(n);setSel({r:0,c:0})});
 const renameSheet=()=>safe(()=>{if(['Customer Master','Meal Details','Menu','Nutrition','Summary'].includes(sheet))throw new Error('The five core meal-planning worksheets are protected. Rename a learner-created sheet instead.');const n=sheetName.trim();if(!n)throw new Error('Enter a new worksheet name.');if(H.getSheetId(n)!==undefined)throw new Error('That worksheet name is already in use.');H.renameSheet(activeId,n);setSheet(n)});
 const copySheet=()=>safe(()=>{const n=sheetName.trim();if(!n)throw new Error('Enter a name for the copied worksheet.');if(H.getSheetId(n)!==undefined)throw new Error('That worksheet name is already in use.');const values=H.getSheetSerialized(activeId);const created=H.addSheet(n);const newId=typeof created==='number'?created:H.getSheetId(n);H.setSheetContent(newId,values);setSheet(n);setSel({r:0,c:0})});
 const moveSheet=()=>safe(()=>{H.moveSheet(activeId,0)});
 const deleteSheet=()=>safe(()=>{if(['Customer Master','Meal Details','Menu','Nutrition','Summary'].includes(sheet))throw new Error('Core meal-planning worksheets cannot be deleted.');if(sheetNames.length<=1)throw new Error('A workbook must contain at least one worksheet.');H.removeSheet(activeId);const next=H.getSheetNames()[0];setSheet(next);setSel({r:0,c:0})});
 const fillDown=()=>safe(()=>{const end=Math.max(sel.r,Math.min(Number(fillEnd||101)-1,rows-1));if(end<=sel.r)throw new Error('Choose an ending row below the selected source cell.');H.copy({start:addr(sel.r,sel.c),end:addr(sel.r,sel.c)});for(let r=sel.r+1;r<=end;r++)H.paste(addr(r,sel.c))});
 const fillRight=()=>safe(()=>{let end=0;for(const ch of String(fillRightEnd||'D').toUpperCase())end=end*26+ch.charCodeAt(0)-64;end--;if(end<=sel.c)throw new Error('Choose a destination column to the right of the selected cell.');H.copy({start:addr(sel.r,sel.c),end:addr(sel.r,sel.c)});for(let c=sel.c+1;c<=end;c++)H.paste(addr(sel.r,c))});
 const normalize=s=>String(s??'').replace(/\s+/g,'').toUpperCase();
 const formulaAt=(sh,r,c)=>unprep(H.getCellSerialized(addr(r,c,H.getSheetId(sh)))??'');
 const isFormula=(v)=>typeof v==='string'&&v.trim().startsWith('=');
 const evalExercise=()=>{
  if(exercise.action){
   const names=H.getSheetNames();let ok=false,msg='Complete the worksheet operation described, then submit again.';
   if(exercise.action==='createRename'){ok=names.includes('Regional Practice');msg=ok?'Regional Practice worksheet exists.':'Create a worksheet and rename it Regional Practice.'}
   if(exercise.action==='copy'){ok=names.includes('Regional Practice')&&names.includes('Regional Practice Copy');msg=ok?'The practice worksheet was copied successfully.':'Copy Regional Practice and name the copy Regional Practice Copy.'}
   if(exercise.action==='moveDelete'){ok=!names.includes('Regional Practice Copy')&&names[0]==='Regional Practice';msg=ok?'Regional Practice is first and the copied worksheet has been deleted.':'Move Regional Practice to the first tab, then delete only Regional Practice Copy.'}
   return {ok,msg};
  }
  const [sh,r,c]=exercise.target,actual=formulaAt(sh,r,c),value=val(H.getCellValue(addr(r,c,H.getSheetId(sh))));
  if(!isFormula(actual))return {ok:false,msg:`Enter a formula in ${sh}!${letter(c)}${r+1}. A typed number or text is not accepted.`};
  if(normalize(actual)!==normalize(exercise.formula))return {ok:false,msg:`The formula in ${sh}!${letter(c)}${r+1} does not match the required reference structure. Check the sheet, range and cell references.`,fix:`Expected pattern: ${exercise.solution}`};
  if(typeof value==='string'&&value.startsWith('#'))return {ok:false,msg:`Your formula returned ${value}. Check the referenced sheet, range and function arguments.`};
  if(value===null||value===undefined||value==='')return {ok:false,msg:'The formula did not return a result. Check the referenced cells.'};
  if(exercise.fillTo){for(let rr=r+1;rr<=exercise.fillTo;rr++){const want=exercise.formula.replace(/\b([A-Z]{1,2})2\b/g,(m,col)=>`${col}${rr+1}`),got=formulaAt(sh,rr,c);if(normalize(got)!==normalize(want))return {ok:false,msg:`${sh}!${letter(c)}${r+1} is correct, but it was not filled down through row ${exercise.fillTo+1}. ${letter(c)}${rr+1} should contain ${want}.`,fix:`Select ${letter(c)}${r+1}:${letter(c)}${exercise.fillTo+1} and press Ctrl+D (or use Fill Down).`}}return {ok:true,msg:`Correct. The formula in ${letter(c)}${r+1} is filled down through row ${exercise.fillTo+1}.`}}
  return {ok:true,msg:`Correct. ${actual} calculates to ${typeof value==='number'?Math.round(value*100)/100:value}.`};
 };
 const submit=()=>{commit();const result=evalExercise();setFeedback(result);setSubmitted(true);if(result.ok)mark(exercise.id);redraw()};
 const retry=()=>{setFeedback(null);setHint(false);setSubmitted(false);setShowSolution(false)};
 const replay=async()=>{if(demoBusy)return;setDemoBusy(true);setDemoResult(null);const d=topic.demo;if(d.action==='sheetManagement'){let base='Demo Worksheet',suffix=1;while(H.getSheetId(base)!==undefined){suffix++;base=`Demo Worksheet ${suffix}`}const created=H.addSheet(base),id=typeof created==='number'?created:H.getSheetId(base),renamed=`${base} Renamed`,copied=`${base} Copy`;H.renameSheet(id,renamed);const contents=H.getSheetSerialized(id);const copyName=H.addSheet(copied),copyId=typeof copyName==='number'?copyName:H.getSheetId(copied);H.setSheetContent(copyId,contents);H.moveSheet(id,0);H.removeSheet(copyId);H.removeSheet(id);setSheet('Summary');setSel({r:0,c:0});setDemoResult('Created, renamed, copied, moved and deleted temporary worksheets. The core meal-planning worksheets remain intact.');setDemoBusy(false);redraw();return;}let c=0;for(const ch of d.cell.match(/[A-Z]+/)[0])c=c*26+ch.charCodeAt(0)-64;c--;const r=Number(d.cell.match(/\d+/)[0])-1;goSheet(d.sheet);setSel({r,c});setHighlight({sheet:d.sheet,cell:d.cell});for(let i=0;i<d.formula.length;i++){setFormulaText(d.formula.slice(0,i+1));await new Promise(resolve=>setTimeout(resolve,16))}setCell(d.sheet,r,c,d.formula);if(d.action==='fillDownDemo'){const sid=H.getSheetId(d.sheet);H.copy({start:addr(r,c,sid),end:addr(r,c,sid)});for(let row=r+1;row<d.endRow;row++)H.paste(addr(row,c,sid))}setFormulaText(null);setDemoResult(d.action==='fillDownDemo'?`Formula filled from ${d.cell} through ${d.cell.match(/[A-Z]+/)[0]}${d.endRow}`:val(H.getCellValue(addr(r,c,H.getSheetId(d.sheet)))));setDemoBusy(false);redraw()};
 const focusTarget=t=>{if(!t)return;const [s,r,c]=t;if(H.getSheetId(s)!==undefined){setSheet(s);setSel({r,c});setRange(null);setFormulaText(null)}};
 const changeTopic=i=>{setTopicIndex(i);setStage('concept');setExerciseIndex(0);retry();setDemoResult(null)};
 const changeExercise=i=>{setExerciseIndex(i);retry();focusTarget(topic.exercises[i].target)};
 const goPractice=()=>{setStage('practice');focusTarget(exercise.target)};
 useEffect(()=>scrollCellIntoBox(gridRef.current,'td.selected-cell'),[sheet,sel.r,sel.c]);
 const bounds=()=>range?{start:{r:Math.min(range.start.r,range.end.r),c:Math.min(range.start.c,range.end.c)},end:{r:Math.max(range.start.r,range.end.r),c:Math.max(range.start.c,range.end.c)}}:{start:sel,end:sel};
 const moveGrid=(dr,dc,extend=false)=>{const next={r:Math.max(0,Math.min(rows-1,sel.r+dr)),c:Math.max(0,Math.min(cols-1,sel.c+dc))};if(extend)setRange(r=>({start:r?.start??sel,end:next}));else setRange(null);setSel(next);setFormulaText(null)};
 const edgeCell=dir=>{const data=H.getSheetValues(activeId)||[],dr=dir==='down'?1:dir==='up'?-1:0,dc=dir==='right'?1:dir==='left'?-1:0;let r=sel.r,c=sel.c;const limit=dr?rows:cols,step=dr||dc,pos=dr?r:c;const value=(rr,cc)=>data[rr]?.[cc];if(value(r,c)!==null&&value(r,c)!==undefined&&value(r,c)!==''){while((dr?r+step:c+step)>=0&&(dr?r+step:c+step)<limit&&value(r+dr,c+dc)!==null&&value(r+dr,c+dc)!==undefined&&value(r+dr,c+dc)!==''){r+=dr;c+=dc}}else{while((dr?r+step:c+step)>=0&&(dr?r+step:c+step)<limit){r+=dr;c+=dc;if(value(r,c)!==null&&value(r,c)!==undefined&&value(r,c)!=='')break}}return {r,c}};
 const selectGridRow=()=>setRange({start:{r:sel.r,c:0},end:{r:sel.r,c:cols-1}});
 const selectGridColumn=()=>setRange({start:{r:0,c:sel.c},end:{r:rows-1,c:sel.c}});
 const selectGridEdge=dir=>setRange(r=>({start:r?.start??sel,end:edgeCell(dir)}));
 const copyGrid=()=>{const b=bounds();H.copy({start:addr(b.start.r,b.start.c),end:addr(b.end.r,b.end.c)});clipboardRef.current=true};
 const clearGrid=()=>{const b=bounds();for(let r=b.start.r;r<=b.end.r;r++)for(let c=b.start.c;c<=b.end.c;c++)H.setCellContents(addr(r,c),null);redraw()};
 const cutGrid=()=>{copyGrid();clearGrid()};
 const pasteGrid=()=>{if(!clipboardRef.current)return;H.paste(addr(sel.r,sel.c));redraw()};
 const undoGrid=()=>{if(typeof H.undo==='function'){H.undo();redraw()}};
 const redoGrid=()=>{if(typeof H.redo==='function'){H.redo();redraw()}};
 const insertGridRow=()=>safe(()=>{H.addRows(activeId,[sel.r,1]);redraw()});
 const deleteGridRow=()=>safe(()=>{if(rows<=1)throw new Error('A worksheet must keep at least one row.');H.removeRows(activeId,[sel.r,1]);setSel(s=>({...s,r:Math.max(0,s.r-1)}));redraw()});
 const insertGridColumn=()=>safe(()=>{H.addColumns(activeId,[sel.c,1]);redraw()});
 const deleteGridColumn=()=>safe(()=>{if(cols<=1)throw new Error('A worksheet must keep at least one column.');H.removeColumns(activeId,[sel.c,1]);setSel(s=>({...s,c:Math.max(0,s.c-1)}));redraw()});
 const insertGrid=()=>{const b=bounds(),column=range&&b.start.r===0&&b.end.r===rows-1; if(column)insertGridColumn();else insertGridRow()};
 const deleteGrid=()=>{const b=bounds(),column=range&&b.start.r===0&&b.end.r===rows-1; if(column)deleteGridColumn();else deleteGridRow()};
 const fillSelectedDown=()=>{const b=bounds();if(b.end.r<=b.start.r)return;safe(()=>{for(let c=b.start.c;c<=b.end.c;c++){H.copy({start:addr(b.start.r,c),end:addr(b.start.r,c)});for(let r=b.start.r+1;r<=b.end.r;r++)H.paste(addr(r,c))}})};
 const fillSelectedRight=()=>{const b=bounds();if(b.end.c<=b.start.c)return;safe(()=>{for(let r=b.start.r;r<=b.end.r;r++){H.copy({start:addr(r,b.start.c),end:addr(r,b.start.c)});for(let c=b.start.c+1;c<=b.end.c;c++)H.paste(addr(r,c))}})};
 const putDate=()=>safe(()=>setCell(sheet,sel.r,sel.c,localDate()));
 const putTime=()=>safe(()=>setCell(sheet,sel.r,sel.c,new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false})));
 const keyboardActions={move:moveGrid,moveToEdge:dir=>{const next=edgeCell(dir);setSel(next);setRange(null);setFormulaText(null)},selectRow:selectGridRow,selectColumn:selectGridColumn,selectAll:()=>setRange({start:{r:0,c:0},end:{r:rows-1,c:cols-1}}),selectEdge:selectGridEdge,goFirst:()=>{setSel({r:0,c:0});setRange(null)},goLast:()=>{const d=H.getSheetDimensions(activeId);setSel({r:Math.max(0,d.height-1),c:Math.max(0,d.width-1)});setRange(null)},rowStart:()=>{setSel(s=>({...s,c:0}));setRange(null)},rowEnd:()=>{setSel(s=>({...s,c:Math.max(0,cols-1)}));setRange(null)},pageMove:delta=>moveGrid(delta*10,0,false),switchSheet:delta=>{const names=H.getSheetNames(),i=names.indexOf(sheet);goSheet(names[Math.max(0,Math.min(names.length-1,i+delta))])},copy:copyGrid,cut:cutGrid,paste:pasteGrid,clear:clearGrid,undo:undoGrid,redo:redoGrid,insert:insertGrid,delete:deleteGrid,fillDown:fillSelectedDown,fillRight:fillSelectedRight,insertDate:putDate,insertTime:putTime,insertRow:insertGridRow,deleteRow:deleteGridRow,toggleReference:()=>setFormulaText(v=>cycleReference(v??raw)),edit:()=>{setFormulaText(raw);formulaRef.current?.focus()},startTyping:ch=>{setFormulaText(ch);formulaRef.current?.focus()},cancel:()=>{setFormulaText(null);setRange(null)}};
 const levelTopics=[1,2,3].map(level=>topics.map((t,i)=>({...t,index:i})).filter(t=>t.level===level));
 const completed=MODULE2_EXERCISES.filter(e=>done[e.id]).length,topicDone=t=>t.exercises.every(e=>done[e.id]);
 return <div className="m2-layout">
  <aside className="m2-sidebar card">
   <h3>Customer Meal Workbook & Multi-Sheet Operations</h3>
   <div className="m2-progress"><b>{completed}/36 exercises</b><span>{Math.round(completed/36*100)}% complete</span></div><div className="bar"><i style={{width:`${completed/36*100}%`}}/></div>
   {levelTopics.map((group,gi)=>{const levelDone=group.reduce((sum,t)=>sum+t.exercises.filter(e=>done[e.id]).length,0);return <section key={gi} className="m2-level"><h4>Level {gi+1} · {['Workbook basics','Cell references','Multi-sheet operations'][gi]} ({levelDone}/9)</h4>{group.map(t=><button key={t.id} className={`m2-topic ${topic.id===t.id?'selected':''}`} onClick={()=>changeTopic(t.index)}><span>{topicDone(t)?'✓':String(t.index+1).padStart(2,'0')}</span><span>{t.title}</span></button>)}</section>})}
  </aside>
  <main className="m2-main">
   <section className="card m2-learning">
    <div className="m2-breadcrumb">MODULE 2 / LEVEL {topic.level} / TOPIC {topicIndex+1} OF 12</div>
    <h2>{topic.title}</h2>
    <div className="m2-stage-tabs"><button className={stage==='concept'?'':'alt'} onClick={()=>setStage('concept')}>1. Concept</button><button className={stage==='demo'?'':'alt'} onClick={()=>setStage('demo')}>2. Demonstration</button><button className={stage==='practice'?'':'alt'} onClick={goPractice}>3. Practical exercises</button></div>
    {stage==='concept'&&<div className="m2-concept"><h3>Understand the concept</h3><p>{topic.concept}</p><h4>Why it matters</h4><p>{topic.purpose}</p><h4>How it works in Excel</h4><p>{topic.how}</p><div className="m2-example"><b>Syntax and examples</b><code>{topic.syntax}</code><p>{topic.example}</p></div><h4>Common mistakes</h4><p>{topic.mistakes}</p><h4>Workplace application</h4><p>{topic.work}</p><button onClick={()=>setStage('demo')}>Continue to demonstration →</button></div>}
    {stage==='demo'&&<div className="m2-concept"><h3>Interactive demonstration</h3><p>{topic.demo.explain}</p><p><b>Worksheet:</b> {topic.demo.sheet} · <b>Cell:</b> {topic.demo.cell}</p>{topic.demo.action?<p><b>Demonstration:</b> {topic.demo.action==='sheetManagement'?'Worksheet create, rename, copy, move and delete':`Fill formula from ${topic.demo.cell} through ${topic.demo.cell.match(/[A-Z]+/)[0]}${topic.demo.endRow}`}</p>:<p><b>Formula:</b> <code>{topic.demo.formula}</code></p>}<button disabled={demoBusy} onClick={replay}>▶ {demoResult===null?'Play demonstration':'Replay demonstration'}</button>{topic.demo.action==='sheetManagement'?<ol><li>Create a temporary worksheet.</li><li>Rename it and make a copy.</li><li>Move the renamed worksheet to the first position.</li><li>Delete both temporary worksheets; the core meal-planning sheets remain intact.</li></ol>:topic.demo.action==='fillDownDemo'?<ol><li>Open the relevant meal-planning worksheet.</li><li>Enter a formula in the first data row.</li><li>Select the destination range and use Fill Down.</li></ol>:<ol><li>Open the {topic.demo.sheet} worksheet.</li><li>Select cell {topic.demo.cell}.</li><li>Enter the formula and press Enter.</li><li>Read the calculated result in the selected cell.</li></ol>}{demoResult!==null&&<div className="fb ok"><b>Calculated result:</b> {String(demoResult)}<p>The demonstration entered the formula into the actual workbook and calculated it using HyperFormula.</p></div>}<p><button className="alt" onClick={()=>setStage('concept')}>← Concept</button> <button onClick={goPractice}>Start practical exercises →</button></p></div>}
    {stage==='practice'&&<div className="m2-practice"><div className="m2-exercise-nav">{topic.exercises.map((e,i)=><button key={e.kind} className={exerciseIndex===i?'':'alt'} onClick={()=>changeExercise(i)}>{['Guided Practice','Independent Practice','Workplace Challenge'][i]} {done[e.id]?'✓':''}</button>)}</div><div className="m2-task-head"><span>{['GUIDED PRACTICE','INDEPENDENT PRACTICE','WORKPLACE CHALLENGE'][exerciseIndex]}</span><span>{done[exercise.id]?'Completed':'Not completed'}</span></div><h3>{exercise.title}</h3><p>{exercise.task}</p>{exercise.target&&<p className="m2-note"><b>Answer cell:</b> {exercise.target[0]}!{exercise.cell} — in the highlighted PRACTICE AREA of the {exercise.target[0]} sheet. <button className="alt" onClick={()=>focusTarget(exercise.target)}>Go to answer cell</button></p>}{exercise.action&&<p className="m2-note">Use the worksheet tools below the spreadsheet. Select the correct worksheet tab before using a worksheet operation.</p>}
     <div className="m2-actions"><button className="alt" onClick={()=>setHint(!hint)}>💡 Hint</button><button onClick={submit}>Submit answer</button>{submitted&&<button className="alt" onClick={retry}>Try again</button>}{submitted&&<button className="alt" onClick={()=>setShowSolution(!showSolution)}>{showSolution?'Hide':'Show'} solution</button>}</div>
     {hint&&<div className="m2-note">Hint: {exercise.hint}</div>}{feedback&&<div className={`fb ${feedback.ok?'ok':'bad'}`}>{feedback.ok?'✓ ':'✕ '}{feedback.msg}{feedback.fix&&<p><b>Correction:</b> {feedback.fix}</p>}</div>}{showSolution&&<div className="m2-note"><b>Solution:</b> {exercise.solution}<p>{exercise.why}</p></div>}
     <div className="m2-exercise-footer"><button className="alt" disabled={exerciseIndex===0} onClick={()=>changeExercise(exerciseIndex-1)}>← Previous exercise</button><button onClick={()=>exerciseIndex===2?(topicIndex<11?changeTopic(topicIndex+1):setStage('concept')):changeExercise(exerciseIndex+1)}> {exerciseIndex===2?'Next topic':'Next exercise'} →</button></div>
    </div>}
   </section>
   <section className="card m2-workspace">
    <div className="m2-workbook-head"><div><b>Customer Meal-Planning Workbook</b><small>Five connected meal-planning worksheets · each has its own practice area to the right of the data</small></div><button className="alt" onClick={()=>{hf.current=mk(buildModule2());setSheet('Customer Master');setSel({r:1,c:0});setRange(null);setFormulaText(null);setHighlight(null);retry();setDemoResult(null);redraw()}}>Reset Module 2 workbook</button></div>
    <div className="m2-sheet-tabs">{H.getSheetNames().map(n=><button key={n} className={sheet===n?'active':''} onClick={()=>goSheet(n)}>{n}</button>)}</div>
    <div className="m2-formula-row"><b>{range?`${letter(range.start.c)}${range.start.r+1}:${letter(range.end.c)}${range.end.r+1}`:`${letter(sel.c)}${sel.r+1}`}</b><input ref={formulaRef} aria-label="Module 2 formula bar" value={formulaText??raw} onChange={e=>setFormulaText(e.target.value)} onKeyDown={e=>{if(e.key==='F4'){e.preventDefault();setFormulaText(v=>cycleReference(v??raw))}if(e.key==='Enter')commit()}} placeholder="Type a value or formula, then press Enter"/><button onClick={commit}>Enter</button></div>
    <div className="m2-grid-wrap" ref={gridRef} tabIndex={0} onKeyDown={e=>handleSpreadsheetKeyDown(e,keyboardActions)} aria-label="Module 2 spreadsheet. Click a cell, then use arrow keys, Ctrl+C, Ctrl+V, Delete, Ctrl+Space or Shift+Space."><table className="m2-grid"><thead><tr><th className="m2-rowhead"></th>{Array.from({length:cols},(_,c)=><th key={c}>{letter(c)}</th>)}</tr></thead><tbody>{Array.from({length:rows},(_,r)=><tr key={r}><th className="m2-rowhead">{r+1}</th>{Array.from({length:cols},(_,c)=>{const value=val(H.getCellValue(addr(r,c))),selected=sel.r===r&&sel.c===c;return <td key={c} className={`${selected?'selected-cell':''}${c>=practiceStart?' practice':''}${c>=practiceStart&&r===0?' practice-head':''}${range&&r>=Math.min(range.start.r,range.end.r)&&r<=Math.max(range.start.r,range.end.r)&&c>=Math.min(range.start.c,range.end.c)&&c<=Math.max(range.start.c,range.end.c)?' range-selected':''}`} onClick={event=>{if(event.shiftKey){setRange({start:range?.start??sel,end:{r,c}})}else{setSel({r,c});setRange(null)}setFormulaText(null);gridRef.current?.focus()}}>{value===null||value===undefined?'':typeof value==='number'?Math.round(value*100)/100:String(value)}</td>})}</tr>)}</tbody></table></div>
    <div className="keyboard-help"><b>Keyboard control:</b> Click a cell, then use Arrow keys · Ctrl+D / Ctrl+R (fill selected range) · Home / End · Page Up / Down · Ctrl+; (date) · Ctrl+Shift+; (time) · F2 (edit) · F4 (reference toggle while editing a formula) · Ctrl+Z / Y · Ctrl++ / Ctrl+- (insert / delete).</div>
    <div className="m2-tools"><div className="m2-tool-row"><b>Formula tools</b><label>Fill down through row <input type="number" min="2" max={rows} value={fillEnd} onChange={e=>setFillEnd(e.target.value)}/></label><button className="alt" onClick={fillDown}>Fill Down</button><label>Fill right through column <input value={fillRightEnd} onChange={e=>setFillRightEnd(e.target.value.toUpperCase())}/></label><button className="alt" onClick={fillRight}>Fill Right</button><span className="m2-tool-help">Select a formula cell first.</span></div>
     <div className="m2-tool-row"><b>Worksheet management</b><input value={sheetName} onChange={e=>setSheetName(e.target.value)} aria-label="Worksheet name"/><button className="alt" onClick={createSheet}>Add sheet</button><button className="alt" onClick={renameSheet}>Rename active</button><button className="alt" onClick={copySheet}>Copy active</button><button className="alt" onClick={moveSheet}>Move to first</button><button className="alt" onClick={deleteSheet}>Delete active</button></div>
     <small>Core meal-planning sheets are protected from rename and delete. Any worksheet can be moved; learner-created sheets can also be renamed, copied and deleted.</small>
    </div>
   </section>
   <div className="m2-bottom-nav"><button className="alt" disabled={topicIndex===0} onClick={()=>changeTopic(topicIndex-1)}>← Previous topic</button><span>Topic {topicIndex+1} / 12 · {MODULE2_EXERCISES.filter(e=>done[e.id]).length} / 36 exercises complete</span><button onClick={()=>topicIndex<11?changeTopic(topicIndex+1):setStage('concept')} disabled={topicIndex===11}>Next topic →</button></div>
  </main>
 </div>
}

function LegacyModule({m,done,mark}){
 const hf=useRef(null);if(!hf.current)hf.current=mk(build());
 const H=hf.current,[,t]=useState(0),re=()=>t(x=>x+1),M1=m.n===1;
 const all=EX.filter(e=>e.mod===m.n),[cur,setCur]=useState(all[0].id),ex=all.find(e=>e.id===cur),ix=all.indexOf(ex);
 const [sheet,setSheet]=useState(ex.sheet),[sel,setSel]=useState(M1?parseCell(ex.cell):{r:0,c:0}),[txt,setTxt]=useState(null);
 const gridRef=useRef(null),formulaRef=useRef(null),clipboardRef=useRef(false),[gridRange,setGridRange]=useState(null);
 const [fb,setFb]=useState(null),[hint,setHint]=useState(false),[tried,setTried]=useState(false),[show,setShow]=useState(false),[hl,setHl]=useState(null),[out,setOut]=useState(null),[busy,setBusy]=useState(false);
 const id=H.getSheetId(sheet),dim=H.getSheetDimensions(id),rows=Math.max(dim.height,20),cols=Math.max(dim.width,8),A=(r,c,s=id)=>({sheet:s,row:r,col:c});
 const raw=unprep(H.getCellSerialized(A(sel.r,sel.c))??'');
 const cellPos=cell=>{const m=String(cell||'B2').match(/^([A-Z]+)(\d+)$/);let c=0;for(const ch of m[1])c=c*26+ch.charCodeAt(0)-64;return {r:Number(m[2])-1,c:c-1}};
 const clearAns=(s,cell)=>{if(M1){const p=cellPos(cell);H.setCellContents(A(p.r,p.c,H.getSheetId(s)),null)}};
 const go=e=>{if(busy)return;setCur(e.id);setSheet(e.sheet);setSel(M1?cellPos(e.cell):{r:0,c:0});setTxt(null);setFb(null);setHint(false);setTried(false);setShow(false);setHl(null);setOut(null);clearAns(e.sheet,e.cell);re()};
 const commit=()=>{if(txt!==null){H.setCellContents(A(sel.r,sel.c),prep(txt));setTxt(null);re()}setSel(s=>({...s,r:s.r+1}))};
 const fill=()=>{const last=H.getSheetDimensions(id).height-1;H.copy({start:A(sel.r,sel.c),end:A(sel.r,sel.c)});for(let r=sel.r+1;r<=last;r++)H.paste(A(r,sel.c));re()};
 const sort=dir=>{const dw=DATA_COLS[sheet],dr=DATA_ROWS[sheet];if(!dw||sel.c>=dw)return;const S=H.getSheetSerialized(id),V=H.getSheetValues(id),take=row=>Array.from({length:dw},(_,i)=>row?.[i]??null);const ix2=Array.from({length:dr-1},(_,k)=>k+1).sort((a,b)=>{const x=V[a][sel.c],y=V[b][sel.c];return dir*(typeof x==='number'&&typeof y==='number'?x-y:String(x??'').localeCompare(String(y??'')))});H.setSheetContent(id,S.map((row,r)=>r===0||r>=dr?row:[...take(S[ix2[r-1]]),...(row||[]).slice(dw)]));re()};
 const submit=()=>{const x=ex.chk(H);setFb(x);setTried(true);if(x.ok)mark(ex.id);re()};
 const retry=()=>{clearAns(sheet,ex.cell);setFb(null);setTxt(null);setSel(M1?cellPos(ex.cell):sel);re()};
 const reset=()=>{hf.current=mk(build());setFb(null);setTxt(null);setOut(null);setHl(null);re()};
 const play=async()=>{if(busy)return;setBusy(true);const[s,f]=ex.demo,sid=H.getSheetId(s),p=cellPos(ex.cell);setSheet(s);setSel(p);H.setCellContents(A(p.r,p.c,sid),null);setOut(null);
  const q=f.match(/(?:'([^']+)'|\b([A-Za-z]+))!([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?/),colIx=x=>[...x].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1,src=q?(q[1]||q[2]):s;setHl(q?{s:src,c1:colIx(q[3]),r1:+q[4]-1,c2:colIx(q[5]||q[3]),r2:+(q[6]||q[4])-1}:null);
  if(src!==s&&H.getSheetId(src)!==undefined){setSheet(src);setSel({r:0,c:0});await sleep(1300);setSheet(s);setSel(p)}
  for(let k=1;k<=f.length;k++){setTxt(f.slice(0,k));await sleep(35)}
  H.setCellContents(A(p.r,p.c,sid),prep(f));setTxt(null);setOut(num(val(H.getCellValue(A(p.r,p.c,sid)))));mark(ex.id);setBusy(false);re()};
 const gridBounds=()=>gridRange?{start:{r:Math.min(gridRange.start.r,gridRange.end.r),c:Math.min(gridRange.start.c,gridRange.end.c)},end:{r:Math.max(gridRange.start.r,gridRange.end.r),c:Math.max(gridRange.start.c,gridRange.end.c)}}:{start:sel,end:sel};
 const moveLegacy=(dr,dc,extend=false)=>{const next={r:Math.max(0,Math.min(rows-1,sel.r+dr)),c:Math.max(0,Math.min(cols-1,sel.c+dc))};if(extend)setGridRange(r=>({start:r?.start??sel,end:next}));else setGridRange(null);setSel(next);setTxt(null)};
 const legacyEdge=dir=>{const vals=H.getSheetValues(id)||[],dr=dir==='down'?1:dir==='up'?-1:0,dc=dir==='right'?1:dir==='left'?-1:0,lim=dr?rows:cols;let r=sel.r,c=sel.c;const v=(rr,cc)=>vals[rr]?.[cc];if(v(r,c)!==null&&v(r,c)!==undefined&&v(r,c)!==''){while((dr?r+dr:c+dc)>=0&&(dr?r+dr:c+dc)<lim&&v(r+dr,c+dc)!==null&&v(r+dr,c+dc)!==undefined&&v(r+dr,c+dc)!==''){r+=dr;c+=dc}}else{while((dr?r+dr:c+dc)>=0&&(dr?r+dr:c+dc)<lim){r+=dr;c+=dc;if(v(r,c)!==null&&v(r,c)!==undefined&&v(r,c)!=='')break}}return {r,c}};
 const selectLegacyRow=()=>setGridRange({start:{r:sel.r,c:0},end:{r:sel.r,c:cols-1}});
 const selectLegacyColumn=()=>setGridRange({start:{r:0,c:sel.c},end:{r:rows-1,c:sel.c}});
 const selectLegacyEdge=dir=>setGridRange(r=>({start:r?.start??sel,end:legacyEdge(dir)}));
 const copyLegacy=()=>{const b=gridBounds();H.copy({start:A(b.start.r,b.start.c),end:A(b.end.r,b.end.c)});clipboardRef.current=true};
 const clearLegacy=()=>{const b=gridBounds();for(let r=b.start.r;r<=b.end.r;r++)for(let c=b.start.c;c<=b.end.c;c++)H.setCellContents(A(r,c),null);re()};
 const cutLegacy=()=>{copyLegacy();clearLegacy()};
 const pasteLegacy=()=>{if(clipboardRef.current){H.paste(A(sel.r,sel.c));re()}};
 const undoLegacy=()=>{if(typeof H.undo==='function') {H.undo();re()}};
 const redoLegacy=()=>{if(typeof H.redo==='function') {H.redo();re()}};
 const insertLegacyRow=()=>{try{H.addRows(id,[sel.r,1]);re()}catch(e){setFb({ok:false,msg:e.message})}};
 const deleteLegacyRow=()=>{try{if(rows<=1)throw new Error('A worksheet must keep at least one row.');H.removeRows(id,[sel.r,1]);setSel(s=>({...s,r:Math.max(0,s.r-1)}));re()}catch(e){setFb({ok:false,msg:e.message})}};
 const insertLegacyColumn=()=>{try{H.addColumns(id,[sel.c,1]);re()}catch(e){setFb({ok:false,msg:e.message})}};
 const deleteLegacyColumn=()=>{try{if(cols<=1)throw new Error('A worksheet must keep at least one column.');H.removeColumns(id,[sel.c,1]);setSel(s=>({...s,c:Math.max(0,s.c-1)}));re()}catch(e){setFb({ok:false,msg:e.message})}};
 const insertLegacy=()=>{const b=gridBounds(),column=gridRange&&b.start.r===0&&b.end.r===rows-1;if(column)insertLegacyColumn();else insertLegacyRow()};
 const deleteLegacy=()=>{const b=gridBounds(),column=gridRange&&b.start.r===0&&b.end.r===rows-1;if(column)deleteLegacyColumn();else deleteLegacyRow()};
 const fillLegacyDown=()=>{const b=gridBounds();if(b.end.r<=b.start.r)return;try{for(let c=b.start.c;c<=b.end.c;c++){H.copy({start:A(b.start.r,c),end:A(b.start.r,c)});for(let r=b.start.r+1;r<=b.end.r;r++)H.paste(A(r,c))}re()}catch(e){setFb({ok:false,msg:e.message})}};
 const fillLegacyRight=()=>{const b=gridBounds();if(b.end.c<=b.start.c)return;try{for(let r=b.start.r;r<=b.end.r;r++){H.copy({start:A(r,b.start.c),end:A(r,b.start.c)});for(let c=b.start.c+1;c<=b.end.c;c++)H.paste(A(r,c))}re()}catch(e){setFb({ok:false,msg:e.message})}};
 const legacyDate=()=>{H.setCellContents(A(sel.r,sel.c),localDate());re()};
 const legacyTime=()=>{H.setCellContents(A(sel.r,sel.c),new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false}));re()};
 const legacyKeys={move:moveLegacy,moveToEdge:dir=>{setSel(legacyEdge(dir));setGridRange(null);setTxt(null)},selectRow:selectLegacyRow,selectColumn:selectLegacyColumn,selectAll:()=>setGridRange({start:{r:0,c:0},end:{r:rows-1,c:cols-1}}),selectEdge:selectLegacyEdge,goFirst:()=>{setSel({r:0,c:0});setGridRange(null)},goLast:()=>{const d=H.getSheetDimensions(id);setSel({r:Math.max(0,d.height-1),c:Math.max(0,d.width-1)});setGridRange(null)},rowStart:()=>{setSel(s=>({...s,c:0}));setGridRange(null)},rowEnd:()=>{setSel(s=>({...s,c:Math.max(0,cols-1)}));setGridRange(null)},pageMove:delta=>moveLegacy(delta*10,0,false),switchSheet:delta=>{const names=H.getSheetNames(),i=names.indexOf(sheet),next=names[Math.max(0,Math.min(names.length-1,i+delta))];setSheet(next);setSel({r:0,c:0});setGridRange(null);setTxt(null)},copy:copyLegacy,cut:cutLegacy,paste:pasteLegacy,clear:clearLegacy,undo:undoLegacy,redo:redoLegacy,insert:insertLegacy,delete:deleteLegacy,fillDown:fillLegacyDown,fillRight:fillLegacyRight,insertDate:legacyDate,insertTime:legacyTime,insertRow:insertLegacyRow,deleteRow:deleteLegacyRow,toggleReference:()=>setTxt(v=>cycleReference(v??raw)),edit:()=>{setTxt(raw);formulaRef.current?.focus()},startTyping:ch=>{setTxt(ch);formulaRef.current?.focus()},cancel:()=>{setTxt(null);setGridRange(null)}};
 useEffect(()=>scrollCellIntoBox(gridRef.current,'td.s'),[sheet,sel.r,sel.c]);
 const sh=ex.fn&&LN[ex.fn],grp=M1?all.filter(e=>e.fn===ex.fn):all;
 return <div className="lay">
  <div className="card" style={{maxHeight:'82vh',overflow:'auto'}}><h3>{m.title}</h3>
   {M1&&[1,2,3].map(l=><div key={l}><small><b>{LVL[l]}</b></small><div>{FN.filter(f=>LN[f].lvl===l).map(f=>{const g=all.filter(e=>e.fn===f);return <button key={f} className={f===ex.fn?'':'alt'} style={{margin:2,padding:'4px 8px',fontSize:12}} onClick={()=>go(g[0])}>{f} {g.filter(e=>done[e.id]).length}/{g.length}</button>})}</div></div>)}
   <div style={{margin:'8px 0'}}>{grp.map(e=><button key={e.id} className={e.id===cur?'':'alt'} style={{margin:2,padding:'4px 8px',fontSize:12}} onClick={()=>go(e)}>{done[e.id]?'✓ ':''}{M1?e.label:all.indexOf(e)+1}</button>)}</div>
   <h4>{ex.title} <small>({ex.lvl}{ex.kind&&ex.kind!=='demo'?`, ${{guided:'guided practice',indep:'independent practice',adv:'workplace task'}[ex.kind]}`:''})</small></h4>
   {ex.kind==='demo'?<div>
    <p><b>What it does.</b> {sh.c}</p><p><b>Where it is used.</b> {sh.w}</p><p><b>Syntax:</b> <code>{sh.s}</code></p>
    <ul>{sh.a.map(([n,d])=><li key={n}><code>{n}</code>: {d}</li>)}</ul>
    <p><b>Demonstration:</b> <code>{ex.demo[1]}</code> in {ex.sheet}!{ex.cell} (the practice area of the {ex.sheet} sheet).</p>
    <button disabled={busy} onClick={play}>▶ {out===null?'Play demo':'Replay demo'}</button>
    {out!==null&&<div className="fb ok"><b>Result in {ex.cell}: {out}</b><ol><li>Select {ex.cell} in the {ex.sheet} worksheet.</li><li>Type <code>{sh.d[1]}</code> and press Enter. The highlighted cells are the ones it reads.</li><li>{sh.h}</li></ol></div>}
   </div>:ex.task?<div>
    <p>{ex.task}</p>
    {ex.steps&&<ol>{ex.steps.map(s=><li key={s}>{s}</li>)}</ol>}
    {sh&&<details><summary>Syntax reminder</summary><code>{sh.s}</code></details>}
    <button className="alt" onClick={()=>setHint(!hint)}>Hint</button> <button onClick={submit}>Submit</button> {tried&&<button className="alt" onClick={retry}>Try again</button>} {tried&&<button className="alt" onClick={()=>setShow(!show)}>{show?'Hide':'Show'} solution</button>}
    {hint&&<p>💡 {ex.hint}</p>}
    {fb&&<div className={'fb '+(fb.ok?'ok':'bad')}>{fb.ok?'✅ ':'❌ '}{fb.msg}{fb.fix&&!fb.ok&&<div><b>Correction:</b> {fb.fix}</div>}</div>}
    {show&&<div className="fb"><b>Solution:</b> <code>{unprep(ex.sol)}</code><br/>{ex.why}</div>}
   </div>:null}
   <p><button className="alt" disabled={ix===0||busy} onClick={()=>go(all[ix-1])}>Back</button> <button className="alt" disabled={ix===all.length-1||busy} onClick={()=>go(all[ix+1])}>Next</button> <button className="alt" onClick={reset}>Reset dataset</button></p>
   <small>Tools: select a cell, then</small><br/><button className="alt" onClick={fill}>Fill Down</button> <button className="alt" onClick={()=>sort(1)}>Sort A→Z</button> <button className="alt" onClick={()=>sort(-1)}>Sort Z→A</button></div>
  <div><div>{H.getSheetNames().map(n=><span key={n} className={'tab '+(n===sheet?'on':'')} onClick={()=>{setSheet(n);setSel({r:0,c:0});setTxt(null)}} style={{cursor:'pointer'}}>{n}</span>)}</div>
   <div style={{display:'flex',gap:6,margin:'6px 0'}}><b style={{width:50}}>{L(sel.c)}{sel.r+1}</b><input ref={formulaRef} className="fx" aria-label="formula bar" value={txt??raw} onChange={e=>setTxt(e.target.value)} onKeyDown={e=>{if(e.key==='F4'){e.preventDefault();setTxt(v=>cycleReference(v??raw))}if(e.key==='Enter'&&!busy)commit()}} placeholder="Type a value or =formula, press Enter"/></div>
   <div className="grid" ref={gridRef} tabIndex={0} onKeyDown={e=>handleSpreadsheetKeyDown(e,legacyKeys)} aria-label="Spreadsheet grid. Click a cell, then use keyboard shortcuts."><table><thead><tr><th/>{Array.from({length:cols},(_,c)=><th key={c}>{L(c)}</th>)}</tr></thead><tbody>
    {Array.from({length:rows},(_,r)=><tr key={r}><td className="n">{r+1}</td>{Array.from({length:cols},(_,c)=>{const v=num(val(H.getCellValue(A(r,c)))),s=sel.r===r&&sel.c===c,h=hl&&hl.s===sheet&&r>=hl.r1&&r<=hl.r2&&c>=hl.c1&&c<=hl.c2;
     return <td key={c} className={(s?'s ':'')+(h?'hl ':'')+(c>=(PRACTICE_START[sheet]??Infinity)?'practice ':'')+(gridRange&&r>=Math.min(gridRange.start.r,gridRange.end.r)&&r<=Math.max(gridRange.start.r,gridRange.end.r)&&c>=Math.min(gridRange.start.c,gridRange.end.c)&&c<=Math.max(gridRange.start.c,gridRange.end.c)?'range-selected':'')} onClick={()=>{if(!busy){setSel({r,c});setGridRange(null);setTxt(null);gridRef.current?.focus()}}}>{v}</td>})}</tr>)}
   </tbody></table></div><small className="keyboard-help"><b>Keyboard control:</b> Click a cell, then use Arrow keys · Ctrl+D / Ctrl+R (fill selected range) · Home / End · Page Up / Down · Ctrl+; (date) · Ctrl+Shift+; (time) · F2 (edit) · F4 (reference toggle while editing a formula) · Ctrl+Z / Y · Ctrl++ / Ctrl+- (insert / delete).</small></div></div>};
function Module({m,done,mark}){return m.n===2?<ModuleTwo done={done} mark={mark}/>:m.n===3?<ModuleThree done={done} mark={mark}/>:<LegacyModule m={m} done={done} mark={mark}/>;}

export default function App(){
 const [v,setV]=useState(0),[done,setD]=useState(()=>{try{return JSON.parse(localStorage.getItem('done')||'{}')}catch{return{}}});
 const mark=k=>setD(d=>{const n={...d,[k]:1};try{localStorage.setItem('done',JSON.stringify(n))}catch{}return n});
 const pct=n=>{const l=n===2?MODULE2_EXERCISES:n===3?MODULE3_EXERCISES:EX.filter(e=>e.mod===n);return Math.round(100*l.filter(e=>done[e.id]).length/l.length)};
 return <><nav><b>Spreadsheet Proficiency Trainer</b><button className="alt" onClick={()=>setV(0)}>🏠 Home</button>
   {MODS.map(m=><button key={m.n} className={v===m.n?'':'alt'} onClick={()=>setV(m.n)}>Module {m.n}</button>)}</nav>
  {v===0?<div className="wrap"><h1>Master Excel Through Practical Learning.</h1>
   <p>Learn Excel from the basics to advanced workplace operations through practical demonstrations, realistic datasets and hands-on exercises.</p>
   <div className="cards">{MODS.map(m=><div className="card" key={m.n}><div style={{fontSize:30}}>{m.icon}</div><h3>{m.title}</h3><p>{m.desc}</p><small>{m.topics}</small>
    <div className="bar" style={{margin:'10px 0'}}><i style={{width:pct(m.n)+'%'}}/></div><small>{pct(m.n)}% complete</small><p><button onClick={()=>setV(m.n)}>Start Learning</button></p></div>)}</div>
   </div>
  :<Module key={v} m={MODS[v-1]} done={done} mark={mark}/>}</>}
