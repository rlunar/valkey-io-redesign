import data from '../data/generated/releases.json';
import releasesTopic from '../content/docs/topics/releases.md?raw';
import { parseSupportTable, statusOf, supportRows, type SupportRow, type SupportStatus } from './support-core';
export { STATUS_LABEL, endingSoon, phaseEnd, type SupportRow, type SupportStatus } from './support-core';

export type Release = (typeof data.releases)[number];
export const releases: Release[] = data.releases; // newest first
export const isPrerelease = (r: Release) => r.tag.includes('-');
export const line = (r: Release) => r.tag.split('.').slice(0, 2).join('.');
export const major = (r: Release) => r.tag.split('.')[0];

/** Latest stable release of each major version, newest major first (Zola download.html). */
export function latestPerMajor(): Release[] {
  const seen = new Set<string>();
  return releases.filter((r) => !isPrerelease(r) && !seen.has(major(r)) && seen.add(major(r)));
}

export const artifactUrl = (r: Release, distro: string, arch: string) =>
  `${r.artifact_source}${r.artifact_fname}-${r.tag}-${distro}-${arch}.tar.gz`;

// Support status (kubernetes.io/releases style). Dates come from the table in
// valkey-doc topics/releases.md; see src/lib/support-core.ts for the rules.

/** Build date (UTC). Status is computed when the site is built. */
export const today = new Date().toISOString().slice(0, 10);

const firstStable: Record<string, string | undefined> = {};
for (const r of [...releases].reverse()) {
  const l = line(r);
  if (!(l in firstStable)) firstStable[l] = undefined;
  if (!isPrerelease(r) && !firstStable[l]) firstStable[l] = r.date;
}
export const support: SupportRow[] = supportRows(parseSupportTable(releasesTopic), firstStable);
const byLine = new Map(support.map((s) => [s.line, s]));
export const supportFor = (r: Release): SupportRow | undefined => byLine.get(line(r));
export const statusFor = (r: Release): SupportStatus | undefined => { const s = supportFor(r); return s && statusOf(s, today); };
export const statusOfLine = (s: SupportRow): SupportStatus => statusOf(s, today);
/** Newest stable patch of the release's line (undefined when the line has none). */
export const latestInLine = (r: Release): Release | undefined => releases.find((x) => line(x) === line(r) && !isPrerelease(x));
/** Newest stable release overall. */
export const latestStable = (): Release => releases.find((r) => !isPrerelease(r))!;
export const formatDay = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
