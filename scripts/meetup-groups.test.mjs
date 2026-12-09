// Run: node --test scripts/meetup-groups.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseGroupPage, parseGroupSlugs, parseTotals, splitName } from './lib/meetup-groups.mjs';
import { groupByRegion } from '../src/lib/meetup-groups.ts';
import data from '../src/data/generated/meetup-groups.json' with { type: 'json' };

const fx = (f) => fs.readFileSync(new URL(`./fixtures/ocgroups/${f}`, import.meta.url), 'utf8');

test('a group page becomes card data', () => {
  assert.deepEqual(parseGroupPage(fx('valkey-usa-sfo.html'), 'valkey-usa-sfo'), {
    slug: 'valkey-usa-sfo', name: 'Valkey Bay Area, California, USA', place: 'Bay Area, California, USA', city: 'Bay Area', area: 'California, USA', country: 'USA',
    region: 'North America', members: 5, founded: 'June 2026', upcoming: false, url: 'https://ocgroups.dev/valkey/group/valkey-usa-sfo',
  });
});

test('the region comes from the country, not ocgroups\' own label (Delhi is filed as "Valkey Meetups")', () => {
  const g = parseGroupPage(fx('valkey-india-del.html'), 'valkey-india-del');
  assert.equal(g.region, 'Asia');
  assert.equal(g.city, 'Delhi/Gurgaon');
  assert.equal(g.members, 24);
});

test('an unknown country falls back to the ocgroups region', () => {
  const html = fx('valkey-usa-sfo.html').replace(/Valkey Bay Area, California, USA/g, 'Valkey Lagos, Nigeria').replace('North America', 'Africa');
  assert.equal(parseGroupPage(html, 'valkey-ng-los').region, 'Africa');
});

test('a changed page layout fails loudly instead of publishing blanks', () => {
  assert.throws(() => parseGroupPage(fx('valkey-usa-sfo.html').replace('5 members', 'five people'), 'x'), /member count/);
  assert.throws(() => parseGroupPage('<html></html>', 'x'), /title/);
});

test('an upcoming event is detected by the absence of the empty message', () => {
  assert.equal(parseGroupPage(fx('valkey-usa-sfo.html').replace('No upcoming events scheduled', 'Meetup #1'), 'x').upcoming, true);
});

test('slugs and totals', () => {
  assert.deepEqual(parseGroupSlugs(fx('community.html')), ['valkey-india-del', 'valkey-india-maa']);
  assert.deepEqual(parseTotals(fx('community.html')), { groups: 10, members: 113, events: 1, attendees: 6 });
  assert.throws(() => parseTotals('<div>Groups</div><div>many</div>'), /no number after "Groups"/);
});

test('splitName', () => {
  assert.deepEqual(splitName('Valkey Greater London, England, UK'), { place: 'Greater London, England, UK', city: 'Greater London', area: 'England, UK', country: 'UK' });
});

test('regions come in a fixed order, cities alphabetically', () => {
  const g = (city, region) => ({ city, region });
  const out = groupByRegion([g('Pune', 'Asia'), g('Seattle', 'North America'), g('London', 'Europe'), g('Chennai', 'Asia'), g('Lagos', 'Africa')]);
  assert.deepEqual(out.map((r) => r.region), ['North America', 'Europe', 'Asia', 'Africa']);
  assert.deepEqual(out[2].groups.map((x) => x.city), ['Chennai', 'Pune']);
});

test('the imported data is complete and consistent', () => {
  assert.equal(data.groups.length, data.totals.groups);
  assert.equal(data.groups.reduce((n, g) => n + g.members, 0), data.totals.members);
  assert.equal(new Set(data.groups.map((g) => g.slug)).size, data.groups.length, 'unique slugs');
  for (const g of data.groups) {
    assert.match(g.url, /^https:\/\/ocgroups\.dev\/valkey\/group\/[a-z0-9-]+$/);
    assert.ok(['North America', 'Europe', 'Asia'].includes(g.region), `${g.slug}: region ${g.region}`);
    assert.ok(g.members >= 0 && g.city && g.founded, g.slug);
  }
  assert.match(data.fetchedAt, /^\d{4}-\d{2}-\d{2}$/);
});

test('every meetup group has map coordinates, and they are on the right continent', async () => {
  const { MEETUP_COORDS, coordsFor } = await import('../src/lib/meetup-coords.ts');
  for (const g of data.groups) {
    const [lon, lat] = coordsFor(g.slug);
    assert.ok(lon >= -180 && lon <= 180 && lat >= -90 && lat <= 90, g.slug);
    if (g.region === 'Asia') assert.ok(lon > 60 && lon < 150, `${g.slug} is not in Asia`);
    if (g.region === 'North America') assert.ok(lon < -50, `${g.slug} is not in North America`);
    if (g.region === 'Europe') assert.ok(lon > -30 && lon < 45 && lat > 35, `${g.slug} is not in Europe`);
  }
  assert.equal(Object.keys(MEETUP_COORDS).length, data.groups.length, 'coordinates for a group that no longer exists');
  assert.throws(() => coordsFor('valkey-xx-new'), /No coordinates/);
});
