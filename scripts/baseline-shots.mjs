// Redesign screenshots: 13 pages x dark/light x 390/768/1400 px, full page, reduced motion.
// Serves dist/ itself on 127.0.0.1:4399. Needs Playwright (not a project dependency).
// Usage: pnpm build && node scripts/baseline-shots.mjs "$PWD/docs/baseline" "$PWD/dist"
//        SHOT_PAGES='set=/commands/set/,acl=/topics/acl/' node scripts/baseline-shots.mjs <out> <dist>

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const [out, root] = process.argv.slice(2);
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(4399, '127.0.0.1', r));
const base = 'http://127.0.0.1:4399';
const defaultPages = { home: '/', get_started: '/get-started/', commands: '/commands/', command_set: '/commands/set/', topics: '/topics/', topic_replication: '/topics/replication/', blog: '/blog/', community: '/community/', download: '/download/', events: '/events/', brand: '/brand/', use_cases: '/use-cases/', de_home: '/de/' };
// Optional page list: SHOT_PAGES='name=/path/,other=/other/' (for one phase's pages).
const pages = process.env.SHOT_PAGES ? Object.fromEntries(process.env.SHOT_PAGES.split(',').map((x) => x.split('='))) : defaultPages;
const widths = { mobile: [390, 844], tablet: [768, 1024], desktop: [1400, 900] };
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ chromiumSandbox: false, args: ['--disable-gpu', '--disable-dev-shm-usage'] });
const bad = [];
for (const theme of ['dark', 'light']) for (const [wn, [w, h]] of Object.entries(widths)) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await ctx.addInitScript((t) => localStorage.setItem('starlight-theme', t), theme);
  const pg = await ctx.newPage();
  for (const [n, p] of Object.entries(pages)) {
    try {
      const r = await pg.goto(base + p, { waitUntil: 'load', timeout: 30000 });
      if (!r || r.status() >= 400) { bad.push(`${p} ${r && r.status()}`); continue; }
      await pg.evaluate(() => document.fonts.ready);
      await pg.waitForTimeout(400);
      await pg.screenshot({ path: `${out}/${n}.${theme}.${wn}.png`, fullPage: true });
    } catch (e) { bad.push(`${p} ${e.message.slice(0, 60)}`); }
  }
  await ctx.close();
}
await b.close();
server.close();
console.log('bad:', bad);
