// Run: node --test scripts/cli-reference.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { checkOutput, flagsOf, parseSection, renderSection } from '../src/lib/cli-reference-core.ts';

const text = `# title: Demo
# about: Intro text.
#. valkey-cli SET k v
valkey-cli GET k  # read it
#=> v
valkey-cli --scan --pattern 'k*'
#~> ^k$
valkey-cli -c -h 10.0.0.1 GET k  # follow redirects
#! skip: needs a cluster
`;

test('parses title, setup, comments and expectations', () => {
  const s = parseSection('demo', text);
  assert.equal(s.title, 'Demo');
  assert.equal(s.about, 'Intro text.');
  assert.deepEqual(s.items.map((i) => [i.cmd, i.setup, i.comment ?? null]), [
    ['valkey-cli SET k v', true, null],
    ['valkey-cli GET k', false, 'read it'],
    ["valkey-cli --scan --pattern 'k*'", false, null],
    ['valkey-cli -c -h 10.0.0.1 GET k', false, 'follow redirects'],
  ]);
  assert.deepEqual(s.items[1].expect, ['v']);
  assert.equal(s.items[2].match, '^k$');
  assert.equal(s.items[3].skip, 'needs a cluster');
  assert.throws(() => parseSection('bad', '#=> x'), /before any command/);
  assert.throws(() => parseSection('bad', 'valkey-cli PING\n#? what'), /unknown annotation/);
});

test('renders shown lines with aligned comments and no setup', () => {
  assert.equal(renderSection(parseSection('demo', text)), [
    "valkey-cli GET k                 # read it",
    "valkey-cli --scan --pattern 'k*'",
    'valkey-cli -c -h 10.0.0.1 GET k  # follow redirects',
  ].join('\n'));
});

test('checks exact and regex output', () => {
  const [, get, scan] = parseSection('demo', text).items;
  assert.ok(checkOutput(get, 'v\n'));
  assert.ok(!checkOutput(get, 'w\n'));
  assert.ok(checkOutput(scan, 'k\n'));
  assert.ok(!checkOutput(scan, 'k\nk2\n'));
});

test('finds valkey-cli options only, before the command name', () => {
  assert.deepEqual(flagsOf('valkey-cli -c -h 10.0.0.1 -p 7000 LRANGE q 0 -1'), ['-c', '-h', '-p']);
  assert.deepEqual(flagsOf("valkey-cli INFO memory | grep -E '^used'"), []);
  assert.deepEqual(flagsOf('VALKEYCLI_AUTH=x valkey-cli --user app GET k'), ['--user']);
  assert.deepEqual(flagsOf('valkey-cli --cluster create a:1 b:2 --cluster-replicas 1'), ['--cluster', '--cluster-replicas']);
  assert.deepEqual(flagsOf('echo hi | valkey-cli -x SET note && valkey-cli -3 HELLO'), ['-x', '-3']);
});

test('every section file parses and has a title, an intro and commands', () => {
  const dir = new URL('../examples/cli-reference/', import.meta.url);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sh'));
  assert.ok(files.length >= 8);
  for (const f of files) {
    const s = parseSection(f, fs.readFileSync(new URL(f, dir), 'utf8'));
    assert.ok(s.title !== f && s.about, `${f}: title and about`);
    assert.ok(s.items.some((i) => !i.setup), `${f}: has commands`);
  }
});
