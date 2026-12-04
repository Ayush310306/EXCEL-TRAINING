// Shared keyboard dispatcher for all three spreadsheet learning modules.
// Shortcuts are handled only while the spreadsheet grid has focus.
export function handleSpreadsheetKeyDown(event, actions = {}) {
  const target = event.target;
  if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName))) return;

  const key = String(event.key || '').toLowerCase();
  const code = String(event.code || '');
  const mod = event.ctrlKey || event.metaKey;
  const run = (fn, ...args) => {
    if (typeof fn !== 'function') return false;
    event.preventDefault();
    event.stopPropagation();
    fn(...args);
    return true;
  };

  // Selection shortcuts
  if (mod && event.shiftKey && key === ' ') return run(actions.selectAll);
  if (mod && key === ' ') return run(actions.selectColumn);
  if (event.shiftKey && key === ' ') return run(actions.selectRow);

  // Browser-safe application shortcuts (Ctrl+T is intentionally not used).
  if (event.altKey && event.shiftKey && key === 't') return run(actions.createTable);
  if (event.altKey && event.shiftKey && key === 'i') return run(actions.insertRow);
  if (event.altKey && event.shiftKey && key === 'd') return run(actions.deleteRow);
  if (event.altKey && key === 'arrowdown') return run(actions.filterDropdown);

  if (mod) {
    if (event.shiftKey && key === 'arrowdown') return run(actions.selectEdge, 'down');
    if (event.shiftKey && key === 'arrowup') return run(actions.selectEdge, 'up');
    if (event.shiftKey && key === 'arrowleft') return run(actions.selectEdge, 'left');
    if (event.shiftKey && key === 'arrowright') return run(actions.selectEdge, 'right');
    if (key === 'arrowdown') return run(actions.moveToEdge, 'down');
    if (key === 'arrowup') return run(actions.moveToEdge, 'up');
    if (key === 'arrowleft') return run(actions.moveToEdge, 'left');
    if (key === 'arrowright') return run(actions.moveToEdge, 'right');
    if (key === 'c') return run(actions.copy);
    if (key === 'x') return run(actions.cut);
    if (key === 'v') return run(actions.paste);
    if (key === 'z') return run(actions.undo);
    if (key === 'y') return run(actions.redo);
    if (key === 'f') return run(actions.find);
    if (event.shiftKey && key === 'l') return run(actions.toggleFilter);
    if (key === 'pageup') return run(actions.switchSheet, -1);
    if (key === 'pagedown') return run(actions.switchSheet, 1);
    if (key === 'home') return run(actions.goFirst);
    if (key === 'end') return run(actions.goLast);
    if (key === 'd' && !event.shiftKey) return run(actions.fillDown);
    if (key === 'r' && !event.shiftKey) return run(actions.fillRight);
    if (key === ';' || code === 'Semicolon') return run(event.shiftKey ? actions.insertTime : actions.insertDate);
    if (key === '=' || key === '+' || code === 'NumpadAdd') return run(actions.insert);
    if (key === '-' || code === 'Minus' || code === 'NumpadSubtract') return run(actions.delete);
  }

  if (key === 'f4') return run(actions.toggleReference);
  if (key === 'home') return run(actions.rowStart);
  if (key === 'end') return run(actions.rowEnd);
  if (key === 'pageup') return run(actions.pageMove, -1);
  if (key === 'pagedown') return run(actions.pageMove, 1);
  if (key === 'arrowdown') return run(actions.move, 1, 0, event.shiftKey);
  if (key === 'arrowup') return run(actions.move, -1, 0, event.shiftKey);
  if (key === 'arrowleft') return run(actions.move, 0, -1, event.shiftKey);
  if (key === 'arrowright') return run(actions.move, 0, 1, event.shiftKey);
  if (key === 'tab') return run(actions.move, 0, event.shiftKey ? -1 : 1, false);
  if (key === 'enter') return run(actions.move, event.shiftKey ? -1 : 1, 0, false);
  if (key === 'delete' || key === 'backspace') return run(actions.clear);
  if (key === 'f2') return run(actions.edit);
  if (key === 'escape') return run(actions.cancel);
  if (!mod && !event.altKey && key.length === 1) return run(actions.startTyping, event.key);
}
