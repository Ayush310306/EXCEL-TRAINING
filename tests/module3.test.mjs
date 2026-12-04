import {MODULE3_TOPICS,MODULE3_EXERCISES} from '../src/module3.jsx';
const assert=(ok,msg)=>{if(!ok)throw new Error(msg);console.log('ok',msg)};
assert(MODULE3_TOPICS.length===8,'Module 3 has 8 topics');
assert(MODULE3_TOPICS.every(t=>t.demo&&t.exercises.length===3),'Every topic has one demo and three exercises');
assert(MODULE3_EXERCISES.length===24,'Module 3 has exactly 24 exercises');
assert(new Set(MODULE3_EXERCISES.map(e=>e.id)).size===24,'Exercise IDs are unique');
assert(MODULE3_TOPICS.map(t=>t.title).join('|')==='Sorting Data|Filtering Data|Excel Tables|Cell Formatting|Conditional Formatting|Freeze Panes|Keyboard Shortcuts|PivotTables','Curriculum contains the eight agreed topics');
