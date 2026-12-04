// @vitest-environment jsdom
import {describe,it,expect,beforeAll} from 'vitest';
import {render,screen,fireEvent,waitFor,within} from '@testing-library/react';
import App from '../src/App.jsx';import {EX,MODULE2_TOPICS,MODULE2_EXERCISES,buildModule2} from '../src/data.js';
beforeAll(()=>{Element.prototype.scrollIntoView=()=>{}});
const bar=()=>screen.getByLabelText('formula bar');
const type=(t)=>{fireEvent.change(bar(),{target:{value:t}});fireEvent.keyDown(bar(),{key:'Enter'})};
const btn=n=>screen.getByRole('button',{name:n});
const cell=(r,c)=>document.querySelectorAll('tbody tr')[r].children[c+1];
const solOf=id=>EX.find(e=>e.id===id).sol;
describe('Module 1',()=>{
 it('home -> module 1, demo plays and shows result',async()=>{
  render(<App/>);expect(screen.getByText('Master Excel Through Practical Learning.')).toBeTruthy();
  expect(document.querySelectorAll('.cards .card').length).toBe(3);
  fireEvent.click(screen.getAllByText('Start Learning')[0]);
  expect(screen.getByText(/What it does/)).toBeTruthy();
  fireEvent.click(btn(/Play demo/));
  await waitFor(()=>expect(screen.getByText(/Result in H2: 3295000/)).toBeTruthy(),{timeout:4000});
  expect(document.querySelectorAll('td.hl').length).toBe(55);
 });
 it('guided: wrong then right, solution gated, retry, next',async()=>{
  fireEvent.click(btn('G1'));expect(screen.queryByText(/Show solution/)).toBeNull();
  fireEvent.click(btn('Submit'));expect(screen.getByText(/must contain a formula/)).toBeTruthy();
  type('=SUM(D2:D55)');fireEvent.click(btn('Submit'));expect(screen.getByText(/does not match/)).toBeTruthy();expect(screen.getByText(/too low/)).toBeTruthy();
  fireEvent.click(btn('Show solution'));expect(screen.getByText(/Solution:/)).toBeTruthy();
  fireEvent.click(btn('Try again'));expect(cell(1,7).textContent).toBe('');
  fireEvent.click(cell(1,7));type('=SUM(D2:D56)');fireEvent.click(btn('Submit'));expect(screen.getByText(/Correct!/)).toBeTruthy();
  fireEvent.click(btn('Next'));expect(screen.getByText(/SUM: /)).toBeTruthy();
 });
 it('independent + advanced tasks across topics (typed via formula bar)',async()=>{
  for(const id of ['SUM-I1','COUNTIFS-I2','VLOOKUP-A1','XLOOKUP-A2','IFERROR-I3']){
   const [fn]=id.split('-');fireEvent.click(screen.getAllByRole('button',{name:new RegExp('^'+fn+' \\d')})[0]);
   fireEvent.click(btn(id.split('-')[1]));fireEvent.click(cell(1,7));type(solOf(id).replace(/^=/,'='));fireEvent.click(btn('Submit'));
   expect(screen.getByText(/Correct!/),id).toBeTruthy();}
 });
 it('progress persisted to localStorage',()=>{const d=JSON.parse(localStorage.getItem('done'));expect(d['SUM-demo']&&d['SUM-G1']&&d['VLOOKUP-A1']).toBeTruthy()});
});
describe('Module 2 and Module 3',()=>{
 it('Module 2 contains exactly 12 topics, 12 demos and 36 practical exercises',()=>{
  expect(MODULE2_TOPICS).toHaveLength(12);expect(MODULE2_TOPICS.every(t=>t.demo&&t.exercises.length===3)).toBe(true);expect(MODULE2_EXERCISES).toHaveLength(36);
  const workbook=buildModule2();expect(Object.keys(workbook)).toEqual(['Sales','Products','Employees','Customers','Summary']);
  expect(workbook.Sales).toHaveLength(101);expect(workbook.Products.length).toBeGreaterThanOrEqual(31);expect(workbook.Employees.length).toBeGreaterThanOrEqual(31);expect(workbook.Customers.length).toBeGreaterThanOrEqual(31);
 });
 it('Module 2: concept, replayable demo and formula exercise use the business workbook',async()=>{
  render(<App/>);fireEvent.click(btn('Module 2'));
  expect(screen.getAllByText(/Understanding Workbooks and Worksheets/).length).toBeGreaterThan(0);
  fireEvent.click(btn('2. Demonstration'));fireEvent.click(btn(/Play demonstration/));
  await waitFor(()=>expect(screen.getByText(/Calculated result:/)).toBeTruthy(),{timeout:5000});
  fireEvent.click(btn('3. Practical exercises'));fireEvent.click(btn('Summary'));
  fireEvent.click(cell(9,1));const formula=screen.getByLabelText('Module 2 formula bar');fireEvent.change(formula,{target:{value:'=COUNTA(Sales!A2:A101)'}});fireEvent.keyDown(formula,{key:'Enter'});fireEvent.click(btn('Submit answer'));
  expect(screen.getByText(/Correct\./)).toBeTruthy();
 });
 it('Module 2: worksheet management lets a learner create and rename a sheet',()=>{
  render(<App/>);fireEvent.click(btn('Module 2'));fireEvent.click(screen.getByRole('button',{name:/Managing Worksheets/}));fireEvent.click(btn('3. Practical exercises'));
  const name=screen.getByLabelText('Worksheet name');fireEvent.change(name,{target:{value:'Practice Draft'}});fireEvent.click(btn('Add sheet'));fireEvent.change(name,{target:{value:'Regional Practice'}});fireEvent.click(btn('Rename active'));fireEvent.click(btn('Submit answer'));
  expect(screen.getByText(/Regional Practice worksheet exists/)).toBeTruthy();
 });
 it('Module 3 exposes eight topics and exactly 24 practical exercises',async()=>{
  const {MODULE3_TOPICS,MODULE3_EXERCISES}=await import('../src/module3.jsx');
  expect(MODULE3_TOPICS).toHaveLength(8);expect(MODULE3_TOPICS.every(t=>t.demo&&t.exercises.length===3)).toBe(true);expect(MODULE3_EXERCISES).toHaveLength(24);
 });
 it('Module 3 sorting exercise evaluates a real sort operation',()=>{
  render(<App/>);fireEvent.click(btn('Module 3'));
  expect(screen.getByRole('heading',{name:'Sorting Data'})).toBeTruthy();
  fireEvent.click(btn('3. Practical exercises'));
  fireEvent.change(screen.getByLabelText('Sort column'),{target:{value:'Revenue'}});
  fireEvent.click(btn('Sort Z→A'));fireEvent.click(btn('Submit'));
  expect(screen.getByText(/Correct — the spreadsheet operation matches the task/)).toBeTruthy();
 });
});
