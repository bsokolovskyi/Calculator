/**
 * Calculator app – vanilla JS.
 * Input handling, evaluation, and rendering are split into small functions.
 */

// --- State ---
let currentValue = '0';
let expression = '';
let pendingOperator = null;
let pendingOperand = null;
let isError = false;

// --- DOM refs ---
const displayEl = document.getElementById('display');
const expressionEl = document.getElementById('expression');
const historyListEl = document.getElementById('history-list');
const copyBtnEl = document.getElementById('btn-copy');
const clearHistoryBtnEl = document.getElementById('btn-clear-history');

// --- History (last 10 entries: { expression, result }) ---
const HISTORY_MAX = 10;
let history = [];

// --- Rendering ---

/** Format value for display (handles empty, minus-only, and long numbers) */
function formatDisplayValue(val) {
  if (val === '' || val === '-') return '0';
  const num = parseFloat(val);
  if (Number.isNaN(num)) return val;
  if (String(num).length > 12) return num.toExponential(4);
  return val;
}

/** Update display and expression line from state */
function render() {
  if (isError) {
    displayEl.textContent = currentValue;
    displayEl.classList.add('error');
  } else {
    displayEl.textContent = formatDisplayValue(currentValue);
    displayEl.classList.remove('error');
  }
  expressionEl.textContent = expression;
}

// --- Evaluation ---

/** Apply pending operator to pendingOperand and current value. Returns result or null (e.g. division by zero). */
function compute() {
  if (pendingOperator == null || pendingOperand == null) return null;
  const a = parseFloat(pendingOperand);
  const b = parseFloat(currentValue);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  if (pendingOperator === '/' && b === 0) return null;
  switch (pendingOperator) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return a / b;
    default: return null;
  }
}

/** Run compute(); on division by zero set error and return null, else return result. */
function tryCompute() {
  const result = compute();
  if (result == null) {
    setError('Cannot divide by zero');
    return null;
  }
  return result;
}

// --- State helpers ---

/** Clear error state: reset all state and re-render. */
function clearAll() {
  currentValue = '0';
  expression = '';
  pendingOperator = null;
  pendingOperand = null;
  isError = false;
  render();
}

/** Set error message and clear pending state. */
function setError(message) {
  isError = true;
  currentValue = message;
  expression = '';
  pendingOperator = null;
  pendingOperand = null;
  render();
}

/** If in error state, clear and return true; else return false. */
function ensureNotError() {
  if (isError) {
    clearAll();
    return true;
  }
  return false;
}

/** True when we just showed a result (no pending op, but expression set, e.g. after =). */
function isResultState() {
  return pendingOperator === null && pendingOperand === null && expression !== '';
}

/** Start a new entry after result; set expression empty and currentValue, then render. */
function startNewEntryAfterResult(value) {
  expression = '';
  currentValue = value;
  render();
}

/** Normalize current value for use in expressions (treat '' or '-' as '0'). */
function getCurrentValueForOp() {
  return currentValue === '' || currentValue === '-' ? '0' : currentValue;
}

// --- Input handling ---

function inputDigit(digit) {
  if (ensureNotError()) return;
  if (isResultState()) {
    startNewEntryAfterResult(digit === '0' ? '0' : digit);
    return;
  }
  if (digit === '0' && currentValue === '0') return;
  if (digit !== '0' && currentValue === '0') {
    currentValue = digit;
  } else {
    currentValue += digit;
  }
  render();
}

function inputDot() {
  if (ensureNotError()) return;
  if (isResultState()) {
    startNewEntryAfterResult('0.');
    return;
  }
  if (currentValue.includes('.')) return;
  if (currentValue === '' || currentValue === '-') currentValue = '0';
  currentValue += '.';
  render();
}

function inputOperator(op) {
  if (ensureNotError()) return;
  const val = getCurrentValueForOp();
  if (pendingOperator != null && pendingOperand != null) {
    const result = tryCompute();
    if (result == null) return;
    currentValue = String(result);
    expression = `${result} ${op} `;
    pendingOperand = result;
  } else {
    expression = `${val} ${op} `;
    pendingOperand = parseFloat(val);
  }
  pendingOperator = op;
  currentValue = '0';
  render();
}

function inputEquals() {
  if (ensureNotError()) return;
  if (pendingOperator == null || pendingOperand == null) return;
  const result = tryCompute();
  if (result == null) return;
  expression = `${pendingOperand} ${pendingOperator} ${currentValue} =`;
  addToHistory(expression, String(result));
  currentValue = String(result);
  pendingOperator = null;
  pendingOperand = null;
  render();
}

function inputBackspace() {
  if (ensureNotError()) return;
  if (currentValue.length <= 1) {
    currentValue = '0';
  } else {
    currentValue = currentValue.slice(0, -1);
  }
  render();
}

/** Convert current value to percent (÷ 100). Standalone "50%" → 0.5; "200 + 10%" treats 10% as 0.10. */
function inputPercent() {
  if (ensureNotError()) return;
  const val = isResultState() ? currentValue : getCurrentValueForOp();
  const num = parseFloat(val);
  if (Number.isNaN(num)) {
    currentValue = '0';
  } else {
    currentValue = String(num / 100);
  }
  if (isResultState()) expression = '';
  render();
}

// --- History ---

/** Add an entry to history (newest first), keep at most HISTORY_MAX. */
function addToHistory(expr, result) {
  history.unshift({ expression: expr, result });
  history = history.slice(0, HISTORY_MAX);
  renderHistory();
}

/** Rebuild the history list in the DOM; each item click restores its result to the display. Updates Clear History button disabled state. */
function renderHistory() {
  historyListEl.innerHTML = '';
  if (history.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'history-empty';
    empty.textContent = 'No calculations yet';
    historyListEl.appendChild(empty);
  } else {
    history.forEach((entry) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'history-item';
      btn.setAttribute('data-result', entry.result);
      btn.textContent = entry.expression + ' ' + entry.result;
      btn.setAttribute('aria-label', `Restore result ${entry.result}`);
      li.appendChild(btn);
      historyListEl.appendChild(li);
    });
  }
  clearHistoryBtnEl.disabled = history.length === 0;
  clearHistoryBtnEl.setAttribute('aria-disabled', String(history.length === 0));
}

/** Clear all history entries. Does not change display, expression, or calculator state. */
function clearHistory() {
  if (history.length === 0) return;
  history = [];
  renderHistory();
}

/** Restore display to the given result (used when a history item is clicked). */
function restoreFromHistory(result) {
  if (isError) clearAll();
  expression = '';
  pendingOperator = null;
  pendingOperand = null;
  isError = false;
  currentValue = result;
  render();
}

/** Copy current display value to clipboard; show "Copied!" for 1 second. */
function copyResult() {
  const text = isError ? currentValue : formatDisplayValue(currentValue);

  function resetCopyButton() {
    copyBtnEl.textContent = 'Copy';
    copyBtnEl.setAttribute('aria-label', 'Copy result to clipboard');
    copyBtnEl.classList.remove('copied');
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      copyBtnEl.textContent = 'Copied!';
      copyBtnEl.setAttribute('aria-label', 'Copied to clipboard');
      copyBtnEl.classList.add('copied');
      clearTimeout(copyBtnEl._copyTimeout);
      copyBtnEl._copyTimeout = setTimeout(resetCopyButton, 1000);
    }).catch(() => {
      copyBtnEl.textContent = 'Error';
      copyBtnEl.setAttribute('aria-label', 'Copy failed');
      clearTimeout(copyBtnEl._copyTimeout);
      copyBtnEl._copyTimeout = setTimeout(resetCopyButton, 1000);
    });
  } else {
    copyBtnEl.textContent = 'N/A';
    copyBtnEl.setAttribute('aria-label', 'Clipboard not available');
    clearTimeout(copyBtnEl._copyTimeout);
    copyBtnEl._copyTimeout = setTimeout(resetCopyButton, 1000);
  }
}

// --- Button bindings ---

function bindButtons() {
  document.getElementById('btn-clear').addEventListener('click', clearAll);
  document.getElementById('btn-backspace').addEventListener('click', inputBackspace);
  document.getElementById('btn-equals').addEventListener('click', inputEquals);
  document.getElementById('btn-percent').addEventListener('click', inputPercent);
  copyBtnEl.addEventListener('click', copyResult);
  clearHistoryBtnEl.addEventListener('click', clearHistory);

  document.querySelectorAll('.btn-digit').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = btn.getAttribute('data-digit');
      if (d === '.') inputDot();
      else inputDigit(d);
    });
  });

  document.querySelectorAll('.btn-operator').forEach((btn) => {
    btn.addEventListener('click', () => inputOperator(btn.getAttribute('data-op')));
  });

  historyListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.history-item');
    if (btn) {
      const result = btn.getAttribute('data-result');
      if (result != null) restoreFromHistory(result);
    }
  });
}

// --- Keyboard ---

const OP_MAP = { '+': '+', '-': '-', '*': '*', '/': '/' };

function onKeyDown(e) {
  if (e.key >= '0' && e.key <= '9') {
    e.preventDefault();
    inputDigit(e.key);
    return;
  }
  if (e.key === '.') {
    e.preventDefault();
    inputDot();
    return;
  }
  if (OP_MAP[e.key]) {
    e.preventDefault();
    inputOperator(OP_MAP[e.key]);
    return;
  }
  if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    inputEquals();
    return;
  }
  if (e.key === 'Backspace') {
    e.preventDefault();
    inputBackspace();
    return;
  }
  if (e.key === 'Escape') {
    e.preventDefault();
    clearAll();
  }
  if (e.key === '%') {
    e.preventDefault();
    inputPercent();
  }
}

// --- Init ---

function init() {
  bindButtons();
  document.addEventListener('keydown', onKeyDown);
  render();
  renderHistory();
}

init();
