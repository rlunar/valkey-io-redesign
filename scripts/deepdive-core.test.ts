// Run: node --test scripts/deepdive-core.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { anchor, HOW_VALKEY_WORKS as S, nodeSize, panelsAt, SCENES, validate } from '../src/lib/deepdive-core.ts';

test('every scene is valid', () => {
  for (const scene of Object.values(SCENES)) assert.deepEqual(validate(scene), [], scene.id);
});

test('validate catches unknown ids and flows without a link', () => {
  const bad = { ...S, steps: [{ title: 't', text: 't', focus: ['nope'], flows: [[{ from: 'client', to: 'rdb' }]] }] };
  assert.deepEqual(validate(bad), ['step 0: unknown focus nope', 'step 0: no link client-rdb']);
});

test('panels keep their contents from earlier steps', () => {
  assert.deepEqual(panelsAt(S, 0).keys, ['(empty)']);
  const run = S.steps.findIndex((s) => s.panels?.keys);
  assert.ok(run > 0);
  assert.deepEqual(panelsAt(S, run).keys, panelsAt(S, S.steps.length - 1).keys);
  assert.deepEqual(panelsAt(S, run)['replica-keys'], ['(empty)'], 'the replica has nothing until it replicates');
});

test('links start 4 px outside a box', () => {
  for (const l of S.links) {
    const from = S.nodes.find((n) => n.id === l.from)!;
    if (from.kind !== 'box') continue;
    const to = S.nodes.find((n) => n.id === l.to)!;
    const p = anchor(from, to);
    const { w, h } = nodeSize(from);
    const gap = Math.max(Math.abs(p.x - from.x) - w / 2, Math.abs(p.y - from.y) - h / 2);
    assert.ok(Math.abs(gap - 4) < 1e-9, `${l.id}: ${gap}`);
  }
});

test('the connect line passes above the I/O threads box', () => {
  const [client, io, main] = ['client', 'io', 'main'].map((id) => S.nodes.find((n) => n.id === id)!);
  const yAt = (x: number) => client.y + ((main.y - client.y) * (x - client.x)) / (main.x - client.x);
  const { w, h } = nodeSize(io);
  for (const x of [io.x - w / 2, io.x + w / 2]) assert.ok(yAt(x) < io.y - h / 2, `line at x=${x} is above the box`);
});

test('the order matches the source: AOF write before the reply, replication after the reply', () => {
  const at = (title: string) => S.steps.findIndex((s) => s.title === title);
  assert.ok(at('Run the command') < at('Record the change'));
  assert.ok(at('Write the AOF, then reply') < at('Reply OK'));
  assert.ok(at('Reply OK') < at('fsync in the background'));
  assert.ok(at('Reply OK') < at('Replicate'));
});

test('the defaults the text states match the tested transcript', () => {
  const cli = fs.readFileSync(new URL('../examples/deep-dives/how-valkey-works.cli', import.meta.url), 'utf8');
  const text = S.steps.map((s) => s.text).join(' ');
  const save = /CONFIG GET save\n1\) "save"\n2\) "([^"]+)"/.exec(cli)![1];
  assert.ok(text.includes(save), `save points ${save}`);
  assert.match(cli, /CONFIG GET io-threads\n1\) "io-threads"\n2\) "1"/);
  assert.match(text, /io-threads is 1/);
  assert.match(cli, /CONFIG GET appendonly\n1\) "appendonly"\n2\) "no"/);
  assert.match(text, /appendonly is no/);
  assert.match(cli, /CONFIG GET appendfsync\n1\) "appendfsync"\n2\) "everysec"/);
});
