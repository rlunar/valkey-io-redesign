// Build one design (or all) into its own folder so builds never overwrite each other.
// Usage: node scripts/build-design.mjs <name> | --all     Output: dist-designs/<name>/
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const all = fs.readdirSync(path.join(ROOT, 'src/designs'), { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(ROOT, 'src/designs', d.name, 'design.css'))).map((d) => d.name);
const arg = process.argv[2];
const names = arg === '--all' ? all : arg ? [arg] : null;
if (!names) { console.error(`Usage: build-design.mjs <name>|--all\nDesigns: ${all.join(', ')}`); process.exit(2); }

let failed = 0;
for (const name of names) {
  const r = spawnSync('pnpm', ['exec', 'astro', 'build'], {
    cwd: ROOT, stdio: 'inherit',
    env: { ...process.env, DESIGN: name, OUT_DIR: `./dist-designs/${name}`, CACHE_DIR: `./node_modules/.astro-${name}` },
  });
  if (r.status !== 0) { console.error(`FAILED: ${name}`); failed++; }
}
process.exit(failed ? 1 : 0);
