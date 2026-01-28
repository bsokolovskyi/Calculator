# Spec: Clear History Button

**Feature:** Clear History button for calculation history  
**App:** Vanilla HTML/CSS/JS calculator  
**Files:** `index.html`, `styles.css`, `app.js`  
**Status:** Draft

---

## 1. Feature overview

Add a **Clear History** control in the calculator’s history panel that removes all stored calculation entries in one action. After clearing, the history list shows the empty state (e.g. “No calculations yet”) and new calculations can add entries again as before. The calculator display and current state are unchanged when history is cleared.

---

## 2. User story

**As a** user of the calculator,  
**I want to** clear all entries in the calculation history with one action,  
**So that** I can start with an empty history without refreshing the page or losing my current display value.

---

## 3. Business rules

- **BR-1:** Clearing history removes every entry from the history list (in-memory and in the UI). The list is empty after the action.
- **BR-2:** Clearing history does **not** change the calculator display value, expression line, pending operator, or error state. Only the history list is affected.
- **BR-3:** After clearing, new calculations (pressing `=` after a valid expression) add new entries to history as they do today (newest first, up to the existing max N).
- **BR-4:** The Clear History control is available whenever the history panel is visible. It may be disabled or visually de-emphasized when the list is already empty (see acceptance criteria).
- **BR-5:** The action is immediate and irreversible within the session (no “undo clear history”).

---

## 4. Edge cases

- **Empty history:** When there are zero entries, clicking Clear History (or activating the control) should be a no-op: list stays empty, empty-state message remains, no errors.
- **Single entry:** One entry is removed; list shows empty state.
- **Full history (N entries):** All N entries are removed; list shows empty state.
- **After clear, then new calculation:** User performs a new calculation and presses `=`; one new entry appears in history (first entry after clear).
- **Focus:** After clearing, focus should remain on the Clear History control (or move to a sensible alternative, e.g. history heading or first focusable element in the panel) so keyboard users are not left without a focus target.
- **Rapid double-click:** Double-click or double-activation should not cause errors; second click simply clears an already-empty list (no-op).

---

## 5. Accessibility requirements

- **AC-1:** The Clear History control is focusable (e.g. a `<button>` or equivalent) and reachable via Tab.
- **AC-2:** The control has a visible focus indicator (e.g. outline) consistent with existing buttons (e.g. `:focus-visible`).
- **AC-3:** The control has an accessible name: `aria-label="Clear history"` (or equivalent) so screen readers announce its purpose. If the control shows only an icon, the accessible name is required.
- **AC-4:** The control is activatable with Enter and Space (default button behavior).
- **AC-5:** When history is empty, the control’s state may be communicated (e.g. `aria-disabled="true"` when empty, or `aria-live` announcement “History cleared” after clear). Any dynamic text must be exposed to assistive tech.
- **AC-6:** The history list’s `aria-live="polite"` region should still announce when the list becomes empty (e.g. after clear) or when the empty-state message is shown, so users who rely on announcements understand the change.

---

## 6. Acceptance criteria

- [ ] A Clear History control exists in the history panel (e.g. next to the “History” heading or above/below the list).
- [ ] Clicking (or activating) the control removes all entries from the history list immediately.
- [ ] After clear, the history list shows the same empty state as on initial load (e.g. “No calculations yet”).
- [ ] The calculator display value, expression line, and current state (pending op, error) are unchanged after clear.
- [ ] New calculations after clear add new history entries as before (newest first, up to N entries).
- [ ] When the list is already empty, activating Clear History does nothing and causes no errors.
- [ ] The control is keyboard-focusable and activatable with Enter and Space.
- [ ] The control has an accessible name (e.g. `aria-label="Clear history"`).
- [ ] The control has a visible focus style consistent with the rest of the app.
- [ ] No external libraries are introduced; implementation remains vanilla HTML/CSS/JS.
- [ ] Existing keyboard support for the calculator (digits, operators, Enter, Backspace, Escape, etc.) is unchanged.

---

## 7. Non-functional constraints

- **No new libraries:** Use only vanilla HTML, CSS, and JavaScript. No frameworks or third-party scripts.
- **Preserve keyboard support:** All existing keyboard behavior (digits, + − × /, Enter, Backspace, Escape, %, etc.) must continue to work as before.
- **Consistency:** Visual and interaction style (e.g. button look, hover/active/focus) should match existing controls (e.g. history items, Copy button) where appropriate.
- **Performance:** Clearing history is a single synchronous update (clear array, re-render list); no need for animation or async work unless specified elsewhere.
- **Files to change:** Only `index.html`, `styles.css`, and `app.js`; no new files required unless agreed.

---

## 8. Out of scope

- Undo “clear history” within the session.
- Selective deletion of single history entries.
- Persistence of history across page reloads (current behavior unchanged).
- Changing the maximum number of history entries (N).

---

*Spec version: 1.0 | Last updated: 2026-01-28*
