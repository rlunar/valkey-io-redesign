// Run: node --test scripts/terminal-core.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseTranscript, sceneLines, typingDelay } from '../src/lib/terminal-core.ts';

const dir = new URL('../examples/home/', import.meta.url);
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.cli')).sort();

test('transcripts parse into prompt, command and output', () => {
  const steps = parseTranscript('127.0.0.1:6379> SET a "b c"\nOK\n127.0.0.1:6379> GET a\n"b c"\n');
  assert.deepEqual(steps, [
    { prompt: '127.0.0.1:6379>', cmd: 'SET a "b c"', out: ['OK'] },
    { prompt: '127.0.0.1:6379>', cmd: 'GET a', out: ['"b c"'] },
  ]);
  assert.equal(sceneLines(steps), 4);
  assert.throws(() => parseTranscript('OK\n'), /before the first prompt/);
});

test('home scenes exist, parse, and fit the terminal', () => {
  assert.ok(files.length >= 2, 'at least two scenes');
  for (const f of files) {
    const steps = parseTranscript(fs.readFileSync(new URL(f, dir), 'utf8'));
    assert.ok(steps.length >= 2, `${f}: at least two commands`);
    assert.ok(sceneLines(steps) <= 10, `${f}: at most 10 lines, or the hero grows`);
    for (const s of steps) assert.ok(s.cmd.length <= 40, `${f}: "${s.cmd}" fits on one line`);
  }
});

test('typing delay stays between 32 and 68 ms', () => {
  for (let i = 0; i < 50; i++) assert.ok(typingDelay(i) >= 32 && typingDelay(i) <= 68);
});
