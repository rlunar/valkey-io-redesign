// Token lint (redesign Phase 1): raw hex colors belong in src/styles/tokens/ only.
// Ratchet: fails when the number of raw hex colors in .css/.scss/.astro files outside the allowlist
// rises ABOVE BASELINE. Lower BASELINE as pages move to tokens; the goal is 0.
// Usage: node scripts/check-tokens.mjs [--list]
import fs from 'node:fs';
import path from 'node:path';

// Recorded 2026-12-14 when the lint was added. Lower it whenever a migration removes hex values.
// 2026-12-16: now also scans .scss, which adds the ported legacy community.scss (45 values).
const BASELINE = 24;

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
// Allowed: the token files, and the /brand/ page, which shows fixed brand swatches on purpose.
const ALLOW = [/^src\/styles\/tokens\//, /^src\/styles\/brand\.css$/, /^src\/pages\/brand\//];
const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g;

const hits = [];
for (const rel of fs.readdirSync(path.join(ROOT, 'src'), { recursive: true })) {
  const file = path.posix.join('src', String(rel).split(path.sep).join('/'));
  if (!/\.(css|scss|astro)$/.test(file) || ALLOW.some((r) => r.test(file))) continue;
  fs.readFileSync(path.join(ROOT, file), 'utf8').split('\n').forEach((line, i) => {
    for (const m of line.matchAll(HEX)) {
      // Skip URL fragments such as href="#main" and numeric HTML entities such as &#123;.
      if (/(?:href|src)=["'][^"']*$/.test(line.slice(0, m.index))) continue;
      if (line[m.index - 1] === '&') continue;
      hits.push({ file, line: i + 1, hex: m[0] });
    }
  });
}

if (process.argv.includes('--list')) {
  for (const h of hits) console.log(`${h.file}:${h.line} ${h.hex}`);
} else {
  const counts = new Map();
  for (const h of hits) counts.set(h.file, (counts.get(h.file) ?? 0) + 1);
  for (const [f, n] of [...counts].sort((a, b) => b[1] - a[1])) console.log(`${String(n).padStart(4)}  ${f}`);
}
console.log(`raw hex colors outside src/styles/tokens/: ${hits.length} (baseline ${BASELINE})`);
if (hits.length > BASELINE) {
  console.error(`FAIL: ${hits.length - BASELINE} new raw hex color(s). Use a token from src/styles/tokens/ instead.`);
  process.exit(1);
}
if (hits.length < BASELINE) console.log(`Lower BASELINE to ${hits.length} in scripts/check-tokens.mjs.`);
