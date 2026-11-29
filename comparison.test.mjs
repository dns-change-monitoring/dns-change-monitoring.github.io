import test from 'node:test';
import assert from 'node:assert/strict';
import { compareValues, comparisonReport, readSavedComparison } from './comparison.mjs';

test('DNS comparison ignores order and duplicates, preserving TXT case and dots', () => {
  assert.deepEqual(compareValues('192.0.2.1\n192.0.2.2\n192.0.2.1', ' 192.0.2.2\r\n192.0.2.1\n').added, []);
  const changed = compareValues('p=AbC\nmail.example.com.', 'p=abc\nmail.example.com');
  assert.deepEqual(changed.removed, ['mail.example.com.', 'p=AbC']);
  assert.deepEqual(changed.added, ['mail.example.com', 'p=abc']);
  assert.throws(() => compareValues(' ', '192.0.2.1'));
});
test('report preserves both snapshots, exact changes and comparison time', () => {
  const report = comparisonReport(compareValues('10 old.example.com.', '10 new.example.com.'), '2026-11-29T12:00:00Z');
  assert(report.includes('Accepted values\n10 old.example.com.'));
  assert(report.includes('Current values\n10 new.example.com.'));
  assert(report.includes('− 10 old.example.com.\n+ 10 new.example.com.'));
  assert(report.includes('2026-11-29T12:00:00Z'));
});
test('stored snapshots are bounded, versioned and accept a baseline awaiting its next lookup', () => {
  const value = { version: 1, before: '192.0.2.1', after: '', checked: '2026-11-29T12:00:00Z' };
  assert.equal(readSavedComparison(JSON.stringify(value)).before, '192.0.2.1');
  for (const candidate of ['bad JSON', '{}', JSON.stringify({ ...value, version: 9 }), JSON.stringify({ ...value, checked: 'invalid' }), JSON.stringify({ ...value, before: 'x'.repeat(65537) })]) assert.equal(readSavedComparison(candidate), null);
});
