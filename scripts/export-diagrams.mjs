#!/usr/bin/env node
// Export the site's diagrams (src/components/Topology.astro) as standalone SVG
// files for the brand kit: one light and one dark file per diagram, plus the
// Valkey node glyph (brand "persistence" cylinder + Valkey icon).
//
// Usage: node scripts/export-diagrams.mjs <base-url> <out-dir>
//   e.g. node scripts/export-diagrams.mjs http://127.0.0.1:4399 ../../valkey-shareable-content/valkey-brand/valkey-diagrams
// Needs a built site being served (pnpm build && pnpm preview) and Chrome/Chromium.
// Diagrams are captured still (prefers-reduced-motion), with the site's resolved
// colours and fonts written onto each element, so they look the same anywhere.
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [base, outArg] = process.argv.slice(2);
if (!base || !outArg) { console.error('Usage: node scripts/export-diagrams.mjs <base-url> <out-dir>'); process.exit(2); }
const out = path.resolve(outArg);
const here = path.dirname(new URL(import.meta.url).pathname);
const pub = path.join(here, '..', 'public');

// Where each diagram is shown at its normal size.
const PAGES = {
  standalone: '/use-cases/', replication: '/topics/replication/', sentinel: '/topics/sentinel/', cluster: '/topics/cluster-tutorial/',
  caching: '/use-cases/caching/', sessions: '/use-cases/sessions/', queues: '/use-cases/queues/', 'rate-limiting': '/use-cases/rate-limiting/',
  leaderboards: '/use-cases/leaderboards/', messaging: '/use-cases/messaging/', 'vector-search': '/use-cases/vector-search/',
};
const LIMIT = 500 * 1024; // repo rule: no SVG over 500 KB

// ---- Valkey node glyph (no browser needed) ------------------------------------------
const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
const cylinder = inner(fs.readFileSync(path.join(pub, 'brand/icons/outline/persistence.svg'), 'utf8'));
const markPath = /<path d="([^"]+)"/.exec(fs.readFileSync(path.join(pub, 'brand/logos/svg/valkey-icon-periwinkle.svg'), 'utf8'))[1];
const glyph = (stroke, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 24 24" role="img" aria-label="${label}">
  <g fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    ${cylinder.replace(/\n\s*/g, '\n    ')}
  </g>
  <path d="${markPath}" transform="translate(9.62 15.7) scale(0.105) translate(-5.8 -6)" fill="#6983FF"/>
</svg>
`;

// ---- Diagrams (headless Chrome over CDP) --------------------------------------------
const which = (c) => { try { return execFileSync('sh', ['-c', `command -v ${c}`]).toString().trim(); } catch { return ''; } };
const chrome = process.env.CHROME || ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].map(which).find(Boolean);
if (!chrome) { console.error('No Chrome/Chromium found (set CHROME=)'); process.exit(1); }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'valkey-diagrams-'));
const proc = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run', '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
process.on('exit', () => { try { proc.kill(); } catch {} fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 }); });
const portFile = path.join(profile, 'DevToolsActivePort');
for (let t = 0; t < 60000 && !fs.existsSync(portFile); t += 100) await new Promise((r) => setTimeout(r, 100));
if (!fs.existsSync(portFile)) { console.error('Chrome did not start'); process.exit(1); }
const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let seq = 0;
const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); pending.get(d.id)?.(d); pending.delete(d.id); };
const send = (method, params = {}) => new Promise((r) => { const i = ++seq; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => {
  const d = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (d.result?.exceptionDetails) throw new Error(d.result.exceptionDetails.exception?.description ?? 'evaluate failed');
  return d.result?.result?.value;
};
await send('Page.enable');
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

// Runs in the page: clone the figure's <svg>, write computed styles as attributes,
// drop what only matters to the live page (status line, packets, hidden links, classes).
const SERIALIZE = (kind, theme) => `(() => {
  document.documentElement.dataset.theme = ${JSON.stringify(theme)};
  const fig = document.querySelector('[data-topology=${JSON.stringify(kind)}]');
  if (!fig) throw new Error('no figure ${kind}');
  fig.classList.remove('topo-compact');
  const src = fig.querySelector('svg');
  const clone = src.cloneNode(true);
  const a = [src, ...src.querySelectorAll('*')];
  const b = [clone, ...clone.querySelectorAll('*')];
  const PROPS = {
    text: ['fill', 'font-family', 'font-size', 'font-weight', 'text-anchor'],
    line: ['stroke', 'stroke-width', 'stroke-dasharray'],
    use: ['color'],
    path: [],
    circle: ['fill'],
  };
  const drop = [];
  a.forEach((el, i) => {
    const c = b[i];
    const cs = getComputedStyle(el);
    const inDefs = Boolean(el.closest('defs'));
    if (!inDefs && el !== src && (cs.display === 'none' || Number(cs.opacity) === 0)) { drop.push(c); return; }
    if (el.classList.contains('topo-status') || el.classList.contains('topo-packets')) { drop.push(c); return; }
    if (el.classList.contains('topo-mark')) c.setAttribute('fill', cs.fill);
    if (!inDefs) {
      for (const p of PROPS[el.tagName] ?? []) c.setAttribute(p, cs.getPropertyValue(p));
      if (Number(cs.opacity) < 1) c.setAttribute('opacity', cs.opacity);
    }
    c.removeAttribute('class');
    for (const at of [...c.attributes]) if (at.name.startsWith('data-') || at.name === 'aria-labelledby') c.removeAttribute(at.name);
  });
  drop.forEach((c) => c.remove());
  const [, , w, h] = clone.getAttribute('viewBox').split(/\\s+/);
  clone.setAttribute('width', w);
  clone.setAttribute('height', h);
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  return new XMLSerializer().serializeToString(clone);
})()`;

const written = [];
const write = (rel, text) => {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text.endsWith('\n') ? text : text + '\n');
  const size = fs.statSync(file).size;
  if (size > LIMIT) throw new Error(`${rel} is ${size} bytes, over the 500 KB limit`);
  written.push([rel, size]);
};

write('node/valkey-node.svg', glyph('currentColor', 'Valkey node'));
write('node/valkey-node-on-light.svg', glyph('#1A2026', 'Valkey node'));
write('node/valkey-node-on-dark.svg', glyph('#FFFDFA', 'Valkey node'));

for (const [kind, page] of Object.entries(PAGES)) {
  await send('Page.navigate', { url: new URL(page, base).href });
  await new Promise((r) => setTimeout(r, 900));
  for (const theme of ['light', 'dark']) write(`${theme}/${kind}.svg`, '<?xml version="1.0" encoding="UTF-8"?>\n' + (await evaluate(SERIALIZE(kind, theme))));
}

for (const [rel, size] of written) console.log(`${rel.padEnd(28)} ${(size / 1024).toFixed(1)} KB`);
console.log(`${written.length} files in ${out}`);
process.exit(0);
