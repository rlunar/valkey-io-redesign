// Release support status, kubernetes.io/releases style. Pure functions (no
// Astro imports) so scripts/support.test.ts can run them under plain Node.
//
// Source of truth: the "List of supported versions" table in valkey-doc
// topics/releases.md. A release line that is newer than every row (the table
// lags a release) gets dates from the written policy in the same file:
// maintenance (bug + security fixes) for 3 years from the first stable release,
// and, as the latest minor of its major, security fixes for 5 years.
// A line older than the table, or skipped by it, is end of life.

export type SupportSource = 'table' | 'policy';
export type SupportStatus = 'supported' | 'security' | 'eol';
export interface SupportRow {
  line: string; // "9.1"
  initial: string; // YYYY-MM-DD, first stable release
  maintenanceEnd?: string; // bug and security fixes until
  securityEnd?: string; // security fixes until
  source: SupportSource;
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Rows of the "List of supported versions" table, in file order. */
export function parseSupportTable(md: string): SupportRow[] {
  const at = md.search(/^#+\s+List of supported versions\s*$/m);
  if (at < 0) return [];
  const rows: SupportRow[] = [];
  for (const raw of md.slice(at).split('\n').slice(1)) {
    const l = raw.trim();
    if (rows.length && !l.startsWith('|')) break;
    const cells = l.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 4 || !/^\d+\.\d+$/.test(cells[0]) || !ISO.test(cells[1])) continue;
    rows.push({ line: cells[0], initial: cells[1], maintenanceEnd: cells[2], securityEnd: cells[3], source: 'table' });
  }
  return rows;
}

/** Numeric compare of "9.10" vs "9.2" style versions. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

export function addYears(iso: string, years: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${String(y + years).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/**
 * One row per release line, newest first. `lines` maps each line to the date of
 * its first stable release (undefined when it only has pre-releases).
 */
export function supportRows(table: SupportRow[], lines: Record<string, string | undefined>): SupportRow[] {
  const byLine = new Map(table.map((r) => [r.line, r]));
  const newestInTable = table.map((r) => r.line).sort(compareVersions).at(-1);
  return Object.keys(lines).sort((a, b) => compareVersions(b, a)).flatMap((line) => {
    const initial = lines[line];
    if (!initial) return []; // pre-release only: not a supported line yet
    const row = byLine.get(line);
    if (row) return [row];
    if (!newestInTable || compareVersions(line, newestInTable) > 0) {
      return [{ line, initial, maintenanceEnd: addYears(initial, 3), securityEnd: addYears(initial, 5), source: 'policy' as const }];
    }
    return [{ line, initial, source: 'policy' as const }]; // not in the table: end of life
  });
}

export function statusOf(row: SupportRow, today: string): SupportStatus {
  if (!row.securityEnd || today > row.securityEnd) return 'eol';
  if (row.maintenanceEnd && today > row.maintenanceEnd) return 'security';
  return 'supported';
}

/** The date the current support phase ends, or undefined once end of life. */
export function phaseEnd(row: SupportRow, today: string): string | undefined {
  const s = statusOf(row, today);
  return s === 'supported' ? row.maintenanceEnd : s === 'security' ? row.securityEnd : undefined;
}

/** Whole months from `today` to `end` (negative when past). */
export function monthsBetween(today: string, end: string): number {
  const [y1, m1, d1] = today.split('-').map(Number), [y2, m2, d2] = end.split('-').map(Number);
  return (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
}

/** True when the current phase ends within `months` (default 6). */
export function endingSoon(row: SupportRow, today: string, months = 6): boolean {
  const end = phaseEnd(row, today);
  return !!end && monthsBetween(today, end) < months;
}

export const STATUS_LABEL: Record<SupportStatus, string> = {
  supported: 'Supported',
  security: 'Security fixes only',
  eol: 'End of life',
};
