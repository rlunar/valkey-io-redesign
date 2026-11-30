// Run: node --test scripts/topology-core.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { useCases } from '../src/data/use-cases.ts';
import { CLUSTER_KEYS, crc16, edgePoint, keySlot, labelDepth, layout, NODE_SIZE, ranking, USE_CASE_KINDS, shardOf, slotRanges, TOPIC_TOPOLOGY, type TopologyKind } from '../src/lib/topology-core.ts';

test('crc16 is CRC16-CCITT (XMODEM)', () => {
  assert.equal(crc16('123456789'), 0x31c3); // standard XMODEM check value
});

test('keySlot matches CLUSTER KEYSLOT', () => {
  assert.equal(keySlot('foo'), 12182);
  assert.equal(keySlot('bar'), 5061);
  assert.equal(keySlot('hello'), 866);
  // Hash tags: only the part inside the first {...} is hashed; empty tags hash the whole key.
  assert.equal(keySlot('{user1000}.following'), keySlot('user1000'));
  assert.equal(keySlot('foo{}{bar}'), crc16('foo{}{bar}') % 16384);
  assert.equal(keySlot('foo{{bar}}zap'), keySlot('{bar'));
});

test('three shards split the slots like valkey-cli --cluster create', () => {
  assert.deepEqual(slotRanges(3), [[0, 5460], [5461, 10922], [10923, 16383]]);
  const r = slotRanges(3);
  assert.equal(shardOf(0, r), 0);
  assert.equal(shardOf(5461, r), 1);
  assert.equal(shardOf(16383, r), 2);
});

test('the demo keys reach every shard (slots checked with a real CLUSTER KEYSLOT)', () => {
  assert.deepEqual(CLUSTER_KEYS.map(keySlot), [1649, 8184, 15749, 3134]);
  assert.equal(keySlot('{user1000}.following'), 3443);
  const r = slotRanges(3);
  assert.deepEqual(CLUSTER_KEYS.map((k) => shardOf(keySlot(k), r)), [0, 1, 2, 0]);
});

test('every layout is self-consistent and fits its viewBox', () => {
  for (const kind of ['standalone', 'replication', 'sentinel', 'cluster', ...USE_CASE_KINDS] as TopologyKind[]) {
    const l = layout(kind);
    const ids = new Set(l.nodes.map((n) => n.id));
    assert.equal(ids.size, l.nodes.length, `${kind}: unique node ids`);
    for (const k of l.links) assert.ok(ids.has(k.from) && ids.has(k.to), `${kind}: link ${k.id} ends exist`);
    for (const n of l.nodes) assert.ok(n.x > 20 && n.x < l.width - 20 && n.y > 20 && n.y < l.height - 20, `${kind}: ${n.id} inside`);
  }
});

test('topic pages map to existing kinds', () => {
  for (const kind of Object.values(TOPIC_TOPOLOGY)) assert.ok(layout(kind).nodes.length > 0);
});

test('edgePoint stops a link outside the icon', () => {
  const p = edgePoint({ id: 'a', role: 'primary', x: 0, y: 0, label: '' }, { id: 'b', role: 'replica', x: 100, y: 0, label: '' });
  assert.deepEqual(p, { x: 34, y: 0 });
});

test('links heading straight down start below the label', () => {
  const l = layout('cluster');
  const node = (id: string) => l.nodes.find((n) => n.id === id)!;
  for (const [a, b] of [['client', 'p1'], ['p0', 'r0']]) {
    const from = node(a), to = node(b);
    const start = edgePoint(from, to), end = edgePoint(to, from);
    assert.ok(start.y >= from.y + NODE_SIZE[from.role] / 2 + labelDepth(from), `${a}->${b} starts below the label`);
    assert.ok(end.y - start.y >= 12, `${a}->${b} still has a visible line`);
  }
});

test('every use case has a diagram, and every diagram a use case', () => {
  assert.deepEqual([...USE_CASE_KINDS].sort(), useCases.map((u) => u.slug).sort());
});

test('leaderboard diagram ranks like the tested transcript', () => {
  // examples/use-cases/leaderboards.cli: ZADD 120 ann 95 bob 150 cy, ZINCRBY 30 bob -> cy 150, bob 125, ann 120.
  const cli = fs.readFileSync(new URL('../examples/use-cases/leaderboards.cli', import.meta.url), 'utf8');
  assert.match(cli, /ZADD scores 120 ann 95 bob 150 cy/);
  assert.match(cli, /1\) "cy"\n2\) "150"\n3\) "bob"\n4\) "125"\n5\) "ann"\n6\) "120"/);
  assert.deepEqual(ranking({ ann: 120, bob: 125, cy: 150 }).map((r) => r.name), ['cy', 'bob', 'ann']);
  assert.deepEqual(ranking({ a: 1, b: 1 }).map((r) => r.name), ['a', 'b'], 'ties sort by name');
});

test('panels stay inside the viewBox', () => {
  for (const kind of USE_CASE_KINDS) {
    const l = layout(kind);
    if (!l.panel) continue;
    assert.ok(l.panel.x + 190 <= l.width && l.panel.y + 58 <= l.height, `${kind}: panel fits`);
  }
});
