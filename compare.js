import { compareValues, comparisonReport, readSavedComparison, snapshotKey } from './comparison.mjs?v=5cfe3c7afa57';

const form = document.querySelector('#compare-form');
const before = document.querySelector('#before');
const after = document.querySelector('#after');
const result = document.querySelector('#result');
const message = document.querySelector('#comparison-status');
const savedPanel = document.querySelector('#saved-comparison');
const reportButtons = [...document.querySelectorAll('[data-report-action]')];
let report = '', saved = null;

function remember() {
  try {
    const value = { version: 1, before: before.value, after: after.value, checked: new Date().toISOString() };
    localStorage.setItem(snapshotKey, JSON.stringify(value));
    saved = value;
    savedPanel.hidden = true;
    message.textContent = 'Saved in this browser.';
  } catch { message.textContent = ''; }
}
function invalidate(text = 'Values changed. Compare again.') {
  report = '';
  reportButtons.forEach(button => { button.disabled = true; });
  result.textContent = text;
  message.textContent = '';
}

form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const diff = compareValues(before.value, after.value);
    result.textContent = diff.added.length || diff.removed.length
      ? `${diff.removed.length} removed · ${diff.added.length} added\n\n${diff.removed.map(value => '− ' + value).concat(diff.added.map(value => '+ ' + value)).join('\n')}`
      : 'No value changes. The two sets match.';
    report = comparisonReport(diff, new Date().toISOString());
    reportButtons.forEach(button => { button.disabled = false; });
    remember();
  } catch (error) { invalidate(error.message); }
});
for (const field of [before, after]) field.addEventListener('input', () => invalidate());
document.querySelector('#reorder').addEventListener('click', () => {
  before.value = '192.0.2.10\n192.0.2.11';
  after.value = '192.0.2.11\n192.0.2.10';
  form.requestSubmit();
});
form.addEventListener('reset', event => {
  event.preventDefault();
  before.value = after.value = '';
  invalidate('Paste accepted and current DNS values to compare.');
  before.focus();
});
document.querySelector('#restore-comparison').addEventListener('click', () => {
  if (!saved) return;
  before.value = saved.before;
  after.value = saved.after;
  savedPanel.hidden = true;
  if (after.value.trim()) form.requestSubmit();
  else invalidate('Baseline restored. Paste current DNS values.');
  after.focus();
});
document.querySelector('#forget-comparison').addEventListener('click', () => {
  try { localStorage.removeItem(snapshotKey); } catch { /* Storage is optional. */ }
  saved = null;
  savedPanel.hidden = true;
  message.textContent = 'Saved comparison removed.';
});
document.querySelector('#use-current').addEventListener('click', () => {
  if (!report) return;
  before.value = after.value;
  after.value = '';
  invalidate('Baseline updated. Paste the next DNS lookup into Current values.');
  remember();
  after.focus();
});
document.querySelector('#copy-comparison').addEventListener('click', async () => {
  if (!report) return;
  try { await navigator.clipboard.writeText(report); message.textContent = 'Report copied.'; }
  catch { message.textContent = 'Use Download report to save the comparison.'; }
});
document.querySelector('#download-comparison').addEventListener('click', () => {
  if (!report) return;
  const url = URL.createObjectURL(new Blob([report], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'dns-record-comparison.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  message.textContent = 'Report downloaded.';
});

try { saved = readSavedComparison(localStorage.getItem(snapshotKey)); } catch { /* Storage is optional. */ }
if (saved) {
  const time = savedPanel.querySelector('time');
  time.dateTime = saved.checked;
  time.textContent = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(saved.checked));
  savedPanel.hidden = false;
}
