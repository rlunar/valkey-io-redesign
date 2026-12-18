#!/usr/bin/env node
// Fetch the Valkey meetup groups from https://ocgroups.dev/valkey (CNCF Open
// Community Groups) and write src/data/generated/meetup-groups.json, which
// /community/meetup-groups/ renders. The output is committed, like the other
// generated data, so builds and CI need no network.
//
// Usage: node scripts/import-meetup-groups.mjs     (or: pnpm import:groups)
//
// The community page itself lists only 8 groups, so the full list comes from
// the explore page. The import fails when the groups it finds differ from the
// total ocgroups reports, or when a group page changes layout, and then leaves
// the existing file alone.
import fs from 'node:fs';
import path from 'node:path';
import { parseGroupPage, parseGroupSlugs, parseTotals } from './lib/meetup-groups.mjs';

const BASE = 'https://ocgroups.dev';
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'src', 'data', 'generated', 'meetup-groups.json');
const headers = { 'User-Agent': 'valkey-io-mockup-importer (+https://github.com/rlunar/valkey-io-redesign)' };

async function get(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

try {
  const totals = parseTotals(await get(`${BASE}/valkey`));
  const slugs = parseGroupSlugs(await get(`${BASE}/explore?entity=groups&sort_by=date&community%5B0%5D=valkey`));
  if (slugs.length !== totals.groups) throw new Error(`ocgroups reports ${totals.groups} groups but the explore page lists ${slugs.length}: it may be paginated now`);

  const groups = [];
  for (const slug of slugs) {
    groups.push(parseGroupPage(await get(`${BASE}/valkey/group/${slug}`), slug));
    await new Promise((r) => setTimeout(r, 250)); // one request at a time, politely
  }
  groups.sort((a, b) => a.region.localeCompare(b.region) || a.city.localeCompare(b.city, 'en'));

  const members = groups.reduce((n, g) => n + g.members, 0);
  if (members !== totals.members) console.warn(`! members add up to ${members}, ocgroups reports ${totals.members} (its total may lag)`);

  const out = {
    source: `${BASE}/valkey`,
    note: 'Imported by scripts/import-meetup-groups.mjs. "founded" is the group creation month shown by Open Community Groups.',
    fetchedAt: new Date().toISOString().slice(0, 10),
    totals: { groups: groups.length, members },
    groups,
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log(`${groups.length} groups, ${members} members -> ${path.relative(process.cwd(), OUT)}`);
  for (const g of groups) console.log(`  ${g.region.padEnd(14)} ${g.city.padEnd(22)} ${String(g.members).padStart(3)} members, founded ${g.founded}${g.upcoming ? ', has an upcoming event' : ''}`);
} catch (e) {
  console.error(`import-meetup-groups failed, ${fs.existsSync(OUT) ? 'kept the existing file' : 'no file written'}: ${e.message}`);
  process.exit(1);
}
