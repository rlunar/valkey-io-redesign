#!/usr/bin/env node
// Fails when any SVG under the project is over 500 KB. Run by scripts/test_mockup.sh (and so by CI).
// Usage: node scripts/check-svg-size.mjs [dir]
import path from 'node:path';
import { HINT, MAX_BYTES, findOversizeSvgs, kb } from './lib/svg-size.mjs';

const root = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, '..'));
const bad = findOversizeSvgs(root);
if (bad.length) {
  for (const { file, bytes } of bad) console.error(`  ${kb(bytes).padStart(9)}  ${path.relative(root, file)}`);
  console.error(`\n${bad.length} SVG file(s) over ${kb(MAX_BYTES)}. ${HINT}`);
  process.exit(1);
}
console.log(`no SVG over ${kb(MAX_BYTES)}`);
