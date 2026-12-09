// Run: node --test tour.test.mjs  (also part of `pnpm test` in valkey.io)
// Checks the tour as data, without a browser: known actions with the right
// number of arguments, unique chapter ids, every feature covered, and every
// page it visits exists in the site's source (when the site has been built).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { VERBS, readMs } from './lib/driver.mjs';
import { features, uncovered } from './features.mjs';
import { TRACKS, tour } from './tour.mjs';
import { referencedPaths } from './lib/replay.mjs';

test('chapter ids are unique and use a known track', () => {
  const ids = tour.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  for (const c of tour) {
    assert.ok(TRACKS[c.track], `${c.id}: track ${c.track}`);
    assert.ok(c.title && c.steps?.length, `${c.id}: title and steps`);
  }
});

test('every action is known and has the right number of arguments', () => {
  for (const c of tour) {
    for (const [i, s] of c.steps.entries()) {
      assert.ok(s.say || s.hold, `${c.id} step ${i}: a caption or a hold`);
      if (s.say) assert.ok(s.say.length <= 190, `${c.id} step ${i}: caption too long to read (${s.say.length} chars)`);
      for (const [verb, ...args] of s.do ?? []) {
        const v = VERBS[verb];
        assert.ok(v, `${c.id} step ${i}: unknown action "${verb}"`);
        assert.ok(args.length >= v.args[0] && args.length <= v.args[1], `${c.id} step ${i}: ${verb} takes ${v.args.join('-')} arguments, got ${args.length} (${v.doc})`);
      }
    }
  }
});

test('every feature is covered by a chapter, and chapters cover only known features', () => {
  assert.deepEqual(uncovered(tour), []);
  const known = new Set(features.map((f) => f.id));
  for (const c of tour) for (const id of c.covers ?? []) assert.ok(known.has(id), `${c.id}: unknown feature ${id}`);
  assert.equal(new Set(features.map((f) => f.id)).size, features.length, 'unique feature ids');
});

test('paths the tour opens are real pages of the site', () => {
  const dist = new URL('../dist/', import.meta.url);
  if (!fs.existsSync(dist)) return; // site not built: nothing to compare with
  for (const c of tour) {
    for (const s of c.steps) {
      for (const [verb, path] of s.do ?? []) {
        if (verb !== 'goto') continue;
        const file = path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1);
        const alt = path.endsWith('/') ? null : `${path.slice(1)}/index.html`;
        assert.ok(fs.existsSync(new URL(file, dist)) || (alt && fs.existsSync(new URL(alt, dist))) || path === '/does-not-exist/', `${c.id}: ${path} is not in dist/`);
      }
    }
  }
});

test('the first chapter of a track loads a page, and phone chapters are at the end', () => {
  for (const track of Object.keys(TRACKS)) {
    const first = tour.find((c) => c.track === track);
    assert.equal(first.steps[0].do[0][0], 'goto', `${track}: starts with goto`);
  }
  const tracks = tour.map((c) => c.track).filter((t) => t !== 'film'); // the film track is recorded on its own
  assert.equal(tracks.join(',').replace(/desktop,?/g, 'D,').replace(/mobile,?/g, 'M,').replace(/(D,)+/, 'D,').replace(/(M,)+/, 'M,'), 'D,M,');
});

test('captions stay up long enough to read', () => {
  assert.equal(readMs('one'), 1500);
  assert.ok(readMs('word '.repeat(20)) > 6000);
  assert.equal(readMs('word '.repeat(100)), 7500, 'capped');
});

test('the replay copies only asset files the recording refers to', () => {
  const text = '"src":"http://127.0.0.1:4399/img/a.svg?v=1","h":"http://127.0.0.1:4399/commands/set/","css":"url(http://127.0.0.1:4399/_astro/x.woff2)"';
  assert.deepEqual(referencedPaths(text, 'http://127.0.0.1:4399'), ['/_astro/x.woff2', '/img/a.svg']);
});
