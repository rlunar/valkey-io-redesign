// Run: node --test scripts/search.test.ts   (Node 22.18+ strips types natively)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { editDistance, prepare, search, tokenize, type SearchDoc } from '../src/lib/search-core.ts';

const docs: SearchDoc[] = [
  { kind: 'command', title: 'SET', url: '/commands/set/', description: 'Sets the string value of a key, optionally with expiry.' },
  { kind: 'command', title: 'SETEX', url: '/commands/?q=setex', description: 'Sets a key with an expiry in seconds.' },
  { kind: 'command', title: 'EXPIRE', url: '/commands/?q=expire', description: 'Sets a timeout on a key.' },
  { kind: 'command', title: 'CLUSTER INFO', url: '/commands/?q=cluster', description: 'Returns the state of the cluster.' },
  { kind: 'topic', title: 'Persistence', url: '/topics/persistence/', description: 'Snapshots and the append-only file.', headings: ['Enable the append-only file'] },
  { kind: 'topic', title: 'Replication', url: '/topics/replication/', keywords: ['replica', 'failover'] },
  { kind: 'blog', title: 'Introducing Bloom Filters for Valkey', url: '/blog/introducing-bloom-filters/', date: '2025-04-09' },
];
const index = prepare(docs);
const titles = (q: string) => search(index, q).map((h) => h.doc.title);

test('tokenize splits on punctuation and lowercases', () => {
  assert.deepEqual(tokenize('JSON.SET  Foo-bar'), ['json', 'set', 'foo', 'bar']);
});

test('edit distance', () => {
  assert.equal(editDistance('cluster', 'clsuter'), 2);
  assert.equal(editDistance('replica', 'replcia', 1), 2);
  assert.equal(editDistance('persist', 'persit'), 1);
});

test('exact command name ranks first', () => {
  assert.equal(titles('set')[0], 'SET');
  assert.equal(titles('SET')[0], 'SET');
});

test('prefix matches while typing', () => {
  assert.ok(titles('exp').includes('EXPIRE'));
  assert.equal(titles('pers')[0], 'Persistence');
});

test('matches keywords and headings', () => {
  assert.equal(titles('failover')[0], 'Replication');
  assert.equal(titles('append only')[0], 'Persistence');
});

test('tolerates one typo in longer words', () => {
  assert.equal(titles('persistance')[0], 'Persistence');
  assert.equal(titles('clustr')[0], 'CLUSTER INFO');
});

test('short fragments do not match body text', () => {
  assert.deepEqual(titles('rep'), ['Replication']);
});

test('all tokens must match in short queries', () => {
  assert.deepEqual(titles('bloom cluster'), []);
});

test('empty query returns nothing', () => {
  assert.deepEqual(titles('   '), []);
});

test('highlights matched words in the title', () => {
  const [hit] = search(index, 'bloom');
  const [s, e] = hit.marks[0];
  assert.equal(hit.doc.title.slice(s, e), 'Bloom');
});
