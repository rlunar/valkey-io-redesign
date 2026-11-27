// Run: node --test scripts/support.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { addYears, compareVersions, endingSoon, monthsBetween, parseSupportTable, phaseEnd, statusOf, supportRows } from '../src/lib/support-core.ts';

const md = `## Support

Some policy text.

### List of supported versions

| Version | Initial release | Maintenance support end | Security support end |
| -- | -- | -- | -- |
| 9.1 | 2026-05-19 | 2029-05-19 | 2031-05-19 |
| 9.0 | 2025-10-21 | 2028-10-21 | 2028-10-21 |
| 7.2 | 2024-04-16 | 2027-04-16 | 2029-04-16 |

## Unstable tree
| 1.0 | 2020-01-01 | 2020-01-02 | 2020-01-03 |
`;

test('parses only the supported-versions table', () => {
  const rows = parseSupportTable(md);
  assert.deepEqual(rows.map((r) => r.line), ['9.1', '9.0', '7.2']);
  assert.deepEqual(rows[1], { line: '9.0', initial: '2025-10-21', maintenanceEnd: '2028-10-21', securityEnd: '2028-10-21', source: 'table' });
  assert.deepEqual(parseSupportTable('# No table here'), []);
});

test('the imported valkey-doc page has a table', () => {
  const real = fs.readFileSync(new URL('../src/content/docs/topics/releases.md', import.meta.url), 'utf8');
  const rows = parseSupportTable(real);
  assert.ok(rows.length >= 5, `expected >= 5 rows, got ${rows.length}`);
  assert.ok(rows.every((r) => r.maintenanceEnd! <= r.securityEnd!), 'maintenance ends before security');
});

test('compares versions numerically', () => {
  assert.ok(compareVersions('9.10', '9.2') > 0);
  assert.ok(compareVersions('8.1', '9.0') < 0);
  assert.equal(compareVersions('9.0', '9.0'), 0);
});

test('fills a line newer than the table from the policy, and marks skipped lines EOL', () => {
  const rows = supportRows(parseSupportTable(md), { '9.2': '2026-11-19', '9.1': '2026-05-19', '9.0': '2025-10-21', '8.0': '2024-09-15', '7.2': '2024-04-16', '9.3': undefined });
  assert.deepEqual(rows.map((r) => r.line), ['9.2', '9.1', '9.0', '8.0', '7.2'], 'newest first, pre-release-only line dropped');
  assert.deepEqual(rows[0], { line: '9.2', initial: '2026-11-19', maintenanceEnd: '2029-11-19', securityEnd: '2031-11-19', source: 'policy' });
  assert.equal(rows[3].source, 'policy');
  assert.equal(statusOf(rows[3], '2026-11-27'), 'eol');
});

test('status follows the two end dates', () => {
  const row = { line: '7.2', initial: '2024-04-16', maintenanceEnd: '2027-04-16', securityEnd: '2029-04-16', source: 'table' as const };
  assert.equal(statusOf(row, '2026-11-27'), 'supported');
  assert.equal(statusOf(row, '2027-04-16'), 'supported', 'the end date itself is still covered');
  assert.equal(statusOf(row, '2027-04-17'), 'security');
  assert.equal(statusOf(row, '2029-04-17'), 'eol');
  assert.equal(phaseEnd(row, '2026-11-27'), '2027-04-16');
  assert.equal(phaseEnd(row, '2028-01-01'), '2029-04-16');
  assert.equal(phaseEnd(row, '2030-01-01'), undefined);
});

test('ending soon is under six months to the end of the current phase', () => {
  const row = { line: '7.2', initial: '2024-04-16', maintenanceEnd: '2027-04-16', securityEnd: '2029-04-16', source: 'table' as const };
  assert.equal(monthsBetween('2026-11-27', '2027-04-16'), 4);
  assert.equal(endingSoon(row, '2026-11-27'), true);
  assert.equal(endingSoon(row, '2026-09-01'), false);
  assert.equal(addYears('2026-11-19', 3), '2029-11-19');
});
