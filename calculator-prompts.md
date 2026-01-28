## 1) Rules (Instructions for AI)

### General rules
1. Work only with these files unless explicitly requested otherwise:
   - `index.html`
   - `styles.css`
   - `app.js`
2. Keep the app framework-free (vanilla HTML/CSS/JS). No external libraries.
3. Keep the code readable and commented (small functions, meaningful names).
4. Do not break existing functionality. If a change is risky, explain the risk and propose a safe approach.
5. Always consider edge cases:
   - multiple dots in one number
   - operator chaining
   - division by zero
   - backspace behavior
   - clear/reset behavior
6. Preserve accessibility:
   - buttons must be reachable by keyboard
   - visible focus state
   - aria-labels for non-text buttons (C, backspace, =)
7. Support keyboard input:
   - digits 0–9
   - operators + - * /
   - Enter (=), Backspace, Escape (clear)
8. When you propose changes, provide:
   - what files to change
   - the exact code patches (or full file if simpler)
   - a short manual test checklist

### UI rules
1. UI must be responsive (works on mobile width).
2. Buttons should have hover/active states and clear spacing.
3. Display must show the current value and optionally a smaller “expression” line.

### Output rules
1. Return code in separate sections for each file:
   - `index.html`
   - `styles.css`
   - `app.js`
2. If only one file changes, output only that file.

---

## 2) Commands / Prompts

### A) Generate initial app (baseline)
**Prompt:**
Create a simple calculator web app using vanilla HTML/CSS/JS.

Requirements:
- UI: display + buttons 0-9, +, -, *, /, ., C, backspace, =
- Keyboard support (digits, operators, Enter, Backspace, Escape)
- Prevent invalid states (e.g., multiple dots in one number)
- Handle division by zero with a clear error message
- Produce three files: index.html, styles.css, app.js
- Keep code clean and commented

### B) Refactor code for clarity (no behavior changes)
**Prompt:**
Refactor `app.js` for readability and maintainability without changing behavior.
- Split logic into small functions (input handling, evaluation, rendering)
- Remove duplication
- Add brief comments
Return only the updated `app.js`.

### C) Add a history panel (last 10 calculations)
**Prompt:**
Add a calculation history panel to the calculator.
Requirements:
- Store and display last 10 expressions like "12 + 3 = 15"
- Clicking a history item should restore the result into the display
- Keep keyboard support working
Update HTML/CSS/JS as needed.

### D) Add percentage button (%)
**Prompt:**
Add a % button.
Behavior:
- If user enters "50%" it becomes 0.5
- If user enters "200 + 10%" treat 10% as 0.10 and apply as a number (basic behavior)
Explain any limitations.
Update the necessary files.

### E) Improve UI/UX (keep layout)
**Prompt:**
Improve the calculator UI in `styles.css`:
- better spacing and alignment
- hover/active states
- accessible focus styles
- responsive layout for small screens
Do not change the HTML structure.

### F) Debug: fix a specific issue
**Prompt template:**
I have a bug in the calculator.

Steps to reproduce:
1) ...
2) ...
Expected:
...
Actual:
...

Here is my current `app.js`:

### G) Add tests (simple manual test checklist)
**Prompt:**
Create a manual test checklist for this calculator.
Include at least 15 test cases covering:
- basic operations
- decimals
- chaining operations
- backspace
- clear
- keyboard input
- division by zero
Return as a markdown checklist.

### H) Add “Copy result” button
**Prompt:**
Add a "Copy" button near the display.
- Copies current display value to clipboard
- Shows small "Copied!" feedback for 1 second
- Must work without external libraries
Update the necessary files.

### I) Make it PWA-lite (optional)
**Prompt:**
Make this calculator a very simple PWA:
- add manifest.json
- add a basic service worker for offline caching
- update index.html
Explain how to test it locally.
