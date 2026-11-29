export const maxSnapshotLength = 65536;
export const snapshotKey = 'dns-record-comparison:v1';

export function compareValues(before, after) {
  if (before.length > maxSnapshotLength || after.length > maxSnapshotLength) throw new Error('Use up to 64 KB in each box.');
  const lines = value => [...new Set(value.split(/\r?\n/).map(line => line.trim()).filter(Boolean))].sort();
  const accepted = lines(before), current = lines(after);
  if (!accepted.length || !current.length) throw new Error('Enter a DNS value in each box.');
  const oldSet = new Set(accepted), newSet = new Set(current);
  return { accepted, current, removed: accepted.filter(value => !newSet.has(value)), added: current.filter(value => !oldSet.has(value)) };
}

export function comparisonReport(diff, checked) {
  const { accepted, current, added, removed } = diff;
  return ['DNS record comparison', 'Compared ' + checked,
    '', 'Accepted values', ...accepted, '', 'Current values', ...current,
    '', `${removed.length} removed · ${added.length} added`,
    ...removed.map(value => '− ' + value), ...added.map(value => '+ ' + value),
    '', 'Compare DNS records: https://dns-change-monitoring.github.io/compare-dns-records/',
  ].join('\n');
}

export function readSavedComparison(text) {
  try {
    const value = JSON.parse(text);
    if (value?.version !== 1 || typeof value.before !== 'string' || typeof value.after !== 'string'
      || !value.before.trim() || value.before.length > maxSnapshotLength || value.after.length > maxSnapshotLength
      || typeof value.checked !== 'string' || !Number.isFinite(Date.parse(value.checked))) return null;
    return { before: value.before, after: value.after, checked: value.checked };
  } catch { return null; }
}
