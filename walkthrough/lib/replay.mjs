// Builds out/replay/: a static page that replays the recordings with
// rrweb-player (play, pause, scrub, speed, chapter list), no site or network
// needed. Site files the recording refers to (images, fonts) are copied from
// dist/ next to it, and the recorded origin is swapped for that copy.
import fs from 'node:fs';
import path from 'node:path';
import { packageDir } from './inject.mjs';
const TOKEN = '__WT_ORIGIN__';
const ASSET = /\.(svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|otf|css|json)$/i;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Paths (without query or hash) of site files mentioned in the recording. */
export function referencedPaths(text, origin) {
  const found = new Set();
  const re = new RegExp(`${origin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(/[^"'\\s)\\\\]+)`, 'g');
  for (const m of text.matchAll(re)) {
    const p = decodeURI(m[1].split(/[?#]/)[0]);
    if (ASSET.test(p)) found.add(p);
  }
  return [...found].sort();
}

export async function buildReplay({ out, tracks, distDir, origin }) {
  const dir = path.join(out, 'replay');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, 'vendor'), { recursive: true });
  const player = packageDir('rrweb-player');
  fs.copyFileSync(path.join(player, 'dist', 'rrweb-player.umd.min.cjs'), path.join(dir, 'vendor', 'rrweb-player.js'));
  fs.copyFileSync(path.join(player, 'dist', 'style.min.css'), path.join(dir, 'vendor', 'rrweb-player.css'));

  const meta = {};
  const copied = new Set();
  for (const t of tracks) {
    const src = path.join(out, t);
    if (!fs.existsSync(path.join(src, 'events.json'))) continue;
    const text = fs.readFileSync(path.join(src, 'events.json'), 'utf8');
    for (const p of referencedPaths(text, origin)) {
      const from = path.join(distDir, p);
      if (!from.startsWith(distDir) || !fs.existsSync(from) || !fs.statSync(from).isFile()) continue;
      fs.mkdirSync(path.dirname(path.join(dir, 'site', p)), { recursive: true });
      fs.copyFileSync(from, path.join(dir, 'site', p));
      copied.add(p);
    }
    const events = JSON.parse(text);
    const first = events.find((e) => e.type === 4);
    meta[t] = { width: first?.data?.width ?? 1280, height: first?.data?.height ?? 720, chapters: JSON.parse(fs.readFileSync(path.join(src, 'chapters.json'), 'utf8')), video: fs.existsSync(path.join(src, 'video.mp4')) };
    fs.writeFileSync(path.join(dir, `events-${t}.js`), `window.WT_EVENTS = window.WT_EVENTS || {};\nWT_EVENTS[${JSON.stringify(t)}] = ${text.split(origin).join(TOKEN)};\n`);
    if (meta[t].video) fs.copyFileSync(path.join(src, 'video.mp4'), path.join(dir, `video-${t}.mp4`));
  }
  fs.writeFileSync(path.join(dir, 'index.html'), page(meta, TOKEN));
  return { dir, assets: copied.size };
}

const LABEL = { desktop: 'Desktop', mobile: 'Phone' };

function page(meta, token) {
  const tracks = Object.keys(meta);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>valkey.io mockup walkthrough</title>
<link rel="stylesheet" href="vendor/rrweb-player.css">
<style>
  :root { color-scheme: light dark; --bg:#0e1117; --card:#161b24; --line:#273041; --ink:#e7eaf3; --muted:#9aa6b8; --purple:#6983ff; }
  * { box-sizing: border-box; }
  body { margin:0; font:15px/1.5 system-ui,sans-serif; color:var(--ink); background:var(--bg); }
  header { padding:18px 24px; border-bottom:1px solid var(--line); display:flex; flex-wrap:wrap; gap:12px 24px; align-items:center; }
  h1 { margin:0; font-size:1.15rem; } header p { margin:0; color:var(--muted); }
  main { display:grid; grid-template-columns:minmax(0,1fr) 300px; gap:24px; padding:24px; max-width:1500px; margin:0 auto; }
  @media (max-width:980px) { main { grid-template-columns:1fr; } }
  .tabs { display:flex; gap:8px; margin:0 0 14px; } .tabs button, .chapters button, .dl { font:inherit; color:var(--ink); background:var(--card); border:1px solid var(--line); border-radius:9px; padding:7px 14px; cursor:pointer; text-decoration:none; }
  .tabs button[aria-pressed=true], .chapters button[aria-current=true] { border-color:var(--purple); color:#fff; background:#252052; }
  #stage { display:flex; justify-content:center; overflow-x:auto; } .replayer-mouse { display:none !important; }
  .rr-player { background:var(--card) !important; box-shadow:none !important; border-radius:12px; }
  aside h2 { margin:0 0 10px; font-size:.8rem; letter-spacing:.14em; text-transform:uppercase; color:var(--muted); }
  .chapters { display:grid; gap:6px; max-height:75vh; overflow:auto; } .chapters button { text-align:left; display:flex; gap:10px; } .chapters time { color:var(--muted); font:12px/1.9 ui-monospace,monospace; min-width:42px; }
  .dl { display:inline-block; margin-top:14px; }
</style></head>
<body>
<header><h1>valkey.io mockup walkthrough</h1><p>Recorded with Playwright and rrweb. Pause anywhere, scrub the timeline, jump to a chapter.</p></header>
<main>
  <section>
    ${tracks.length > 1 ? `<div class="tabs" role="group" aria-label="Recording">${tracks.map((t, i) => `<button type="button" data-track="${t}" aria-pressed="${i === 0}">${esc(LABEL[t] ?? t)}</button>`).join('')}</div>` : ''}
    <div id="stage"></div>
  </section>
  <aside><h2>Chapters</h2><div class="chapters" id="chapters"></div><div id="downloads"></div></aside>
</main>
${tracks.map((t) => `<script src="events-${t}.js"></script>`).join('\n')}
<script src="vendor/rrweb-player.js"></script>
<script>
const META = ${JSON.stringify(meta)};
const TOKEN = ${JSON.stringify(token)};
const siteBase = new URL('site', location.href).href;
const fmt = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
let player, track, timer;
function show(t) {
  track = t;
  const m = META[t];
  document.getElementById('stage').innerHTML = '';
  // Swap the placeholder for the copied site files.
  const events = JSON.parse(JSON.stringify(WT_EVENTS[t]).split(TOKEN).join(siteBase));
  const maxW = Math.min(document.getElementById('stage').clientWidth || 1100, t === 'mobile' ? 380 : 1100);
  const width = Math.round(maxW), height = Math.round(maxW * m.height / m.width);
  const RRPlayer = window.rrwebPlayer?.default ?? window.rrwebPlayer;
  player = new RRPlayer({ target: document.getElementById('stage'), props: { events, width, height, autoPlay: false, showController: true, skipInactive: false, speedOption: [1, 2, 4], tags: { chapter: '#6983ff' }, mouseTail: { strokeStyle: '#6983ff' },
    // The cursor and click ripple overlays were recorded as blocked placeholders (no position: fixed): hide them, the replay draws its own pointer.
    insertStyleRules: ['.rr-block, .rr_block { display: none !important; }'] } });
  const list = document.getElementById('chapters');
  list.innerHTML = '';
  m.chapters.forEach((c, i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.innerHTML = '<time>' + fmt(c.ms) + '</time><span></span>'; b.lastChild.textContent = c.title;
    b.addEventListener('click', () => { player.goto(Math.max(0, c.ms), true); });
    list.appendChild(b);
  });
  document.getElementById('downloads').innerHTML = m.video ? '<a class="dl" href="video-' + t + '.mp4" download>Download the video (MP4)</a>' : '';
  document.querySelectorAll('[data-track]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.track === t)));
  clearInterval(timer);
  timer = setInterval(() => {
    const now = player.getReplayer().getCurrentTime();
    let cur = -1; m.chapters.forEach((c, i) => { if (c.ms <= now + 50) cur = i; });
    [...list.children].forEach((b, i) => (i === cur ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  }, 400);
}
document.querySelectorAll('[data-track]').forEach((b) => b.addEventListener('click', () => show(b.dataset.track)));
window.__wtShow = show;
show(${JSON.stringify(tracks[0])});
</script>
</body></html>
`;
}
