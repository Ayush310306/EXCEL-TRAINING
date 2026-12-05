// Customer meal-planning workbook. All records are fictional training data.
const menuNames = [  'Mangalorean Chicken Gassi',
  'Mangalorean Tofu Gassi',
  'Mangalorean Chicken Ghassi',
  'Mangalorean Paneer Ghassi',
  'Spinach Pumpkin Chicken Gnocchi',
  'Spinach Pumpkin Paneer Gnocchi',
  'Spinach & Fetta Roast Garlic Chicken Keto Gnocchi',
  'Spinach & Fetta Roast Garlic Paneer Keto Gnocchi',
  'Galbi Chicken Bibimbap',
  'Galbi Paneer Bibimbap',
  'Galbi Chicken Cauli Bibimbap',
  'Galbi Paneer Cauli Bibimbap',
  'Rajma Chawal Chicken Sukka',
  'Rajma Chawal Paneer Sukka',
  'Grilled Amritsari Chicken & Spiced Gouda Melt',
  'Grilled Amritsari Paneer & Spiced Gouda Melt',
  'Sage Almond Chicken Roast',
  'Sage Almond Tofu Roast',
  'Sage & Almond Roasted Chicken',
  'Sage & Almond Roasted Paneer',
  'Texan BBQ Chicken Roast',
  'Texan BBQ Veg Roast',
  'Texan Braised BBQ Chicken',
  'Texan Braised BBQ Mushroom',
  'Bengali Malai Chicken Curry',
  'Bengali Malai Paneer Curry',
  'Bengali Malai Murgi & Keto Pulav',
  'Bengali Malai Paneer & Keto Pulav',
  'Egg Massaman Curry',
  'Paneer Massaman Curry',
  'Cold Sesame Miso Chicken Noodles',
  'Cold Sesame Miso Tofu Noodles',
  'Cold Sesame Miso Chicken Zoodles',
  'Cold Sesame Miso Mushroom Zoodles',
  'Chicken Carnitas Burrito',
  'Paneer Carnitas Burrito',
  'Chicken Carnitas Keto Melt',
  'Mushroom Carnitas Keto Melt',
  'Shorshe Chicken Curry',
  'Shorshe Paneer Curry',
  'Classic Shorshe Chicken Curry',
  'Classic Shorshe Paneer Curry',
  'Pepper Crusted Chicken',
  'Pepper Crusted Tofu',
  'Pepper Crusted Paneer',
  'Chicken Sukiyaki Don',
  'Tofu Sukiyaki Don',
  'Chicken Sukiyaki Keto Don',
  'Mushroom Sukiyaki Keto Don',
  'Bisibele Chicken Bowl',
  'Bisibele Soya 65 Bowl',
  'Gunpowder Cheddar Podi Chicken',
  'Gunpowder Cheddar Podi Mushroom',
  'Thai Green Egg Curry',
  'Thai Green Tofu Curry',
  'Roast Omelette Thai Green Curry',
  'Roast Mushroom Thai Green Curry',
  'Chicken Army Noodle Stew',
  'Tofu Army Noodle Stew',
  'Cheese & Chicken Army Zoodle Stew',
  'Cheese & Mushroom Army Zoodle Stew',
  'Meatball Marinara Penne',
  'Veg Meatball Marinara Penne',
  'Meatball Marinara Keto Gnocchi',
  'Veg Meatball Marinara Keto Gnocchi',
  'Lemon Chicken Moussaka',
  'Lemon Paneer Moussaka',
  'Lemon Chicken Keto Moussaka',
  'Lemon Paneer Keto Moussaka',
  'Chicken Mul Naengmyeon',
  'Tofu Mul Naengmyeon',
  'Cheesy Jalapeño Chicken Zoodle Stew',
  'Cheesy Jalapeño Mushroom Zoodle Stew',
  'Smoked Lime Chicken Aglio Olio',
  'Smoked Lime Soy Chaap Aglio Olio',
  'Smoked Lime Chicken Agli Olio Keto Gnocchi',
  'Smoked Lime Mushroom Agli Olio Keto Gnocchi',
  'Creole Chicken Grill',
  'Creole Tofu Grill',
  'Chargrilled Cheesy Creole Chicken',
  'Chargrilled Cheesy Creole Paneer',
  'BBQ Chicken Burger',
  'BBQ Plant-Based Burger',
  'Chargrilled Chicken BBQ Keto Sandwich',
  'Chargrilled Paneer BBQ Keto Sandwich',
  'Chicken Drunken Noodles',
  'Paneer Drunken Noodles',
  'Cheesy Chilli Garlic Chicken Drunken Zoodles',
  'Cheesy Chilli Garlic Paneer Drunken Zoodles',
  'Hoisin Chicken Noodle Bowl',
  'Hoisin Tofu Noodle Bowl',
  'Chilli Sesame Creamy Chicken Zoodle Bowl',
  'Chilli Sesame Creamy Mushroom Zoodle Bowl',
  'Penang Red Egg Curry',
  'Penang Red Tofu Curry',
  'Penang Red Egg Keto Curry',
  'Penang Red Paneer Curry',
  'Chicken Char Kway Teow',
  'Tofu Char Kway Teow',
  'Chicken Char Kway Zoodles',
  'Mushroom Char Kway Zoodles',
  'Baingan Bharta Chicken Meal',
  'Baingan Bharta Paneer Meal',
  'Punjabi Bhuna Cheesy Chicken & Keto Palaak Roti',
  'Punjabi Bhuna Cheesy Paneer & Keto Palaak Roti',
  'Sambar Rice Chicken Meal',
  'Sambar Rice Chaap Meal',
  'Cashew Malai Chicken',
  'Cashew Malai Paneer',
  'Dal Bhindi Omelette Meal',
  'Dal Bhindi Mushroom Meal',
  'Pudina Cheesy Chicken Masala Keto Melt',
  'Pudina Cheesy Paneer Masala Keto Melt',
  'Telangana Chicken Curd Rice',
  'Telangana Paneer Curd Rice',
  'Coconut Chicken Vepudu',
  'Coconut Paneer Vepudu',
  'Varan Bhaat Chicken Meal',
  'Varan Bhaat Paneer Meal',
  'Keto Gavran Chicken Sukka',
  'Keto Gavran Paneer Sukka',
  'Chicken Satay Vermicelli Salad',
  'Paneer Satay Vermicelli Salad',
  'Singaporean Chicken Satay Melt',
  'Singaporean Paneer Satay Melt',
  'Protein Toast'];

const mealTypes = ['Breakfast','Lunch','Snack','Dinner'];
const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const diets = ['PF','CS','Keto'];
const C = (id,name,status,vnv,allergy,plan,meals,dayList,diet,cat,address) => ({id,name,status,vnv,allergy,plan,meals,days:dayList,diet,cat,address});
const customers = [
 C('CL001','Aarav Shah','Active','V','Peanuts','GS','B,L,D','Mon,Wed,Fri','PF',3,'12 Lake Road'),
 C('CL002','Diya Patel','Active','NV','Mushroom','Custom','B,L,S,D','Mon,Tue,Thu,Sat','CS',2,'8 Park Street'),
 C('CL003','Rohan Rao','Active','V','Dairy','GS','L,D','Tue,Thu,Sun','PF',4,'21 Garden Road'),
 C('CL004','Meera Nair','On Hold','NV','Coconut','Custom','B,L,S,D','Mon,Wed,Sat','Keto',3,'6 Beach Road'),
 C('CL005','Kabir Gupta','Active','V','Soy','GS','B,L,D','Tue,Fri,Sun','CS',5,'17 Park Avenue'),
 C('CL006','Isha Mehta','Active','NV','Gluten','Custom','L,S,D','Mon,Thu,Sat','Keto',2,'5 Market Road'),
 C('CL007','Arjun Iyer','Active','V','Cashew','GS','B,L,D','Wed,Fri,Sun','PF',4,'33 Station Road'),
 C('CL008','Neha Khan','Active','NV','Chilli','Custom','B,L,S,D','Mon,Tue,Wed','CS',5,'9 Palm Avenue'),
 C('CL009','Vikram Joshi','Active','V','Onion','GS','L,D','Tue,Thu,Sat','Keto',3,'7 Rose Street'),
 C('CL010','Anaya Desai','Paused','NV','Sesame','Custom','B,L,D','Mon,Fri,Sun','PF',2,'18 Central Avenue'),
 C('CL011','Sara Kulkarni','Active','V','Almond','GS','B,L,S,D','Tue,Wed,Sat','CS',4,'2 Sea View'),
 C('CL012','Dev Malhotra','Active','NV','Tomato','Custom','L,D','Mon,Thu,Sun','Keto',5,'14 Orchard Road')
];
// Customer Master: Rider Code, Gender and Location were removed.
// A Sr No · B Status · C Client ID · D Full Name · E Default Address · F V/NV · G Allergy/Dislikes · H Custom/GS · I Meals (GS) · J Day (GS) · K Diet · L CAT · M Std/IC · N CAT Check
const customerMaster = [['Sr No','Status','Client ID','Full Name','Default Address','V/NV','Allergy/Dislikes','Custom/GS','Meals (GS)','Day (GS)','Diet','CAT','Std/IC','CAT Check'],
 ...customers.map((c,i)=>[i+1,c.status,c.id,c.name,c.address,c.vnv,c.allergy,c.plan,c.meals,c.days,c.diet,c.cat,i%2?'IC':'Std',''])];
const mealDetails = [['Full Name','Request Type','Requests','Meal GS','Day GS','B','L','S','D','Status','1 Day Instruction','Long Term Instructions','V/NV Standing Instruction','Standing Instructions (ADDITION)','Standing Instructions (REMOVAL)','Allergy/Dislike','Day Check'],
 ...customers.map((c,i)=>[c.name,i%3===0?'Meal change':i%3===1?'Preference':'Diet update',`Avoid ${c.allergy}`,c.plan,c.days,c.meals.includes('B')?1:-1,c.meals.includes('L')?1:-1,c.meals.includes('S')?1:-1,c.meals.includes('D')?1:-1,i===3?'On Hold':'Confirmed',i%2?'Keep dressing separate':'No garnish on delivery day',`Avoid ${c.allergy} in all meals`,c.vnv==='V'?'V meals only':'NV meals only',i%2?'Extra lemon':'Extra vegetables',i%2?'Raw onion':'Chilli flakes',c.allergy,''])];
const menu = [['Date','Day','Diet','Dietary Preference','Meal Type','Dish Name'],
 ...menuNames.map((dish,i)=>[`2026-12-${String(1+(i%28)).padStart(2,'0')}`,days[i%7],diets[Math.floor(i/7)%3],(!/^Veg\s/i.test(dish)&&/Chicken|Murgi|Egg|Omelette|Meatball|Beef/i.test(dish))?'Non-vegetarian':'Vegetarian',mealTypes[i%4],dish])];
// Supplied macro baselines: [CAL, protein g, carbs g, fats g]
const macroRows = [[300,15,30,13],[350,20,35,15],[400,25,40,15],[450,30,45,17],[500,35,50,19],[400,20,40,17],[450,25,45,18],[500,30,50,20],[550,35,55,21],[600,40,60,23],[300,15,30,13],[350,20,35,15],[400,25,40,15],[450,30,45,17],[500,35,50,19],[400,20,40,17],[450,25,45,18]];
// Nutrition: Recipe Protein / Recipe Carbs / Recipe Fats / Calorie Ratio were removed.
// PF rows hold the supplied macro grams directly; CS and Keto rows are calculated from CAL.
const nutrition = [['Diet','CAT','MEAL','CAL','PROTEIN','CARBS','FATS'],
 ...macroRows.map((m,i)=>{const row=i+2,diet=diets[Math.floor(i/6)%3],cat=2+(i%4),meal=mealTypes[i%4],pf=diet==='PF',cs=diet==='CS';
  return [diet,cat,meal,m[0],pf?m[1]:`=ROUND(D${row}*0.15/4,0)`,pf?m[2]:`=ROUND(D${row}*${cs?0.50:0.10}/4,0)`,pf?m[3]:`=ROUND(D${row}*${cs?0.35:0.75}/9,0)`]})];
const summary = [['Metric','Value','Description'],
 ['Total Customers','=COUNTA(\'Customer Master\'!C2:C13)','Client records in Customer Master'],
 ['Active Customers','=COUNTIF(\'Customer Master\'!B2:B13,"Active")','Customers with Active status'],
 ['Vegetarian Customers','=COUNTIF(\'Customer Master\'!F2:F13,"V")','V customers'],
 ['Non-vegetarian Customers','=COUNTIF(\'Customer Master\'!F2:F13,"NV")','NV customers'],
 ['Customers on Hold','=COUNTIF(\'Customer Master\'!B2:B13,"On Hold")','On-hold accounts'],
 ['Average CAT','=AVERAGE(\'Customer Master\'!L2:L13)','Average portion category'],
 ['Keto Customers','=COUNTIF(\'Customer Master\'!K2:K13,"Keto")','Keto diet customers'],
 ['PF Customers','=COUNTIF(\'Customer Master\'!K2:K13,"PF")','PF diet customers'],
 ['CS Customers','=COUNTIF(\'Customer Master\'!K2:K13,"CS")','CS diet customers'],
 ['Menu Dishes','=COUNTA(Menu!F2:F127)','Dish records'],
 ['Nutrition Plans','=COUNTA(Nutrition!A2:A18)','Macro reference rows']];

// ---------------------------------------------------------------------------
// Practice areas
// Every worksheet gets its own PRACTICE AREA to the right of its data (one blank column gap):
//   [label column] [answer column] [optional fill-down column]
// Exercises are answered on the sheet whose data they use, not all on Summary.
// ---------------------------------------------------------------------------
const SHEET_NAMES = ['Customer Master','Meal Details','Menu','Nutrition','Summary'];
const baseSheets = () => ({'Customer Master':customerMaster,'Meal Details':mealDetails,Menu:menu,Nutrition:nutrition,Summary:summary});
const DATA_WIDTH = Object.fromEntries(Object.entries(baseSheets()).map(([n,rows])=>[n,Math.max(...rows.map(r=>r.length))]));
export const DATA_ROWS = Object.fromEntries(Object.entries(baseSheets()).map(([n,rows])=>[n,rows.length]));
export const DATA_COLS = DATA_WIDTH;
export const PRACTICE_START = Object.fromEntries(Object.entries(DATA_WIDTH).map(([n,w])=>[n,w+1]));
export const colLetter = c => {let n=c+1,out='';while(n){const rem=(n-1)%26;out=String.fromCharCode(65+rem)+out;n=Math.floor((n-1)/26)}return out};
const layoutPractice = items => {
 const used={},out={};
 for(const it of items){
  const s=it.sheet,lc=PRACTICE_START[s];
  if(it.fill){out[it.key]={sheet:s,row:1,col:lc+2,cell:`${colLetter(lc+2)}2`,label:`${it.label} · fill down`,fill:true};continue}
  const r=used[s]=(used[s]??0)+1;
  out[it.key]={sheet:s,row:r,col:lc+1,cell:`${colLetter(lc+1)}${r+1}`,labelCol:lc,label:it.label};
 }
 return out;
};
const withPractice = layout => {
 const sheets=Object.fromEntries(Object.entries(baseSheets()).map(([n,rows])=>[n,rows.map(r=>[...r])]));
 const put=(s,r,c,v)=>{const rows=sheets[s];while(rows.length<=r)rows.push([]);while(rows[r].length<c)rows[r].push(null);rows[r][c]=v};
 for(const s of SHEET_NAMES){put(s,0,PRACTICE_START[s],'PRACTICE AREA');put(s,0,PRACTICE_START[s]+1,'ANSWER')}
 for(const p of Object.values(layout)){if(p.fill)put(p.sheet,0,p.col,p.label);else put(p.sheet,p.row,p.labelCol,p.label)}
 return sheets;
};
// Plain data with no practice area (used by Module 3's data tools).
export const buildBase = () => baseSheets();

// ---------------------------------------------------------------------------
// Module 1: function exercises (19 functions, spread across the sheets)
// ---------------------------------------------------------------------------
const CM="'Customer Master'",MD="'Meal Details'";
const formulaTasks=[
 ['SUM','Nutrition','Total calorie values',"=SUM(Nutrition!D2:D18)"],
 ['AVERAGE','Nutrition','Average calories per meal',"=AVERAGE(Nutrition!D2:D18)"],
 ['MIN','Nutrition','Lowest calorie value',"=MIN(Nutrition!D2:D18)"],
 ['MAX','Nutrition','Highest calorie value',"=MAX(Nutrition!D2:D18)"],
 ['COUNT','Nutrition','Count numeric calorie values',"=COUNT(Nutrition!D2:D18)"],
 ['COUNTA','Customer Master','Count client names',`=COUNTA(${CM}!D2:D13)`],
 ['IF','Customer Master','Flag large portions',`=IF(${CM}!L2>=4,"Large","Standard")`],
 ['AND','Customer Master','Check active vegetarian client',`=AND(${CM}!B2="Active",${CM}!F2="V")`],
 ['OR','Menu','Check PF or CS diet on the first menu row','=OR(Menu!C2="PF",Menu!C2="CS")'],
 ['SUMIF','Customer Master','Total CAT for vegetarian clients',`=SUMIF(${CM}!F2:F13,"V",${CM}!L2:L13)`],
 ['SUMIFS','Summary','CAT total for active vegetarian clients',`=SUMIFS(${CM}!L2:L13,${CM}!B2:B13,"Active",${CM}!F2:F13,"V")`],
 ['COUNTIF','Menu','Count Keto dishes','=COUNTIF(Menu!C2:C127,"Keto")'],
 ['COUNTIFS','Summary','Count active NV customers',`=COUNTIFS(${CM}!B2:B13,"Active",${CM}!F2:F13,"NV")`],
 ['AVERAGEIF','Customer Master','Average CAT for Keto customers',`=AVERAGEIF(${CM}!K2:K13,"Keto",${CM}!L2:L13)`],
 ['VLOOKUP','Customer Master','Find a customer diet by Client ID',`=VLOOKUP("CL001",${CM}!C2:K13,9,FALSE)`],
 ['XLOOKUP','Meal Details','Find a customer\'s one-day instruction by name',`=XLOOKUP("Diya Patel",${MD}!A2:A13,${MD}!K2:K13,"Not found")`],
 ['INDEX','Menu','Return the first dish name','=INDEX(Menu!F2:F127,1)'],
 ['MATCH','Meal Details','Find the position of Kabir Gupta',`=MATCH("Kabir Gupta",${MD}!A2:A13,0)`],
 ['IFERROR','Meal Details','Handle a missing customer lookup',`=IFERROR(VLOOKUP("Unknown Client",${MD}!A2:K13,11,FALSE),"Client not found")`]
];
const M1_LAYOUT = layoutPractice(formulaTasks.map(([fn,sheet])=>({key:`meal-${fn}`,sheet,label:`${fn} answer`})));
export const build = () => withPractice(M1_LAYOUT);
export const buildModule2 = () => withPractice(M2_LAYOUT);

export const MODS = [
 {n:1,icon:'∑',title:'Meal-Planning Formulas & Functions',desc:'Practise Excel formulas using customer, meal, menu and nutrition records.',topics:'19 functions · customer-focused formula exercises'},
 {n:2,icon:'🗂',title:'Customer Workbook & Multi-Sheet Operations',desc:'Connect Customer Master, Meal Details, Menu, Nutrition and Summary.',topics:'12 topics · 36 practical exercises'},
 {n:3,icon:'⚙',title:'Meal Data Tools, Features & Shortcuts',desc:'Sort, filter, format, validate and summarize meal-planning records.',topics:'8 topics · 24 practical exercises'}
];
export {val} from './engine.js';
const normalize=s=>String(s??'').replace(/\s+/g,'').toUpperCase();
const makeCheck=(sheet,cell,formula,fn)=>hf=>{const m=cell.match(/^([A-Z]+)(\d+)$/),col=[...m[1]].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1,row=Number(m[2])-1,id=hf.getSheetId(sheet),address={sheet:id,row,col},raw=String(hf.getCellSerialized(address)??'').replace(/TRUE\(\)/g,'TRUE').replace(/FALSE\(\)/g,'FALSE'),value=hf.getCellValue(address);if(!raw.startsWith('='))return {ok:false,msg:`Enter a formula in ${sheet}!${cell}.`};if(fn&&!new RegExp(`\\b${fn}\\s*\\(`,'i').test(raw))return {ok:false,msg:`Use ${fn} for this exercise.`};if(normalize(raw)!==normalize(formula))return {ok:false,msg:`Formula structure is not correct. Expected: ${formula}`};if(value?.value?.startsWith?.('#')||typeof value==='string'&&value.startsWith('#'))return {ok:false,msg:'The formula returned an error. Check the sheet name and cell references.'};return {ok:true,msg:`Correct! Result: ${value?.value??value}`}};

export const EX = formulaTasks.flatMap(([fn,sheet,title,sol],i) => {
 const lvl = i < 6 ? 'Beginner' : i < 14 ? 'Intermediate' : 'Advanced';
 const cell = M1_LAYOUT[`meal-${fn}`].cell;
 return [
  {id:`meal-${fn}-demo`,mod:1,fn,kind:'demo',lvl,title:`${fn}: concept & demonstration`,sheet,demo:[sheet,sol],cell},
  {id:`meal-${fn}`,mod:1,fn,lvl,title,sheet,cell,task:`In ${sheet}!${cell} (the answer cell in the ${sheet} practice area), ${title.charAt(0).toLowerCase()+title.slice(1)}. Use ${fn} with the ${sheet==='Summary'?'Customer Master':sheet} data.`,hint:`Use this formula pattern: ${sol}`,sol,why:`${fn} applies the function to the meal-planning workbook data.`,chk:makeCheck(sheet,cell,sol,fn),demo:[sheet,sol]}
 ];
});

// ---------------------------------------------------------------------------
// Module 2: 12 topics x (guided, independent, workplace) = 36 exercises
// {cell} in a task is replaced with the real answer cell on the exercise's sheet.
// ---------------------------------------------------------------------------
const X=(kind,title,sheet,task,formula,hint,why,extra={})=>({kind,title,sheet,task,formula,hint,solution:formula,why,...extra});
const A=(kind,title,task,action,hint,solution,why)=>({kind,title,task,action,hint,solution,why});
const FILL_CM={row:1,col:13},FILL_MD={row:1,col:16};
export const MODULE2_TOPICS = [
 {id:'m2t1',level:1,title:'Workbook and Worksheet Basics',concept:'A workbook contains related worksheets. This training workbook uses Customer Master, Meal Details, Menu, Nutrition and Summary. Each worksheet has a PRACTICE AREA to the right of its data.',purpose:'Keep customer information, meal instructions, menus and nutrition references organised.',how:'Use the worksheet tabs. Cross-sheet formulas use the sheet name, ! and cell range. Answer each exercise on the worksheet it describes.',syntax:"='Customer Master'!C2",example:'Read a Client ID from Customer Master into a report.',mistakes:'Using the wrong sheet name or including the header row.',work:'Switch between a customer record and its meal instructions.',
  demo:{sheet:'Customer Master',formula:"=COUNTA('Customer Master'!C2:C13)",explain:'Count the Client IDs in Customer Master.'},exercises:[
  X('guided','Count customer records','Customer Master','In {cell}, count all Client IDs in Customer Master.',"=COUNTA('Customer Master'!C2:C13)",'Use COUNTA on C2:C13.','Counts non-empty Client IDs.'),
  X('indep','Count menu dishes','Menu','In {cell}, count the dish names in Menu.','=COUNTA(Menu!F2:F127)','Dish Name is column F.','Counts the supplied menu entries.'),
  X('work','Count nutrition reference rows','Nutrition','In {cell}, count the diet rows in Nutrition.','=COUNTA(Nutrition!A2:A18)','Diet is column A.','Counts the 17 supplied macro baselines.')]},
 {id:'m2t2',level:1,title:'Rows, Columns, Cells and Ranges',concept:'Rows are numbered, columns use letters, cells combine both, and ranges describe groups of cells.',purpose:'Select exact customer and meal ranges for calculations.',how:'Click a cell or drag across a range. Avoid including the header row in calculations.',syntax:'C2:C13 · L2:L13 · A1:N13',example:'Customer Master!L2:L13 contains the CAT values.',mistakes:'Including row 1 headers or selecting the wrong field.',work:'Select all CAT values to calculate portion statistics.',
  demo:{sheet:'Customer Master',formula:"=AVERAGE('Customer Master'!L2:L13)",explain:'Average CAT across all customer records.'},exercises:[
  X('guided','Add CAT values','Customer Master','In {cell}, total the CAT portion values.',"=SUM('Customer Master'!L2:L13)",'Use SUM on L2:L13.','Adds the portion-size categories.'),
  X('indep','Find the lowest calories','Nutrition','In {cell}, find the lowest calorie value in Nutrition.','=MIN(Nutrition!D2:D18)','Use MIN on the CAL column, D2:D18.','Finds the smallest calorie baseline.'),
  X('work','Count meal detail rows','Meal Details','In {cell}, count the customers listed in Meal Details.',"=COUNTA('Meal Details'!A2:A13)",'Full Name is column A.','Counts the populated meal-detail rows.')]},
 {id:'m2t3',level:1,title:'Managing Worksheets',concept:'Create, rename, copy, move and delete worksheets to organise meal-planning work.',purpose:'Create safe working sheets without changing source tables.',how:'Use the worksheet controls below the grid.',syntax:'Add sheet → rename → copy → move → delete',example:'Create a temporary weekly menu analysis sheet.',mistakes:'Deleting a source worksheet used by formulas.',work:'Create a practice tab for a weekly meal plan.',
  demo:{action:'sheetManagement',sheet:'Summary',cell:'A1',formula:'',explain:'Create, rename, copy, move and delete a temporary worksheet. Core meal-planning sheets remain protected.'},exercises:[
  A('guided','Create and rename a practice sheet','Create a worksheet named Regional Practice.','createRename','Add a sheet and rename it Regional Practice.','Create Regional Practice.','A separate sheet keeps analysis away from source records.'),
  A('indep','Copy a practice sheet','Copy Regional Practice and name the copy Regional Practice Copy.','copy','Use Copy active and provide a unique name.','Copy Regional Practice to Regional Practice Copy.','Copies can be used as templates.'),
  A('work','Move and remove a temporary copy','Move Regional Practice to the first position and delete Regional Practice Copy.','moveDelete','Move the original first, then delete the copy.','Move Regional Practice first and delete the copy.','Keeps the workbook organised.')]},
 {id:'m2t4',level:2,title:'Cross-Sheet References',concept:'A formula can read values from another worksheet using SheetName!Cell.',purpose:'Link meal details to customer master data without retyping.',how:'Use apostrophes around sheet names containing spaces.',syntax:"='Customer Master'!D2",example:'Read a customer name from Customer Master.',mistakes:'Missing apostrophes around a sheet name with spaces.',work:'Build a meal instruction report from customer records.',
  demo:{sheet:'Summary',formula:"='Customer Master'!D2",explain:'Pull the first customer name from Customer Master into Summary.'},exercises:[
  X('guided','Link first customer name','Meal Details','In {cell}, link the first Full Name from Customer Master.',"='Customer Master'!D2",'Use a direct sheet reference.','The name stays linked to the source.'),
  X('indep','Link first meal instruction','Customer Master',"In {cell}, link the first 1 Day Instruction from Meal Details.","='Meal Details'!K2",'The instruction is column K.','Reads the instruction from the meal sheet.'),
  X('work','Link first menu dish','Summary','In {cell}, link the first Dish Name from Menu.','=Menu!F2','Dish Name is column F.','Keeps a report linked to the menu.')]},
 {id:'m2t5',level:2,title:'Relative and Absolute References',concept:'Relative references change when copied. Absolute references with $ remain fixed.',purpose:'Copy calculations down without moving fixed lookup ranges.',how:'Use F4 while editing a reference to cycle through reference types.',syntax:'A2 · $A$2 · A$2 · $A2',example:'Lock the source range when copying a count.',mistakes:'Locking a row or column unnecessarily.',work:'Copy a customer formula down the list.',
  demo:{sheet:'Summary',formula:"=COUNTIF('Customer Master'!B$2:B$13,\"Active\")",explain:'The fixed row range can be copied without shifting the source range.'},exercises:[
  X('guided','Use a fixed source range','Customer Master','In {cell}, count Active customers using a fixed range.',"=COUNTIF('Customer Master'!B$2:B$13,\"Active\")",'Use $ before row numbers.','The range remains fixed when copied.'),
  X('indep','Count confirmed meal details','Meal Details','In {cell}, count Confirmed meal records using a fixed range.',"=COUNTIF('Meal Details'!J$2:J$13,\"Confirmed\")",'Status is column J.','Uses a fixed Status range.'),
  X('work','Count lunch dishes','Menu','In {cell}, count Lunch dishes in Menu using a fixed range.','=COUNTIF(Menu!E$2:E$127,"Lunch")','Meal Type is column E.','Uses a fixed Meal Type range.')]},
 {id:'m2t6',level:2,title:'Fill Down and Fill Right',concept:'Fill Down copies a formula into rows below and adjusts relative references.',purpose:'Apply calculations to every customer, meal or menu row.',how:'Enter the formula in the first row, select the destination range, then use Ctrl+D or Fill Down.',syntax:'Ctrl+D · Ctrl+R',example:'Copy a formula down the customer list.',mistakes:'Selecting only the source cell instead of the full destination range.',work:'Fill formulas for every client record.',
  demo:{sheet:'Nutrition',formula:'=IF(D2>=450,"High","Standard")',fill:true,fillTo:17,explain:'Enter a calorie check in the first row of the Nutrition fill-down column, then fill it down through row 18 so the row reference adjusts.'},exercises:[
  X('guided','Fill a CAT check down the customer list','Customer Master','In {cell} (the CAT Check column), enter =IF(L2>=4,"Large","Standard") and fill down through N13.','=IF(L2>=4,"Large","Standard")','Select N2:N13 and press Ctrl+D.','The relative row reference changes for each customer.',{inTable:FILL_CM,fillTo:12}),
  X('indep','Fill a meal day flag','Meal Details','In {cell} (the Day Check column), enter =IF(ISNUMBER(SEARCH("Mon",E2)),1,-1) and fill down through Q13.','=IF(ISNUMBER(SEARCH("Mon",E2)),1,-1)','Select Q2:Q13 and press Ctrl+D.','The formula evaluates each row.',{inTable:FILL_MD,fillTo:12}),
  X('work','Fill a weekend flag down the menu','Menu','In {cell} (the Menu fill-down column), enter =IF(OR(B2="Sat",B2="Sun"),"Weekend","Weekday") and fill down through row 127.','=IF(OR(B2="Sat",B2="Sun"),"Weekend","Weekday")','Select the whole column range from row 2 to row 127 and press Ctrl+D.','The Day reference moves down with each menu row.',{fillCol:true,fillTo:126})]},
 {id:'m2t7',level:2,title:'Sorting Customer and Meal Records',concept:'Sort reorders complete rows based on a selected field. Before sorting, check the size of the table you are about to reorder.',purpose:'Find customers by name, diet, CAT or status.',how:'Select a cell in the target column and choose A→Z or Z→A.',syntax:'Sort A→Z · Sort Z→A',example:'Sort Customer Master by Full Name.',mistakes:'Sorting only one column instead of the whole table.',work:'Arrange customers by CAT.',
  demo:{sheet:'Customer Master',formula:"=COUNTA('Customer Master'!D2:D13)",explain:'Count the customer names before practising sorting the customer list.'},exercises:[
  X('guided','Count customer names','Customer Master','In {cell}, count populated Full Name cells.',"=COUNTA('Customer Master'!D2:D13)",'Use COUNTA on Full Name.','Counts the customer names in the master table.'),
  X('indep','Average calories','Nutrition','In {cell}, find the average calorie value in Nutrition.','=AVERAGE(Nutrition!D2:D18)','Use AVERAGE on CAL.','Gives the typical calorie baseline before sorting by CAL.'),
  X('work','Count Monday menu rows','Menu','In {cell}, count Menu rows where Day is Mon.','=COUNTIF(Menu!B2:B127,"Mon")','Day is column B.','Counts the rows a sort by Day would group together.')]},
 {id:'m2t8',level:2,title:'Filtering Customer Preferences',concept:'Filters display only rows matching selected conditions without deleting other records.',purpose:'Quickly isolate dietary groups and ingredient exclusions.',how:'Use the filter controls on the sheet headers.',syntax:'Filter Diet = Keto · Filter V/NV = V',example:'Show only vegetarian customers.',mistakes:'Assuming filtered-out rows are deleted.',work:'Review customers who avoid a specific ingredient.',
  demo:{sheet:'Customer Master',formula:"=COUNTIF('Customer Master'!K2:K13,\"Keto\")",explain:'Count Keto customers before practising filters.'},exercises:[
  X('guided','Count Keto customers','Customer Master','In {cell}, count Keto customers.',"=COUNTIF('Customer Master'!K2:K13,\"Keto\")",'Diet is column K.','Counts customers on Keto.'),
  X('indep','Count customers avoiding peanuts','Meal Details','In {cell}, count Meal Details rows whose Allergy/Dislike is Peanuts.',"=COUNTIF('Meal Details'!P2:P13,\"Peanuts\")",'Allergy/Dislike is column P in Meal Details.','Supports ingredient exclusion checks.'),
  X('work','Count vegetarian dishes','Menu','In {cell}, count Vegetarian dishes in Menu.','=COUNTIF(Menu!D2:D127,"Vegetarian")','Dietary Preference is column D.','Counts the dishes a vegetarian filter would show.')]},
 {id:'m2t9',level:3,title:'Meal Plan Flags: B, L, S and D',concept:'The meal detail table uses B, L, S and D to represent Breakfast, Lunch, Snack and Dinner. A value of 1 means included; -1 means not included in that plan.',purpose:'Represent each customer meal schedule in a consistent numeric format.',how:'Use the meal plan to populate 1 or -1 for each meal slot.',syntax:'1 = included · -1 = not included',example:'A breakfast-and-dinner plan is B=1, L=-1, S=-1, D=1.',mistakes:'Treating -1 as a meal quantity rather than a not-included flag.',work:'Audit whether the meal slots match the customer plan.',
  demo:{sheet:'Meal Details',formula:"=COUNTIF('Meal Details'!F2:F13,1)",explain:'Count included breakfast flags from the meal plan.'},exercises:[
  X('guided','Count included breakfast plans','Meal Details','In {cell}, count Meal Details rows where Breakfast flag B equals 1.',"=COUNTIF('Meal Details'!F2:F13,1)",'Breakfast is column F.','Counts included breakfast rows.'),
  X('indep','Count included lunch plans','Meal Details','In {cell}, count Meal Details rows where Lunch flag L equals 1.',"=COUNTIF('Meal Details'!G2:G13,1)",'Lunch is column G.','Counts included lunch rows.'),
  X('work','Count excluded snack plans','Meal Details','In {cell}, count Meal Details rows where Snack flag S equals -1.',"=COUNTIF('Meal Details'!H2:H13,-1)",'Snack is column H.','Counts meal plans without snacks.')]},
 {id:'m2t10',level:3,title:'Nutrition Calculations: PF, CS and Keto',concept:'PF rows hold the supplied protein, carbs and fats in grams. CS uses 15% protein, 50% carbs and 35% fats. Keto uses 15% protein, 10% carbs and 75% fats.',purpose:'Calculate macro grams for the selected diet and calorie target.',how:'Protein and carbs use 4 kcal per gram; fats use 9 kcal per gram. Round the result to whole grams.',syntax:'CS Protein = ROUND(CAL*0.15/4,0) · Keto Carbs = ROUND(CAL*0.10/4,0)',example:'Nutrition rows 8-12 are CS and rows 14-18 are Keto; their macros are calculated from CAL in column D.',mistakes:'Using 9 kcal/g for protein or carbs; using the wrong diet ratio.',work:'Calculate macros for a CAT and meal combination.',
  demo:{sheet:'Nutrition',formula:'=ROUND(D15*0.15/4,0)',explain:'Calculates protein grams for the Keto row 15 from its CAL (D15): 15% of calories ÷ 4 kcal per gram.'},exercises:[
  X('guided','Calculate CS protein','Nutrition','In {cell}, calculate protein grams for the CS meal in row 8 using 15% of its CAL (D8) and 4 kcal per gram.','=ROUND(D8*0.15/4,0)','Use ROUND(D8*0.15/4,0).','CS protein is 15% of calories.'),
  X('indep','Calculate CS fats','Nutrition','In {cell}, calculate fats for the CS meal in row 8 using 35% of its CAL (D8) and 9 kcal per gram.','=ROUND(D8*0.35/9,0)','Use ROUND(D8*0.35/9,0).','CS fats are 35% of calories.'),
  X('work','Calculate Keto carbs','Nutrition','In {cell}, calculate carbs for the Keto meal in row 14 using 10% of its CAL (D14) and 4 kcal per gram.','=ROUND(D14*0.10/4,0)','Use ROUND(D14*0.10/4,0).','Keto carbs are 10% of calories.')]},
 {id:'m2t11',level:3,title:'Menu Planning by Date, Diet and Meal Type',concept:'The Menu sheet stores Date, Day, Diet, Dietary Preference, Meal Type and Dish Name.',purpose:'Plan dishes by day, dietary preference and meal slot.',how:'Filter the menu by Diet, Day or Meal Type. The supplied meal types are Breakfast, Lunch, Snack and Dinner.',syntax:'Date · Day · Diet · Dietary Preference · Meal Type · Dish Name',example:'Filter Dinner dishes for Keto.',mistakes:'Confusing Dietary Preference with Diet.',work:'Prepare a vegetarian dinner menu for a selected day.',
  demo:{sheet:'Menu',formula:'=COUNTIF(Menu!E2:E127,"Dinner")',explain:'Count Dinner entries in the supplied menu.'},exercises:[
  X('guided','Count breakfast dishes','Menu','In {cell}, count Menu rows where Meal Type is Breakfast.','=COUNTIF(Menu!E2:E127,"Breakfast")','Meal Type is column E.','Counts breakfast dishes.'),
  X('indep','Count Keto dishes','Menu','In {cell}, count Menu rows with Diet = Keto.','=COUNTIF(Menu!C2:C127,"Keto")','Diet is column C.','Counts Keto menu entries.'),
  X('work','Count vegetarian lunch dishes','Menu','In {cell}, count Vegetarian Lunch dishes.','=COUNTIFS(Menu!D2:D127,"Vegetarian",Menu!E2:E127,"Lunch")','Use COUNTIFS with Dietary Preference and Meal Type.','Counts menu items matching both conditions.')]},
 {id:'m2t12',level:3,title:'Customer Summary and Quality Checks',concept:'Summary formulas turn customer, meal and menu tables into a quick operational snapshot.',purpose:'Check active customers, dietary groups, meal slots and nutrition plans.',how:'Use COUNTA, COUNTIF, COUNTIFS, AVERAGE and SUMIF against the source sheets.',syntax:'=COUNTIF(range,criteria) · =COUNTIFS(range1,criteria1,range2,criteria2)',example:'Count Active customers with diet Keto.',mistakes:'Using the wrong criteria field or forgetting that V/NV is separate from PF/CS/Keto.',work:'Build a compact weekly customer and meal report.',
  demo:{sheet:'Summary',formula:"=COUNTIF('Customer Master'!B2:B13,\"Active\")",explain:'Count active customers.'},exercises:[
  X('guided','Count active customers','Summary','In {cell}, count Active customers.',"=COUNTIF('Customer Master'!B2:B13,\"Active\")",'Status is column B.','Counts Active status values.'),
  X('indep','Count active Keto customers','Summary','In {cell}, count customers who are Active and follow Keto.',"=COUNTIFS('Customer Master'!B2:B13,\"Active\",'Customer Master'!K2:K13,\"Keto\")",'Use COUNTIFS with Status and Diet.','Combines two customer conditions.'),
  X('work','Average CAT for active customers','Summary','In {cell}, calculate average CAT for Active customers.',"=AVERAGEIF('Customer Master'!B2:B13,\"Active\",'Customer Master'!L2:L13)",'Use AVERAGEIF with Status and CAT.','Shows average portion category for active clients.')]}
];

// Place every demonstration and exercise answer on its own sheet's practice area.
const M2_ITEMS = MODULE2_TOPICS.flatMap((t,ti)=>[
 ...(t.demo.sheet&&!t.demo.action?[{key:`${t.id}-demo`,sheet:t.demo.sheet,label:`T${ti+1} demo`,fill:!!t.demo.fill}]:[]),
 ...t.exercises.filter(e=>!e.action&&!e.inTable).map(e=>({key:`${t.id}-${e.kind}`,sheet:e.sheet,label:`T${ti+1} ${{guided:'guided',indep:'independent',work:'workplace'}[e.kind]}`,fill:!!e.fillCol}))
]);
const M2_LAYOUT = layoutPractice(M2_ITEMS);
for (const t of MODULE2_TOPICS) {
 if (t.demo.sheet && !t.demo.action || t.demo.fill) {
  const p = M2_LAYOUT[`${t.id}-demo`];
  t.demo.cell = p.cell; t.demo.target = [p.sheet,p.row,p.col];
  if (t.demo.fill) {t.demo.action = 'fillDownDemo'; t.demo.endRow = t.demo.fillTo + 1;}
 }
 for (const e of t.exercises) {
  e.id = `${t.id}-${e.kind}`;
  if (e.action) continue;
  const pos = e.inTable ?? M2_LAYOUT[e.id];
  e.target = [e.sheet,pos.row,pos.col];
  e.cell = `${colLetter(pos.col)}${pos.row+1}`;
  e.task = e.task.replace('{cell}',`${e.sheet}!${e.cell}`);
 }
}
export const MODULE2_EXERCISES = MODULE2_TOPICS.flatMap(t=>t.exercises);
