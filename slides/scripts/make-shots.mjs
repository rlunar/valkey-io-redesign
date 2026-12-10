// Screenshots of the pages the deck shows as still images. Serves dist/ on 127.0.0.1 only.
// Run `pnpm build` first. Usage: node slides/scripts/make-shots.mjs
import { chromium } from '../../walkthrough/node_modules/playwright-core/index.mjs';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('../../dist', import.meta.url)));
const out = resolve(fileURLToPath(new URL('../public/shots', import.meta.url)));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
  try { if ((await stat(f)).isDirectory()) f = join(f, 'index.html'); } catch { /* fallthrough */ }
  try { res.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' }).end(await readFile(f)); }
  catch { res.writeHead(404).end('not found'); }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const base = `http://127.0.0.1:${server.address().port}`;

const SHOTS = [
  ['glossary', '/glossary/'], ['cli', '/cli/'], ['support', '/download/releases/#support'],
  ['try-valkey', '/try-valkey/'], ['performance', '/performance/'], ['events', '/events/'],
  ['how-it-works', '/how-it-works/'], ['tldr', '/tldr/'],
];
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
for (const [id, path] of SHOTS) {
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForTimeout(id === "performance" ? 3500 : 700);
  if (path.includes('#')) await page.evaluate((h) => document.querySelector(h)?.scrollIntoView(), path.slice(path.indexOf('#')));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${id}.jpg`, type: 'jpeg', quality: 80 });
  console.log('shot', id);
}
await browser.close(); server.close();
