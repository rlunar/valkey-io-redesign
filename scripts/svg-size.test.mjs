import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { MAX_BYTES, findOversizeSvgs } from './lib/svg-size.mjs';

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'svg-size-'));
const put = (dir, rel, bytes) => { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.alloc(bytes, 'a')); return f; };

test('limit is 500 KB', () => assert.equal(MAX_BYTES, 500 * 1024));

test('flags only SVGs over the limit, largest first', () => {
  const d = tmp();
  put(d, 'public/ok.svg', MAX_BYTES);            // exactly at the limit is allowed
  const big = put(d, 'public/big.svg', MAX_BYTES + 1);
  const bigger = put(d, 'src/bigger.SVG', MAX_BYTES * 2);
  put(d, 'public/huge.png', MAX_BYTES * 4);       // not an SVG
  assert.deepEqual(findOversizeSvgs(d).map((x) => x.file), [bigger, big]);
});

test('ignores dependencies and build output', () => {
  const d = tmp();
  for (const dir of ['node_modules/x', 'dist', '.astro', 'infrastructure/cdk.out/asset.1', 'infrastructure/.venv/lib']) put(d, `${dir}/big.svg`, MAX_BYTES * 2);
  assert.deepEqual(findOversizeSvgs(d), []);
});

test('a missing directory has no oversize SVGs', () => {
  assert.deepEqual(findOversizeSvgs(path.join(tmp(), 'does-not-exist')), []);
});
