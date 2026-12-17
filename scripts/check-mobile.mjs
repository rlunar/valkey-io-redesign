#!/usr/bin/env node
// Mobile layout check: load pages at phone widths in headless Chrome and fail if
// anything sticks out past the viewport (the "white gap on the right"), or if the
// header has no way to reach the site navigation.
// Usage: node scripts/check-mobile.mjs http://127.0.0.1:4399 [/path ...]
// Needs Chrome/Chromium (CHROME=/path/to/chrome to override). Node 22+ (global WebSocket).
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [base = 'http://127.0.0.1:4399', ...argPaths] = process.argv.slice(2);
const PAGES = argPaths.length ? argPaths : [
  '/', '/get-started/', '/get-started/run-valkey/', '/get-started/connect/', '/tutorials/', '/tutorials/job-queue/', '/cli/', '/glossary/', '/learn/deep-dives/', '/learn/deep-dives/how-valkey-works/', '/use-cases/', '/use-cases/queues/', '/es/', '/zh-cn/', '/de/get-started/', '/commands/', '/commands/set/',
  '/topics/', '/topics/persistence/', '/commands/get/', '/404.html', '/blog/', '/blog/connect-to-valkey-with-glide/', '/community/', '/community/meetup-groups/', '/clients/', '/integrations/',
  '/download/', '/download/releases/v9-0-1/', '/events/', '/events/valkeyconf-china-2026/', '/glide/', '/planet/', '/landing/', '/participants/',
  '/leadership/', '/performance/', '/try-valkey/', '/code_of_conduct/', '/brand/', '/designs/', '/tldr/', '/how-it-works/', '/authors/kyledvs/',
];
const WIDTHS = [360, 390, 768];

const which = (c) => { try { return execFileSync('sh', ['-c', `command -v ${c}`]).toString().trim(); } catch { return ''; } };
const chrome = process.env.CHROME || ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].map(which).find(Boolean);
if (!chrome) { console.log('SKIP no Chrome/Chromium found'); process.exit(0); }

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'valkey-io-mobile-'));
// --disable-dev-shm-usage: CI runners and containers have a small /dev/shm.
const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run', '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
let chromeErr = '';
proc.stderr.on('data', (d) => { chromeErr = (chromeErr + d).slice(-4000); });
let chromeExit = null;
proc.on('exit', (code, signal) => { chromeExit = signal || code; });
const cleanup = () => { try { proc.kill(); } catch {} try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 }); } catch { /* Chrome may still be writing its profile; /tmp is cleaned later */ } };
process.on('exit', cleanup);

// A cold Chrome start on a CI runner can take well over 10 s.
const portFile = path.join(profile, 'DevToolsActivePort');
const START_TIMEOUT_MS = Number(process.env.CHROME_START_TIMEOUT_MS || 60000);
for (let t = 0; t < START_TIMEOUT_MS && chromeExit === null && !fs.existsSync(portFile); t += 100) await new Promise((r) => setTimeout(r, 100));
if (!fs.existsSync(portFile)) {
  const why = chromeExit !== null ? `Chrome exited (${chromeExit})` : `Chrome did not open a DevTools port within ${START_TIMEOUT_MS / 1000} s`;
  console.error(`Error: ${why}: ${chrome}\n${chromeErr.trim().split('\n').slice(-15).join('\n')}`);
  process.exit(1);
}
const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let seq = 0;
const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); pending.get(d.id)?.(d.result); pending.delete(d.id); };
const send = (method, params = {}) => new Promise((r) => { const i = ++seq; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await send('Page.enable');

// Elements wider than the viewport that are not inside a scrolling/clipping box.
const PROBE = `(() => {
  const W = document.documentElement.clientWidth;
  const contained = (el) => {
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      if (['auto', 'scroll', 'hidden', 'clip'].includes(getComputedStyle(p).overflowX)) return true;
    }
    return false;
  };
  const over = [];
  for (const el of document.querySelectorAll('body *')) {
    const b = el.getBoundingClientRect();
    if (b.width && b.right > W + 1 && getComputedStyle(el).position !== 'fixed' && !contained(el)) over.push(el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '') + ' right=' + Math.round(b.right));
  }
  const visible = (el) => el && el.getBoundingClientRect().width > 0 && getComputedStyle(el).visibility !== 'hidden';
  const menu = [...document.querySelectorAll('[data-menu-toggle], .sl-menu-button button, .sl-menu-button')].some(visible);
  return { over: over.slice(0, 3), menu };
})()`;

const failures = [];
for (const w of WIDTHS) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: true });
  for (const p of PAGES) {
    await send('Page.navigate', { url: base + p });
    // Wait for the load event (up to 5 s) instead of a fixed delay: a slow page
    // used to be measured before its header rendered.
    for (let i = 0; i < 50; i++) {
      const { result: rs } = await send('Runtime.evaluate', { expression: 'document.readyState', returnByValue: true });
      if (rs.value === 'complete') break;
      await sleep(100);
    }
    await sleep(150);
    const { result } = await send('Runtime.evaluate', { expression: PROBE, returnByValue: true });
    const { over, menu } = result.value;
    if (over.length) failures.push(`${w}px ${p}: overflows (${over.join(', ')})`);
    if (w < 768 && !menu) failures.push(`${w}px ${p}: no menu button in the header`);
  }
}
ws.close();
if (failures.length) { console.log(failures.join('\n')); process.exit(1); }
console.log(`OK ${PAGES.length} pages x ${WIDTHS.join('/')}px`);
process.exit(0); // the Chrome child would otherwise keep Node alive
