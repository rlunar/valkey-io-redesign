// Run: node --test scripts/since.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isOnlyMarker, sinceFromText, sinceLabel, sinceSections, slugify } from '../src/lib/since-core.mjs';
import { badgeNode } from '../src/lib/since-badges.mjs';

test('reads a version only at the start of the paragraph', () => {
  assert.deepEqual(sinceFromText('*Available since Valkey 8.0.*'), { product: 'Valkey', version: '8.0' });
  assert.deepEqual(sinceFromText('Starting with Valkey 9.2, permissions can be defined once'), { product: 'Valkey', version: '9.2' });
  assert.deepEqual(sinceFromText('Starting from Valkey 8.0.1, the command'), { product: 'Valkey', version: '8.0' });
  assert.deepEqual(sinceFromText('Since Redis OSS 7.0 scripts can declare flags'), { product: 'Redis OSS', version: '7.0' });
  assert.equal(sinceFromText('The pattern slot optimization is introduced in Valkey 8.0.'), null);
  assert.equal(sinceFromText('However, starting with Redis OSS 7.0, there is a way'), null);
  assert.equal(sinceFromText('Since the key is gone, the command returns nil.'), null);
});

test('a marker-only paragraph is replaced, a sentence is kept', () => {
  assert.ok(isOnlyMarker('*Available since Valkey 9.2.*'));
  assert.ok(isOnlyMarker('Available since Valkey 8.0'));
  assert.ok(!isOnlyMarker('Starting with Valkey 9.2, permissions can be defined once.'));
});

test('labels and the New pill', () => {
  assert.equal(sinceLabel({ product: 'Valkey', version: '9.2' }), 'Since Valkey 9.2');
  const text = (n) => n.children.map((c) => c.children[0].value);
  assert.deepEqual(text(badgeNode({ product: 'Valkey', version: '9.2' }, '9.2')), ['Feature state', 'Since Valkey 9.2', 'New']);
  assert.deepEqual(text(badgeNode({ product: 'Valkey', version: '9.0' }, '9.2')), ['Feature state', 'Since Valkey 9.0']);
});

test('finds marked sections in Markdown, ignoring code blocks', () => {
  const md = `---\ntitle: X\n---\n## Dual-channel replication\n\n*Available since Valkey 8.0.*\n\n## Replication of \`CLUSTER SETSLOT\`\n\nStarting from Valkey 8.0, the command is replicated.\n\n## Old\n\nSomething.\n\n\`\`\`\n## Not a heading\n\nAvailable since Valkey 1.0\n\`\`\`\n`;
  assert.deepEqual(sinceSections(md).map((s) => [s.id, s.version]), [['dual-channel-replication', '8.0'], ['replication-of-cluster-setslot', '8.0']]);
});

test('heading ids match github-slugger', () => {
  assert.equal(slugify('Replication of CLUSTER SETSLOT'), 'replication-of-cluster-setslot');
  assert.equal(slugify('IP Addresses and DNS names'), 'ip-addresses-and-dns-names');
  assert.equal(slugify('What’s new?'), 'whats-new');
});
