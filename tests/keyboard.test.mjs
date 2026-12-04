import assert from 'node:assert/strict';
import {handleSpreadsheetKeyDown} from '../src/keyboard.js';

function fire(key, props = {}) {
  const calls = [];
  const event = {
    key, code: '', target: {tagName: 'DIV', isContentEditable: false},
    ctrlKey: false, metaKey: false, shiftKey: false, altKey: false,
    prevented: false, stopped: false,
    preventDefault(){this.prevented=true}, stopPropagation(){this.stopped=true},
    ...props
  };
  const names = ['move','moveToEdge','selectRow','selectColumn','selectAll','selectEdge','copy','cut','paste','clear','undo','redo','find','toggleFilter','createTable','insert','delete','edit','startTyping','cancel','fillDown','fillRight','rowStart','rowEnd','pageMove','insertDate','insertTime','toggleReference','filterDropdown','insertRow','deleteRow','switchSheet'];
  const actions = Object.fromEntries(names.map(name=>[name,(...args)=>calls.push([name,...args])]));
  handleSpreadsheetKeyDown(event, actions);
  return {calls,event};
}
let x=fire('ArrowRight');
assert.deepEqual(x.calls,[['move',0,1,false]]);
assert.equal(x.event.prevented,true);
x=fire(' ',{ctrlKey:true}); assert.deepEqual(x.calls,[['selectColumn']]);
x=fire(' ',{shiftKey:true}); assert.deepEqual(x.calls,[['selectRow']]);
x=fire(' ',{ctrlKey:true,shiftKey:true}); assert.deepEqual(x.calls,[['selectAll']]);
x=fire('c',{ctrlKey:true}); assert.deepEqual(x.calls,[['copy']]);
x=fire('ArrowDown',{ctrlKey:true,shiftKey:true}); assert.deepEqual(x.calls,[['selectEdge','down']]);
x=fire('=',{ctrlKey:true}); assert.deepEqual(x.calls,[['insert']]);
x=fire('-', {ctrlKey:true, code:'NumpadSubtract'}); assert.deepEqual(x.calls,[['delete']]);
x=fire('d',{ctrlKey:true}); assert.deepEqual(x.calls,[['fillDown']]);
x=fire('r',{ctrlKey:true}); assert.deepEqual(x.calls,[['fillRight']]);
x=fire(';',{ctrlKey:true}); assert.deepEqual(x.calls,[['insertDate']]);
x=fire(';',{ctrlKey:true,shiftKey:true,code:'Semicolon'}); assert.deepEqual(x.calls,[['insertTime']]);
x=fire('t',{altKey:true,shiftKey:true}); assert.deepEqual(x.calls,[['createTable']]);
x=fire('t',{ctrlKey:true}); assert.deepEqual(x.calls,[]); // Do not steal the browser's new-tab shortcut.
x=fire('i',{altKey:true,shiftKey:true}); assert.deepEqual(x.calls,[['insertRow']]);
x=fire('d',{altKey:true,shiftKey:true}); assert.deepEqual(x.calls,[['deleteRow']]);
x=fire('ArrowDown',{altKey:true}); assert.deepEqual(x.calls,[['filterDropdown']]);
x=fire('Home'); assert.deepEqual(x.calls,[['rowStart']]);
x=fire('PageDown'); assert.deepEqual(x.calls,[['pageMove',1]]);
x=fire('a'); assert.deepEqual(x.calls,[['startTyping','a']]);
x=fire('c',{ctrlKey:true,target:{tagName:'INPUT',isContentEditable:false}}); assert.deepEqual(x.calls,[]); assert.equal(x.event.prevented,false);
console.log('Keyboard shortcut dispatcher checks passed.');
