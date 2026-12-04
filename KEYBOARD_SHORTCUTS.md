# Spreadsheet keyboard controls

Keyboard controls are active after clicking inside a spreadsheet grid. They use the existing React handlers and local spreadsheet state; no backend or external API is used. Inputs, textareas, dropdowns and buttons retain their normal keyboard behavior.

| Shortcut | Operation | Why use it | Result in this trainer |
|---|---|---|---|
| Arrow keys | Move active cell | Navigate without the mouse | Active cell moves one cell |
| Shift + Arrow | Extend selection | Select a range | Selection expands in that direction |
| Tab / Shift + Tab | Move right / left | Move across columns | Active cell changes column |
| Enter / Shift + Enter | Move down / up | Move through records | Active cell changes row |
| Home / End | First / last column in active row | Navigate wide rows | Active cell moves to row edge |
| Page Up / Page Down | Move about 10 rows | Navigate longer data lists | Active cell moves up / down by 10 rows |
| Ctrl + Arrow | Jump to data edge | Skip through contiguous data | Active cell jumps to the data boundary |
| Ctrl + Home / End | First / last used cell | Jump across the worksheet | Active cell moves to the used-range boundary |
| Ctrl + Page Up / Page Down | Previous / next worksheet | Switch sheets quickly | Active worksheet changes |
| Ctrl + Shift + Arrow | Extend selection to data edge | Select a contiguous block | Selection expands to the edge |
| Ctrl + Space | Select active column | Work with a whole column | Column range is selected |
| Ctrl + Shift + Space | Select worksheet range | Select the working grid | Grid range is selected |
| Shift + Space | Select active row | Work with a whole row | Row range is selected |
| Ctrl + C / X / V | Copy / cut / paste | Move data efficiently | Internal app clipboard updates cells |
| Delete / Backspace | Clear selected contents | Remove values without deleting structure | Selected cell contents are cleared |
| F2 | Edit active cell | Modify a value or formula | Cell editor / formula bar opens |
| F4 while editing a formula | Cycle relative / absolute reference | Lock a row or column in formulas | First cell reference cycles through A1, $A$1, A$1 and $A1 |
| Ctrl + D | Fill selected range down | Repeat the first row through lower rows | Selected cells below receive the top-row value/formula |
| Ctrl + R | Fill selected range right | Repeat the first column across | Selected cells to the right receive the first-column value/formula |
| Ctrl + ; | Insert current date | Timestamp a record | Active cell receives today's date |
| Ctrl + Shift + ; | Insert current time | Record a time quickly | Active cell receives local current time |
| Alt + Down | Focus filter/search control (Module 3) | Reach filtering quickly | Module 3 search/filter input receives focus |
| Ctrl + F | Find (Module 3) | Locate records | Search input receives focus |
| Ctrl + Z / Ctrl + Y | Undo / redo | Recover or restore a change | Reverses / reapplies supported workbook changes |
| Ctrl + Shift + L | Toggle filter (Module 3) | Show or hide filter control | Filter control toggles |
| Alt + Shift + T | Create table (Module 3) | Avoid browser-reserved Ctrl + T | Excel-style table state is enabled |
| Alt + Shift + I | Insert row | Add a record quickly | Blank row is inserted below active row |
| Alt + Shift + D | Delete row | Remove a record quickly | Active row is deleted (Module 3 learner data / local sheet row) |
| Ctrl + + | Insert row, or column if a whole column is selected | Expand the worksheet | A row or column is inserted |
| Ctrl + - | Delete row, or eligible column if a whole column is selected | Remove worksheet structure | A row or eligible column is deleted |
| Esc | Cancel editing / selection | Exit an unfinished action | Active edit or range selection is cancelled |

## Notes and limitations

- Ctrl + T is intentionally not intercepted because browsers reserve it for opening a new tab. Use Alt + Shift + T in Module 3.
- Ctrl + C / X / V use the application's internal clipboard, not the operating system clipboard.
- Module 3 protects original business columns from deletion; learner-added columns can be deleted.
- Module 3's Fill Down / Fill Right repeat the first row / column values in the selected range. HyperFormula modules use the spreadsheet engine's copy/paste behavior.
- Some shortcuts vary by Excel version, keyboard layout and operating system. On macOS, many Ctrl shortcuts use Command instead.
