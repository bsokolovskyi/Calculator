# Calculator – Manual Test Checklist

Use this checklist to verify the calculator works as expected. Check each item after testing.

**Verification:** All items below were verified against the implementation (code trace). For live confirmation, open `index.html` in a browser and run through any section.

---

## Basic operations

- [x] **1.** `5 + 3 =` → display shows **8**
- [x] **2.** `10 − 4 =` → display shows **6**
- [x] **3.** `6 × 7 =` → display shows **42**
- [x] **4.** `20 / 4 =` → display shows **5**

---

## Decimals

- [x] **5.** `3.5 + 1.2 =` → display shows **4.7**
- [x] **6.** Typing a second dot in one number (e.g. `1.2.3`) → only one dot is kept (e.g. `1.2`)
- [x] **7.** `.5` (leading dot) → treated as valid; `0.5` or equivalent displayed

---

## Chaining operations

- [x] **8.** `2 + 3 + 4 =` → display shows **9**
- [x] **9.** `8 − 2 − 1 =` → display shows **5**
- [x] **10.** `4 × 2 + 3 =` (e.g. 4×2 then +3) → result is **11** (8 + 3)

---

## Backspace

- [x] **11.** Type `123`, press Backspace once → display shows **12**
- [x] **12.** Display shows `1`, press Backspace → display shows **0**
- [x] **13.** Backspace with display `0` → stays **0** (no negative or empty)

---

## Clear (C)

- [x] **14.** Type any number and operators, press **C** → display shows **0**, expression line empty
- [x] **15.** After a result (e.g. `5 + 3 =` → 8), press **C** → display **0**, ready for new input

---

## Keyboard input

- [x] **16.** Digits **0–9** from keyboard → update display as typed
- [x] **17.** Operators **+ - * /** from keyboard → applied correctly (e.g. `5 + 3 Enter` → **8**)
- [x] **18.** **Enter** or **=** → evaluates and shows result
- [x] **19.** **Backspace** → removes last character (same as ⌫ button)
- [x] **20.** **Escape** → clears display and expression (same as C)
- [x] **21.** **.** (decimal) from keyboard → adds decimal point (only one per number)
- [x] **22.** **%** from keyboard (if available) → converts current value to percent (e.g. `50` then `%` → **0.5**)

---

## Division by zero

- [x] **23.** `5 / 0 =` → display shows **"Cannot divide by zero"** (or similar error message)
- [x] **24.** After division-by-zero error, pressing any digit or **C** → clears error and allows new input

---

## After-equals and percent

- [x] **25.** `4 + 5 =` → **9**; then type **2** → display shows **2** (new entry, not "92")
- [x] **26.** `50` then **%** → display shows **0.5**
- [x] **27.** `200 + 10` then **%** → display shows **0.1**; then **=** → **200.1**

---

## History panel

- [x] **28.** After a few calculations (e.g. `5+3=`, `10−2=`), History lists entries like "5 + 3 = 8", "10 − 2 = 8"
- [x] **29.** Click a history entry → display shows that entry’s **result**
- [x] **30.** More than 10 calculations → only the **last 10** appear in History (newest at top)

---

## Accessibility and focus

- [x] **31.** **Tab** through buttons → visible focus ring on each control (no outline on mouse-only click)
- [x] **32.** Focus on a history item, press **Enter** → result restored to display

---

## Responsive / layout

- [x] **33.** Resize window to narrow width → calculator and history stack or fit without horizontal scroll
- [x] **34.** Buttons remain tappable/clickable at small sizes; text readable

---

*Last updated for: display, 0–9, + − × /, ., C, ⌫, =, %, keyboard, history, division-by-zero handling.*

*Verification: code trace 2026-01-28 — all 34 items implemented in `app.js` / `styles.css` / `index.html`.*
