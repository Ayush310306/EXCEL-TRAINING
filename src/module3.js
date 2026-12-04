import React, {useEffect, useMemo, useRef, useState} from 'react';
import {buildModule2} from './data.js';

const LETTERS='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const TOPICS=[
 {level:'LEVEL 1 · DATA MANAGEMENT',title:'Sorting Data',concept:'Sorting rearranges complete records according to one or more columns. Always sort the entire table, not a single column, so each order stays connected to its customer, employee and product.',purpose:'Use sorting to rank sales, find the newest orders and organize names or categories.',syntax:'Data → Sort A to Z / Sort Z to A. For multi-level sorting, choose a primary column and then a secondary column.',example:'Sort Sales by Revenue from largest to smallest, then by OrderDate newest to oldest for ties.',mistakes:'Sorting only one column breaks record relationships. Including a header in the sort range can move the header into the data.',workplace:'A sales manager ranks high-value orders and reviews the largest transactions first.',demo:{action:'sortRevenue',sheet:'Sales',explain:'The Sales records are sorted by Revenue, largest to smallest. Each entire row moves together.'},exercises:[
  {id:'m3-sort-1',title:'Rank orders by revenue',task:'Sort the Sales worksheet by Revenue from largest to smallest.',hint:'Choose Revenue as the sort column and descending order.',solution:'Select Revenue, then Sort Z→A.',check:s=>s.sortKey==='Revenue'&&s.sortDir==='desc'},
  {id:'m3-sort-2',title:'Arrange employee names',task:'Open Employees and sort EmployeeName from A to Z.',hint:'Change to Employees, choose EmployeeName, then Sort A→Z.',solution:'Employees → EmployeeName → Sort A→Z.',check:s=>s.sheet==='Employees'&&s.sortKey==='EmployeeName'&&s.sortDir==='asc'},
  {id:'m3-sort-3',title:'Use a two-level sort',task:'Sort Sales by Region A→Z, then Revenue largest to smallest within each region.',hint:'Use the multi-level sort controls: Region ascending, Revenue descending.',solution:'Apply Region A→Z as primary and Revenue Z→A as secondary.',check:s=>s.sortKeys?.[0]?.key==='Region'&&s.sortKeys?.[1]?.key==='Revenue'}
 ]},
 {level:'LEVEL 1 · DATA MANAGEMENT',title:'Filtering Data',concept:'Filtering temporarily hides records that do not match selected criteria. The source records remain intact. You can filter by a value, search text, or combine conditions.',purpose:'Use filters to focus on a region, product, employee, date range or a subset of orders without deleting anything.',syntax:'Data → Filter. Choose a column dropdown and select the values or conditions to display.',example:'Show only North region sales with quantity greater than 3.',mistakes:'A filter hides rows; it does not delete them. Clear filters before assuming the visible rows are the complete dataset.',workplace:'A regional manager views only North region transactions before a review meeting.',demo:{action:'filterNorth',sheet:'Sales',explain:'The Region filter displays North orders only. The visible-record count updates.'},exercises:[
  {id:'m3-filter-1',title:'Show North region orders',task:'Filter Sales to show only North region records.',hint:'Use the Region filter and select North.',solution:'Set Region filter to North.',check:s=>s.filters.Region==='North'},
  {id:'m3-filter-2',title:'Find large orders',task:'Filter Sales to show orders where Qty is at least 5.',hint:'Use the Qty minimum filter and enter 5.',solution:'Set Qty minimum to 5.',check:s=>Number(s.filters.QtyMin)===5},
  {id:'m3-filter-3',title:'Search for a customer',task:'Use the search box to show orders for customer C001.',hint:'Search the Sales data for C001.',solution:'Enter C001 in the workbook search.',check:s=>s.search.trim().toUpperCase()==='C001'}
 ]},
 {level:'LEVEL 2 · TABLES & FORMATTING',title:'Excel Tables',concept:'An Excel Table is a structured, expandable data range with headers, filter controls and consistent formatting. New rows become part of the table and formulas can use structured references.',purpose:'Tables make datasets easier to manage as records grow and help keep formulas and formatting consistent.',syntax:'Select a cell in the data → Ctrl+T → confirm “My table has headers”. In Excel, structured references look like Table1[Revenue].',example:'Convert the Sales records into a table and turn on a Total Row for Revenue.',mistakes:'A table needs one unique header per column. Do not include blank header rows or unrelated notes in the table range.',workplace:'An operations team maintains a growing order register that expands as new transactions arrive.',demo:{action:'createTable',sheet:'Sales',explain:'The Sales range is converted into a table with filterable headers and a table style.'},exercises:[
  {id:'m3-table-1',title:'Convert Sales into a table',task:'Create an Excel-style table from the Sales dataset, including its header row.',hint:'Select any Sales cell and choose Format as Table / Ctrl+T.',solution:'Create a table from the full Sales data range.',check:s=>s.table===true},
  {id:'m3-table-2',title:'Add a total row',task:'Turn on the table Total Row and calculate total Revenue.',hint:'Enable Total Row; choose Sum for Revenue.',solution:'Enable Total Row and set Revenue aggregation to Sum.',check:s=>s.table&&s.totalRow===true},
  {id:'m3-table-3',title:'Append a new order',task:'Add a new valid order row to the bottom of the Sales table.',hint:'Use Add sample order while the table is active.',solution:'Add a new record to the table.',check:s=>s.table&&s.addedRows>=1}
 ]},
 {level:'LEVEL 2 · TABLES & FORMATTING',title:'Cell Formatting',concept:'Formatting changes how values look without changing the underlying value. Number formats can show currency, percentages, dates, decimals and thousands separators.',purpose:'Clear formatting makes reports readable and helps people interpret values correctly.',syntax:'Home → Number Format. Common formats: Currency, Percentage, Short Date, Number with separators.',example:'Format Sales Revenue as currency and OrderDate as a date.',mistakes:'Typing a currency symbol into a number turns it into text. A percentage format displays 0.18 as 18%; it does not change 0.18 into 18.',workplace:'A finance analyst formats revenue and tax rates consistently before sharing a report.',demo:{action:'formatCurrency',sheet:'Sales',explain:'Revenue is displayed as currency while its numeric values remain unchanged.'},exercises:[
  {id:'m3-format-1',title:'Format revenue as currency',task:'Apply currency formatting to the Sales Revenue column.',hint:'Select Revenue and choose Currency.',solution:'Select Revenue → Number Format → Currency.',check:s=>s.formats.Revenue==='currency'},
  {id:'m3-format-2',title:'Format order dates',task:'Display OrderDate values in a readable date format.',hint:'Select OrderDate and apply Short Date.',solution:'Select OrderDate → Short Date.',check:s=>s.formats.OrderDate==='date'},
  {id:'m3-format-3',title:'Emphasize report headers',task:'Apply a clear header style to the active worksheet.',hint:'Use the Header Style button.',solution:'Select the header row and apply Header Style.',check:s=>s.headerStyled===true}
 ]},
 {level:'LEVEL 2 · TABLES & FORMATTING',title:'Conditional Formatting',concept:'Conditional Formatting automatically changes cell appearance when values meet a rule. The formatting updates when the underlying values change.',purpose:'Use visual signals to identify high revenue, low stock, overdue items or exceptions that need attention.',syntax:'Home → Conditional Formatting → Highlight Cell Rules. Example: Cell Value greater than 50000.',example:'Highlight Sales Revenue greater than ₹50,000.',mistakes:'A rule should apply to the correct data range, not the header. Formatting highlights values; it does not filter or alter them.',workplace:'A sales lead scans a report to find high-value transactions that may need special handling.',demo:{action:'conditionalHigh',sheet:'Sales',explain:'Revenue values above ₹50,000 receive a visual highlight.'},exercises:[
  {id:'m3-cf-1',title:'Highlight high-value orders',task:'Highlight Sales Revenue greater than ₹50,000.',hint:'Choose Revenue and create a greater-than rule for 50000.',solution:'Conditional Formatting → Greater Than → 50000.',check:s=>s.conditional?.column==='Revenue'&&Number(s.conditional.threshold)===50000},
  {id:'m3-cf-2',title:'Flag small quantities',task:'Highlight Qty values less than 3.',hint:'Create a less-than rule on Qty with threshold 3.',solution:'Conditional Formatting → Qty → Less Than → 3.',check:s=>s.conditional?.column==='Qty'&&Number(s.conditional.threshold)===3},
  {id:'m3-cf-3',title:'Identify duplicate order IDs',task:'Apply a duplicate-value highlight rule to OrderID.',hint:'Choose OrderID and select Duplicate Values.',solution:'Conditional Formatting → Duplicate Values on OrderID.',check:s=>s.conditional?.column==='OrderID'&&s.conditional.mode==='duplicates'}
 ]},
 {level:'LEVEL 3 · NAVIGATION & PRODUCTIVITY',title:'Freeze Panes',concept:'Freeze Panes keeps selected rows or columns visible while you scroll through a large worksheet. Excel freezes rows above and columns to the left of the active cell.',purpose:'Keep column headings or identifying columns visible in long datasets.',syntax:'View → Freeze Panes. Select B2 to freeze the top row and first column; select A2 for top row only; select B1 for first column only.',example:'Freeze the header row and OrderID column in a long Sales register.',mistakes:'Freeze Panes depends on the active cell. Unfreeze before applying a different freeze configuration.',workplace:'A team reviews hundreds of orders while keeping headers and Order IDs visible.',demo:{action:'freezeBoth',sheet:'Sales',explain:'The top header row and first column remain visible while scrolling.'},exercises:[
  {id:'m3-freeze-1',title:'Keep headings visible',task:'Freeze the top row of Sales.',hint:'Choose Freeze Top Row.',solution:'View → Freeze Panes → Freeze Top Row.',check:s=>s.freeze==='top'},
  {id:'m3-freeze-2',title:'Keep Order IDs visible',task:'Freeze the first column of Sales.',hint:'Choose Freeze First Column.',solution:'View → Freeze Panes → Freeze First Column.',check:s=>s.freeze==='first'},
  {id:'m3-freeze-3',title:'Freeze both headings and IDs',task:'Freeze the top row and first column together.',hint:'Select B2 and choose Freeze Panes.',solution:'Select B2 → Freeze Panes.',check:s=>s.freeze==='both'}
 ]},
 {level:'LEVEL 3 · NAVIGATION & PRODUCTIVITY',title:'Keyboard Shortcuts',concept:'Keyboard shortcuts perform common actions without navigating menus. Shortcuts are faster when repeated throughout the day. Some shortcuts vary by operating system and Excel version.',purpose:'Speed up navigation, filtering, table creation, search and undo operations.',syntax:'Ctrl+T = Create Table; Ctrl+F = Find; Ctrl+Z = Undo; Ctrl+Shift+L = Toggle Filter. On Mac, many Ctrl shortcuts use Command.',example:'Use Ctrl+F to search for an order, then Ctrl+Z to undo the last workbook action.',mistakes:'Shortcuts may behave differently when the cursor is inside an input field. Check the selected cell or active control before using a shortcut.',workplace:'An analyst quickly searches a large register, enables filters and reverses an accidental change.',demo:{action:'shortcutFind',sheet:'Sales',explain:'The Find shortcut focuses the workbook search field.'},exercises:[
  {id:'m3-shortcut-1',title:'Use Find',task:'Use Ctrl+F (or the Find button) to focus the workbook search field.',hint:'Press Ctrl+F while the spreadsheet is active.',solution:'Press Ctrl+F to focus Find/Search.',check:s=>s.lastShortcut==='find'},
  {id:'m3-shortcut-2',title:'Undo a change',task:'Make a workbook change, then use Ctrl+Z to undo it.',hint:'Sort a column, then press Ctrl+Z.',solution:'Perform a sort and press Ctrl+Z.',check:s=>s.undoCount>=1},
  {id:'m3-shortcut-3',title:'Create a table with a shortcut',task:'Use Ctrl+T to convert Sales into a table.',hint:'Press Ctrl+T or use the Create Table button.',solution:'Press Ctrl+T while Sales is active.',check:s=>s.table&&s.lastShortcut==='table'}
 ]},
 {level:'LEVEL 3 · ANALYSIS TOOLS',title:'PivotTables',concept:'A PivotTable summarizes a large dataset by grouping records into categories and calculating totals, counts or averages. You can rearrange fields to answer different questions without changing the source data.',purpose:'Summarize sales by region, product, employee or month and compare business performance.',syntax:'Insert → PivotTable. Add a field to Rows, another to Values, then choose Sum, Count or Average.',example:'Rows = Region; Values = Sum of Revenue. The result shows revenue for each region.',mistakes:'Numeric fields usually use Sum; IDs often use Count. Check whether blanks or text values affect the aggregation.',workplace:'A manager prepares a regional sales summary from hundreds of transactions.',demo:{action:'pivotRegion',sheet:'Sales',explain:'A PivotTable-style summary groups Sales by Region and calculates total Revenue.'},exercises:[
  {id:'m3-pivot-1',title:'Revenue by region',task:'Create a PivotTable summary with Region in Rows and Sum of Revenue in Values.',hint:'Choose Region as the row field and Revenue as Sum.',solution:'Rows: Region · Values: Sum of Revenue.',check:s=>s.pivot?.group==='Region'&&s.pivot?.value==='Revenue'&&s.pivot?.agg==='Sum'},
  {id:'m3-pivot-2',title:'Quantity by product',task:'Create a summary showing total Qty for each Product.',hint:'Group by ProductName and sum Qty.',solution:'Rows: ProductName · Values: Sum of Qty.',check:s=>s.pivot?.group==='ProductName'&&s.pivot?.value==='Qty'&&s.pivot?.agg==='Sum'},
  {id:'m3-pivot-3',title:'Order count by employee',task:'Count orders handled by each employee.',hint:'Group by EmployeeName and count OrderID.',solution:'Rows: EmployeeName · Values: Count of OrderID.',check:s=>s.pivot?.group==='EmployeeName'&&s.pivot?.value==='OrderID'&&s.pivot?.agg==='Count'}
 ]},
];
export const MODULE3_TOPICS=TOPICS;
export const MODULE3_EXERCISES=TOPICS.flatMap(t=>t.exercises);

function initialState(){return {sheet:'Sales',sortKey:'',sortDir:'asc',sortKeys:[],filters:{},search:'',table:false,totalRow:false,addedRows:0,formats:{},headerStyled:false,conditional:null,freeze:'none',lastShortcut:'',undoCount:0,pivot:null,visibleCount:0};}
function asRows(book,sheet){const rows=book[sheet]||[];const headers=rows[0]||[];return rows.slice(1).map((r,i)=>{
   const item=Object.fromEntries(headers.map((h,j)=>[h,r[j]??'']));
   if(sheet==='Sales'){
     const product=(book.Products||[]).find(x=>x[0]===item.ProdID);
     const employee=(book.Employees||[]).find(x=>x[0]===item.EmpID);
     item.ProductName=product?.[1]??'';
     item.EmployeeName=employee?.[1]??'';
     item.Department=employee?.[2]??'';
     item.Revenue=Number(item.Revenue)||Number(item.Qty)*Number(item.UnitPrice);
   }
   if(sheet==='Summary'){
     const sales=book.Sales.slice(1),products=book.Products.slice(1),employees=book.Employees.slice(1),customers=book.Customers.slice(1);
     const revenue=sales.reduce((sum,r)=>sum+(Number(r[5])*Number(r[7])),0);
     const computed={'Total Orders':sales.length,'Total Revenue':revenue,'Average Order Value':sales.length?revenue/sales.length:0,'North Revenue':sales.reduce((sum,r)=>sum+(r[6]==='North'?Number(r[5])*Number(r[7]):0),0),'Sales Employees':employees.length,'Active Customers':customers.length,'Product Catalogue':products.length};
     if(Object.prototype.hasOwnProperty.call(computed,item['Business Summary']))item.Value=computed[item['Business Summary']];
   }
   item.__row=i+2;return item;
 });}
const num=x=>Number(x)||0;
export default function ModuleThree({done={},mark=()=>{}}){
 const base=useMemo(()=>buildModule2(),[]);
 const [sheet,setSheet]=useState('Sales'),[rows,setRows]=useState(()=>asRows(base,'Sales'));
 const [sortKey,setSortKey]=useState(''),[sortDir,setSortDir]=useState('asc'),[sortKeys,setSortKeys]=useState([]);
 const [filters,setFilters]=useState({}),[search,setSearch]=useState('');
 const [table,setTable]=useState(false),[totalRow,setTotalRow]=useState(false),[addedRows,setAddedRows]=useState(0);
 const [formats,setFormats]=useState({}),[headerStyled,setHeaderStyled]=useState(false),[conditional,setConditional]=useState(null),[freeze,setFreeze]=useState('none');
 const [pivot,setPivot]=useState(null),[pivotGroup,setPivotGroup]=useState('Region'),[pivotValue,setPivotValue]=useState('Revenue'),[pivotAgg,setPivotAgg]=useState('Sum');
 const [topicIndex,setTopicIndex]=useState(0),[stage,setStage]=useState('concept'),[exerciseIndex,setExerciseIndex]=useState(0);
 const [hint,setHint]=useState(false),[submitted,setSubmitted]=useState(false),[solution,setSolution]=useState(false),[feedback,setFeedback]=useState(null),[demoResult,setDemoResult]=useState(false);
 const [selected,setSelected]=useState(''),[toast,setToast]=useState(''),[lastShortcut,setLastShortcut]=useState(''),[undoCount,setUndoCount]=useState(0);
 const [undoStack,setUndoStack]=useState([]),[clipboard,setClipboard]=useState(null);
 const searchRef=useRef(null),gridRef=useRef(null);
 const topic=TOPICS[topicIndex],exercise=topic.exercises[exerciseIndex];
 const headers=base[sheet][0]||[],columns=headers.filter(Boolean);
 const state={sheet,sortKey,sortDir,sortKeys,filters,search,table,totalRow,addedRows,formats,headerStyled,conditional,freeze,pivot,lastShortcut,undoCount};
 const filtered=useMemo(()=>rows.filter(row=>{
   if(search&&!Object.values(row).some(v=>String(v).toLowerCase().includes(search.toLowerCase())))return false;
   if(filters.Region&&row.Region!==filters.Region)return false;
   if(filters.QtyMin&&num(row.Qty)<num(filters.QtyMin))return false;
   return true;
 }),[rows,search,filters]);
 const shown=filtered.slice(0,35);
 const pivotRows=useMemo(()=>{
   if(!pivot)return [];
   const group=pivot.group,value=pivot.value,agg=pivot.agg,acc=new Map();
   for(const row of rows){const k=String(row[group]??'(blank)');const x=acc.get(k)||{sum:0,count:0};x.sum+=num(row[value]);x.count++;acc.set(k,x)}
   return [...acc.entries()].map(([name,x])=>({name,result:agg==='Count'?x.count:agg==='Average'?(x.count?x.sum/x.count:0):x.sum})).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
 },[pivot,rows]);
 const saveUndo=()=>setUndoStack(s=>[...s.slice(-19),{rows:rows.map(r=>({...r})),sortKey,sortDir,sortKeys}]);
 const restoreUndo=()=>{if(!undoStack.length){setToast('Nothing to undo yet.');return}const prev=undoStack[undoStack.length-1];setRows(prev.rows);setSortKey(prev.sortKey);setSortDir(prev.sortDir);setSortKeys(prev.sortKeys);setUndoStack(s=>s.slice(0,-1));setUndoCount(x=>x+1);setLastShortcut('undo');setToast('Last change undone.')};
 const switchSheet=n=>{setSheet(n);setRows(asRows(base,n));setSortKey('');setSortKeys([]);setFilters({});setSearch('');setSelected('');setConditional(null);setFormats({});setHeaderStyled(false);setFreeze('none');setTable(false);setTotalRow(false);setAddedRows(0);setUndoStack([]);setUndoCount(0);setLastShortcut('');setPivot(null)};
 const sortBy=(key,dir)=>{saveUndo();setRows(r=>[...r].sort((a,b)=>{const x=a[key],y=b[key];const cmp=typeof x==='number'&&typeof y==='number'?x-y:String(x??'').localeCompare(String(y??''),undefined,{numeric:true,sensitivity:'base'});return dir==='asc'?cmp:-cmp}));setSortKey(key);setSortDir(dir);setSortKeys([{key,dir}]);setToast(`${key} sorted ${dir==='asc'?'A→Z / smallest first':'Z→A / largest first'}.`)};
 const multiSort=()=>{saveUndo();setRows(r=>[...r].sort((a,b)=>{for(const s of [{key:'Region',dir:'asc'},{key:'Revenue',dir:'desc'}]){const x=a[s.key],y=b[s.key],c=typeof x==='number'&&typeof y==='number'?x-y:String(x??'').localeCompare(String(y??''));if(c)return s.dir==='asc'?c:-c}return 0}));setSortKeys([{key:'Region',dir:'asc'},{key:'Revenue',dir:'desc'}]);setSortKey('Region');setSortDir('asc');setToast('Sorted by Region, then Revenue descending.')};
 const toggleFilter=()=>{setFilters(f=>Object.keys(f).length?{}:{Region:'North'});setToast(Object.keys(filters).length?'Filters cleared.':'Filter applied: North region.')};
 const createTable=()=>{setTable(true);setLastShortcut('table');setToast('Sales data is now an Excel-style table.')};
 const addOrder=()=>{saveUndo();const n=rows.length+1;setRows(r=>[...r,{...r[r.length-1],OrderID:`SO-NEW-${n}`,Qty:2,Revenue:24000,__row:n+1}]);setAddedRows(x=>x+1);setToast('A sample order was appended.')};
 const setFormat=(col,fmt)=>{setFormats(f=>({...f,[col]:fmt}));setToast(`${col} formatted as ${fmt}.`)};
 const applyHeader=()=>{setHeaderStyled(true);setToast('Header style applied.')};
 const applyConditional=(col,threshold,mode='greater')=>{setConditional({column:col,threshold,mode});setToast(`Conditional formatting applied to ${col}.`)};
 const setFreezeMode=x=>{setFreeze(x);setToast(`Freeze panes: ${x==='none'?'unfrozen':x}.`)};
 const createPivot=()=>{setPivot({group:pivotGroup,value:pivotValue,agg:pivotAgg});setToast(`Pivot summary created: ${pivotAgg} of ${pivotValue} by ${pivotGroup}.`)};
 const doShortcutFind=()=>{setLastShortcut('find');searchRef.current?.focus();setToast('Find is ready. Type a search term.')};
 const doShortcutTable=()=>{createTable();setLastShortcut('table')};
 const runDemo=()=>{const a=topic.demo.action;switchSheet(topic.demo.sheet);if(a==='sortRevenue')sortBy('Revenue','desc');if(a==='filterNorth'){setFilters({Region:'North'});setToast('North filter applied.')}if(a==='createTable')createTable();if(a==='formatCurrency')setFormat('Revenue','currency');if(a==='conditionalHigh')applyConditional('Revenue',50000);if(a==='freezeBoth')setFreezeMode('both');if(a==='shortcutFind')doShortcutFind();if(a==='pivotRegion'){setPivotGroup('Region');setPivotValue('Revenue');setPivotAgg('Sum');setPivot({group:'Region',value:'Revenue',agg:'Sum'})}setDemoResult(true)};
 const submit=()=>{const ok=!!exercise.check(state);const result={ok,msg:ok?'Correct — the spreadsheet operation matches the task.':'Not quite yet. The required spreadsheet operation has not been applied.'};setFeedback(result);setSubmitted(true);if(ok)mark(exercise.id)};
 const retry=()=>{setHint(false);setSubmitted(false);setSolution(false);setFeedback(null)};
 const changeTopic=i=>{setTopicIndex(i);setStage('concept');setExerciseIndex(0);retry();setDemoResult(false)};
 const keyHandler=e=>{if(!(e.ctrlKey||e.metaKey))return;const k=e.key.toLowerCase();if(k==='f'){e.preventDefault();doShortcutFind()}if(k==='z'){e.preventDefault();restoreUndo()}if(k==='t'){e.preventDefault();doShortcutTable()}if(e.shiftKey&&k==='l'){e.preventDefault();toggleFilter()}};
 useEffect(()=>{window.addEventListener('keydown',keyHandler);return()=>window.removeEventListener('keydown',keyHandler)});
 const cellText=(v,col)=>{if(v===null||v===undefined)return '';if(typeof v==='number')return col==='Revenue'&&formats.Revenue==='currency'?'₹'+v.toLocaleString('en-IN'):v.toLocaleString('en-IN');if(col==='OrderDate'&&formats.OrderDate==='date'&&/^\d{4}-\d\d-\d\d$/.test(String(v)))return new Date(v+'T00:00:00').toLocaleDateString('en-IN');return String(v)};
 const highlighted=row=>conditional&&conditional.column&&((conditional.mode==='greater'&&num(row[conditional.column])>num(conditional.threshold))||(conditional.mode==='less'&&num(row[conditional.column])<num(conditional.threshold))||(conditional.mode==='duplicates'&&rows.filter(x=>x[conditional.column]===row[conditional.column]).length>1));
 return <div className="m3-layout">
  <aside className="card m3-sidebar"><h3>Excel Tools, Features & Shortcuts</h3><div className="m3-progress">{MODULE3_EXERCISES.filter(e=>done[e.id]).length} / 24 exercises complete</div><div className="m3-progressbar"><i style={{width:(MODULE3_EXERCISES.filter(e=>done[e.id]).length/24*100)+'%'}}/></div>
   {TOPICS.map((t,i)=><button key={t.title} className={'m3-topic '+(i===topicIndex?'active':'')} onClick={()=>changeTopic(i)}><span>{done[t.exercises[0].id]&&done[t.exercises[1].id]&&done[t.exercises[2].id]?'✓':i+1}</span>{t.title}</button>)}
  </aside>
  <main className="m3-main">
   <section className="card m3-learn"><div className="m3-kicker">{topic.level} · TOPIC {topicIndex+1} OF 8</div><h2>{topic.title}</h2>
    <div className="m3-stages"><button className={stage==='concept'?'active':''} onClick={()=>setStage('concept')}>1. Concept</button><button className={stage==='demo'?'active':''} onClick={()=>setStage('demo')}>2. Demonstration</button><button className={stage==='exercise'?'active':''} onClick={()=>setStage('exercise')}>3. Practical exercises</button></div>
    {stage==='concept'&&<div className="m3-concept"><p>{topic.concept}</p><h4>Purpose and practical importance</h4><p>{topic.purpose}</p><h4>How it works / syntax</h4><p>{topic.syntax}</p><div className="m3-example"><b>Practical example</b><p>{topic.example}</p></div><h4>Common mistakes</h4><p>{topic.mistakes}</p><h4>Workplace use case</h4><p>{topic.workplace}</p><button onClick={()=>setStage('demo')}>Continue to demonstration →</button></div>}
    {stage==='demo'&&<div className="m3-demo"><p>{topic.demo.explain}</p><p><b>Worksheet:</b> {topic.demo.sheet}</p><button onClick={runDemo}>▶ {demoResult?'Replay demonstration':'Play demonstration'}</button>{demoResult&&<div className="m3-feedback success">Demonstration applied to the live workbook. You can inspect the changed data on the right.</div>}<p><button className="alt" onClick={()=>setStage('exercise')}>Continue to practical exercises →</button></p></div>}
    {stage==='exercise'&&<div className="m3-exercise"><div className="m3-exercise-nav">{topic.exercises.map((e,i)=><button key={e.id} className={i===exerciseIndex?'active':''} onClick={()=>{setExerciseIndex(i);retry()}}>{['Guided','Independent','Workplace'][i]} {done[e.id]?'✓':''}</button>)}</div><small>{['GUIDED PRACTICE','INDEPENDENT PRACTICE','WORKPLACE CHALLENGE'][exerciseIndex]}</small><h3>{exercise.title}</h3><p>{exercise.task}</p><div className="m3-actions"><button className="alt" onClick={()=>setHint(!hint)}>Hint</button><button onClick={submit}>Submit</button>{submitted&&<button className="alt" onClick={retry}>Try again</button>}{submitted&&<button className="alt" onClick={()=>setSolution(!solution)}>Show solution</button>}</div>{hint&&<div className="m3-hint">Hint: {exercise.hint}</div>}{feedback&&<div className={'m3-feedback '+(feedback.ok?'success':'error')}>{feedback.msg}</div>}{solution&&<div className="m3-hint"><b>Solution:</b> {exercise.solution}</div>}<div className="m3-exercise-nav"><button className="alt" disabled={exerciseIndex===0} onClick={()=>{setExerciseIndex(x=>x-1);retry()}}>← Previous</button><button onClick={()=>exerciseIndex<2?(setExerciseIndex(x=>x+1),retry()):topicIndex<7?changeTopic(topicIndex+1):setStage('concept')}>{exerciseIndex===2?'Next topic →':'Next exercise →'}</button></div></div>}
   </section>
   <section className="card m3-workspace"><div className="m3-workbook-head"><div><b>Business Workbook · {sheet}</b><small>{filtered.length} of {rows.length} records visible · {table?'Excel-style table':'Range'} · 35 rows shown for readability</small></div><button className="alt" onClick={()=>{switchSheet('Sales');setToast('Module 3 workbook view reset.')}}>Reset view</button></div>
    <div className="m3-sheet-tabs">{Object.keys(base).map(n=><button key={n} className={sheet===n?'active':''} onClick={()=>switchSheet(n)}>{n}</button>)}</div>
    <div className="m3-toolbar">
     <label>Sort column <select value={sortKey||columns[0]} onChange={e=>setSortKey(e.target.value)}>{columns.map(c=><option key={c}>{c}</option>)}</select></label><button className="alt" onClick={()=>sortBy(sortKey||columns[0],'asc')}>Sort A→Z</button><button className="alt" onClick={()=>sortBy(sortKey||columns[0],'desc')}>Sort Z→A</button><button className="alt" onClick={multiSort}>Multi-level sort</button>
    </div>
    <div className="m3-toolbar">
     <label>Region <select value={filters.Region||''} onChange={e=>setFilters(f=>({...f,Region:e.target.value}))}><option value="">All regions</option>{['North','South','East','West'].map(x=><option key={x}>{x}</option>)}</select></label>
     <label>Minimum Qty <input type="number" min="0" value={filters.QtyMin||''} onChange={e=>setFilters(f=>({...f,QtyMin:e.target.value}))}/></label>
     <label>Find <input ref={searchRef} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search visible data"/></label><button className="alt" onClick={()=>{setFilters({});setSearch('')}}>Clear filters</button>
    </div>
    <div className="m3-toolbar">
     <button className="alt" onClick={createTable}>Format as Table (Ctrl+T)</button><button className="alt" onClick={()=>setTotalRow(x=>!x)} disabled={!table}>Total Row</button><button className="alt" onClick={addOrder} disabled={!table}>Add sample order</button>
     <label>Format <select value={formats[columns.find(c=>c==='Revenue')]||'general'} onChange={e=>setFormat('Revenue',e.target.value)}><option value="general">General</option><option value="currency">Currency</option></select></label>
     <button className="alt" onClick={()=>setFormat('OrderDate','date')}>Short Date</button><button className="alt" onClick={applyHeader}>Header Style</button>
    </div>
    <div className="m3-toolbar">
     <label>Conditional rule <select id="m3cfcol" defaultValue="Revenue"><option>Revenue</option><option>Qty</option><option>OrderID</option></select></label><label>Rule value <input id="m3cfval" defaultValue="50000" type="number"/></label><button className="alt" onClick={()=>{const c=document.getElementById('m3cfcol').value,v=document.getElementById('m3cfval').value;applyConditional(c,v,c==='OrderID'?'duplicates':'greater')}}>Apply greater-than / duplicate rule</button>
     <button className="alt" onClick={()=>applyConditional('Qty',3,'less')}>Qty less than 3</button>
    </div>
    <div className="m3-toolbar">
     <b>Freeze panes</b><button className="alt" onClick={()=>setFreezeMode('top')}>Top Row</button><button className="alt" onClick={()=>setFreezeMode('first')}>First Column</button><button className="alt" onClick={()=>setFreezeMode('both')}>Both</button><button className="alt" onClick={()=>setFreezeMode('none')}>Unfreeze</button>
    </div>
    <div className="m3-toolbar">
     <b>Pivot summary</b><label>Rows <select value={pivotGroup} onChange={e=>setPivotGroup(e.target.value)}>{['Region','ProductName','EmployeeName','Department'].map(c=><option key={c}>{c}</option>)}</select></label><label>Values <select value={pivotValue} onChange={e=>setPivotValue(e.target.value)}>{['Revenue','Qty','OrderID'].map(c=><option key={c}>{c}</option>)}</select></label><label>Calculate <select value={pivotAgg} onChange={e=>setPivotAgg(e.target.value)}>{['Sum','Count','Average'].map(c=><option key={c}>{c}</option>)}</select></label><button onClick={createPivot}>Create PivotTable</button>
    </div>
    <div className="m3-grid-wrap" ref={gridRef}><table className={table?"m3-grid table-active":"m3-grid"}><thead><tr>{columns.map((c,i)=><th key={c} className={(headerStyled?'styled ':'')+(freeze==='top'||freeze==='both'?'freeze-top':'')+(i===0&&(freeze==='first'||freeze==='both')?' freeze-first':'')}>{c}{table?' ▾':''}</th>)}</tr></thead><tbody>{shown.map((row,i)=><tr key={row.__row||i}>{columns.map((c,j)=>{const isCond=highlighted(row)&&conditional.column===c;return <td key={c} className={`${selected===c?'selected':''} ${isCond?'conditional':''} ${j===0&&(freeze==='first'||freeze==='both')?'freeze-first':''}`} onClick={()=>setSelected(c)}>{cellText(row[c],c)}</td>})}</tr>)}</tbody>{totalRow&&table&&<tfoot><tr><th>Total</th>{columns.slice(1).map(c=><th key={c}>{c==='Revenue'?'₹'+rows.reduce((a,r)=>a+num(r.Revenue),0).toLocaleString('en-IN'):c==='Qty'?rows.reduce((a,r)=>a+num(r.Qty),0):''}</th>)}</tr></tfoot>}</table></div>
    {pivot&&<div className="m3-pivot"><b>PivotTable result · {pivot.agg} of {pivot.value} by {pivot.group}</b><table><thead><tr><th>{pivot.group}</th><th>{pivot.agg} of {pivot.value}</th></tr></thead><tbody>{pivotRows.map(r=><tr key={r.name}><td>{r.name}</td><td>{Number(r.result.toFixed(2)).toLocaleString('en-IN')}</td></tr>)}</tbody></table></div>}
    <small className="m3-note">Keyboard shortcuts: Ctrl+F Find · Ctrl+Z Undo · Ctrl+T Create Table · Ctrl+Shift+L Toggle filter. PivotTable is an interactive local summary of this workbook data, not Excel's native PivotTable file object.</small>
    {toast&&<div className="m3-toast" role="status">{toast}</div>}
   </section>
  </main>
 </div>;
}
