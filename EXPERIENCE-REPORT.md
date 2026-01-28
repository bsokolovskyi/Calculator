# Experience Report: Using Cursor for Development

A short, practical report based on using Cursor AI to build a calculator app, define rules and prompts, and perform tasks (refactoring, UI changes, features, testing, Git).

---

## What worked well when using Cursor

- **Structured prompts** – Task-specific prompts (e.g. “Add history panel”, “Refactor for clarity”) with clear requirements led to correct implementations with few follow-up rounds.
- **Project rules (`.cursor/rules/`)** – A baseline rule file (e.g. `calculator-baseline.mdc`) kept the AI aligned with the stack (vanilla HTML/CSS/JS), accessibility, edge cases, and which files to change.
- **Incremental tasks** – Breaking work into small prompts (“Generate app” → “Add history” → “Add %” → “Improve UI”) made it easy to validate each step and fix issues early.
- **Multi-file edits** – Cursor applied changes across `index.html`, `styles.css`, and `app.js` in one go when the task required it.
- **Refactoring without behavior change** – Asking to “refactor for clarity” produced smaller functions, less duplication, and comments while preserving behavior.
- **Manual test checklist** – Defining a checklist (e.g. in `TEST-CHECKLIST.md`) and verifying against the code helped catch gaps and document expected behavior.

---

## What did not work well or was confusing

- **Git push from Cursor’s terminal** – `git push` to GitHub over SSH failed (e.g. “Could not read from remote repository”, signal-pipe errors). It was unclear whether this was a sandbox limit or environment setup.
- **PowerShell in Cursor** – Using `&&` in commands caused “token is not a valid statement separator” errors; switching to `;` was required.
- **Small spec gaps** – The AI sometimes implemented “correct” behavior that didn’t match expectations (e.g. history entry text), so the spec had to be clarified or fixed after the fact.
- **Browser-based testing** – Automated browser testing (e.g. MCP) was not reliably available, so verification was done by code review and manual runs instead of automated UI tests.

---

## Issues encountered during usage

- **History panel not showing the result** – History entries showed only the expression (e.g. “5 + 3 = ”) and not the result (“8”). The result was stored in `data-result` for the click handler but never displayed in the label.
- **Missing space after `=` in history** – Display showed “5 + 3 =8” instead of “5 + 3 = 8”.
- **Git push failing** – Push from Cursor’s integrated terminal failed with SSH/pipe errors; branch rename (`master` → `main`) worked, but push did not.
- **Pull request creation** – Pull requests are created on GitHub, not via Git; the workflow (push `dev`, then open PR in the browser) had to be done outside Cursor.

---

## How these issues were solved or mitigated

- **History result and spacing** – The code was updated to include the result in the displayed text (`btn.textContent = entry.expression + ' ' + entry.result`) so entries show e.g. “5 + 3 = 8”. Spacing was fixed in the same way.
- **Git push** – Pushing was done from an external terminal (PowerShell, CMD, or Git Bash) where SSH and credentials work. The repo was already correctly configured; only the push step was moved outside Cursor.
- **Spec clarity** – Writing clearer prompts and rules (e.g. “display last 10 expressions like ‘12 + 3 = 15’”) reduced ambiguity. After each AI-generated change, a quick manual check and checklist verification caught remaining mismatches.
- **Verification without full automation** – When automated UI tests weren’t available, the manual test checklist plus a code trace (walking through the logic for each case) were used to verify behavior and mark checklist items.

---

*Report based on the calculator app project, rules/prompts in this repo, and the tasks performed during the workshop.*
