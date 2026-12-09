#!/usr/bin/env node
// Records the scripted tour of the valkey.io mockup.
//
//   node record.mjs [--base http://127.0.0.1:4399] [--track desktop|mobile|all]
//                   [--only chapter-id,...] [--out out] [--no-video] [--headed]
//
// Needs the built site served on --base (run.sh does that) and Chrome
// (CHROME=/path overrides). Per track it writes out/<track>/:
//   events.json   rrweb events (replayed by out/replay, built from these)
//   chapters.json chapter titles with their offset in the recording
//   video.webm / video.mp4
// and out/report.json (features covered, pages visited, sitemap pages not).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import { Runner } from './lib/driver.mjs';
import { initScript } from './lib/inject.mjs';
import { buildReplay } from './lib/replay.mjs';
import { TRACKS, tour } from './tour.mjs';
import { features, uncovered } from './features.mjs';

const arg = (name, dflt) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? dflt : process.argv[i + 1]?.startsWith('--') || process.argv[i + 1] === undefined ? true : process.argv[i + 1];
};
const base = String(arg('base', 'http://127.0.0.1:4399')).replace(/\/$/, '');
const trackArg = String(arg('track', 'all'));
const only = arg('only', '') ? new Set(String(arg('only')).split(',')) : null;
const out = path.resolve(String(arg('out', 'out')));
const noVideo = arg('no-video', false) === true;
const headed = arg('headed', false) === true;
const log = (m) => console.log(`  ${m}`);

const which = (c) => { try { return execFileSync('sh', ['-c', `command -v ${c}`]).toString().trim(); } catch { return ''; } };
const chrome = process.env.CHROME || ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].map(which).find(Boolean);
if (!chrome) { console.error('No Chrome/Chromium found (set CHROME=)'); process.exit(2); }
if (!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(base)) { console.error(`--base must be a loopback URL, got ${base}`); process.exit(2); }

const missing = uncovered(tour);
if (!only && missing.length) { console.error(`Features no chapter covers: ${missing.join(', ')}`); process.exit(2); }

const tracks = trackArg === 'all' ? Object.keys(TRACKS).filter((t) => t !== 'film') : [trackArg]; // the film track is opt-in
for (const t of tracks) if (!TRACKS[t]) { console.error(`Unknown track "${t}" (${Object.keys(TRACKS).join(', ')})`); process.exit(2); }

fs.mkdirSync(out, { recursive: true });
// Chrome must not inherit Node's library path: a Node from mise/nvm can put an older libstdc++ there, which the system Chrome then fails to load.
const { LD_LIBRARY_PATH: _ignored, ...env } = process.env;
const browser = await chromium.launch({ executablePath: chrome, headless: !headed, env, args: ['--disable-dev-shm-usage', '--hide-scrollbars'] });
const report = { base, startedAt: new Date().toISOString(), chrome: browser.version(), tracks: {} };
let failed = false;
const chaptersMd = [];
const clock = (ms) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
const chaptersTable = (name, track, chapters, marks) => [
  `## ${name} (${track.viewport.width}x${track.viewport.height})`, '', '| Video | Chapter | What it shows | Covers |', '|---|---|---|---|',
  ...chapters.map((c) => `| ${clock(Math.max(0, marks.find((m) => m.id === c.id)?.videoMs ?? 0))} | ${c.title} | ${c.steps.find((s) => s.say)?.say.replace(/\|/g, '/') ?? ''} | ${(c.covers ?? []).join(', ')} |`), '',
].join('\n');

for (const trackName of tracks) {
  const track = TRACKS[trackName];
  const chapters = tour.filter((c) => c.track === trackName && (!only || only.has(c.id)));
  if (!chapters.length) continue;
  const dir = path.join(out, trackName);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  console.log(`\n${trackName}: ${chapters.length} chapters at ${track.viewport.width}x${track.viewport.height}`);

  const context = await browser.newContext({
    viewport: track.viewport,
    deviceScaleFactor: 1,
    isMobile: track.mobile ?? false,
    hasTouch: track.mobile ?? false,
    locale: 'en-US',
    timezoneId: 'UTC',
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    recordVideo: noVideo ? undefined : { dir: path.join(dir, 'raw'), size: track.viewport },
  });
  // Deterministic and offline: only the local site is reachable.
  await context.route('**/*', (route) => (route.request().url().startsWith(base) || /^(data|blob):/.test(route.request().url()) ? route.continue() : route.abort()));
  const events = [];
  await context.exposeFunction('__wtEmit', (e) => events.push(e));
  await context.addInitScript({ content: initScript() });
  const pageCreated = Date.now(); // the video starts here
  const page = await context.newPage();
  const runner = new Runner({ page, base, emit: (e) => events.push(e), log });

  const started = Date.now();
  try {
    for (const [i, ch] of chapters.entries()) await runner.chapter(ch, i, chapters.length);
  } catch (e) {
    failed = true;
    console.error(`\n  FAILED: ${e.message}`);
    await page.screenshot({ path: path.join(dir, 'failure.png') }).catch(() => {});
  }
  const video = noVideo ? null : page.video();
  await context.close();

  fs.writeFileSync(path.join(dir, 'events.json'), JSON.stringify(events));
  const t0 = events.find((e) => e.type === 4)?.timestamp ?? events[0]?.timestamp ?? started;
  const marks = events.filter((e) => e.type === 5 && e.data?.tag === 'chapter').map((e) => ({ ...e.data.payload, ms: e.timestamp - t0, videoMs: e.timestamp - pageCreated }));
  fs.writeFileSync(path.join(dir, 'chapters.json'), JSON.stringify(marks, null, 1));

  if (video) {
    const webm = path.join(dir, 'video.webm');
    fs.renameSync(await video.path(), webm);
    fs.rmSync(path.join(dir, 'raw'), { recursive: true, force: true });
    if (which('ffmpeg')) {
      const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', webm, '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(dir, 'video.mp4')], { stdio: 'inherit' });
      if (r.status !== 0) console.error('  ffmpeg failed; the .webm is still there');
    } else console.log('  ffmpeg not found: only video.webm written');
  }
  chaptersMd.push(chaptersTable(trackName, track, chapters, marks));
  report.tracks[trackName] = {
    chapters: marks.map((m) => m.id),
    seconds: Math.round((Date.now() - started) / 1000),
    events: events.length,
    pagesVisited: [...runner.visited].sort(),
  };
  const mb = (f) => (fs.existsSync(f) ? `${(fs.statSync(f).size / 1048576).toFixed(1)} MB` : '-');
  console.log(`  ${marks.length}/${chapters.length} chapters, ${report.tracks[trackName].seconds} s, events.json ${mb(path.join(dir, 'events.json'))}, video.mp4 ${mb(path.join(dir, 'video.mp4'))}`);
}
await browser.close();

if (!only) {
  report.features = features.map((f) => ({ id: f.id, title: f.title, chapters: tour.filter((c) => c.covers?.includes(f.id)).map((c) => c.id) }));
  try {
    const xml = await (await fetch(`${base}/sitemap-0.xml`)).text();
    const all = [...xml.matchAll(/<loc>https:\/\/valkey\.io([^<]*)<\/loc>/g)].map((m) => m[1]);
    const seen = new Set(Object.values(report.tracks).flatMap((t) => t.pagesVisited));
    const sections = {};
    for (const p of all) {
      const s = p.split('/')[1] || 'home';
      sections[s] ??= { pages: 0, visited: 0 };
      sections[s].pages++;
      if (seen.has(p)) sections[s].visited++;
    }
    report.sitemap = { pages: all.length, visited: all.filter((p) => seen.has(p)).length, sections };
  } catch { /* sitemap is optional */ }
}
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
if (chaptersMd.length && !only) fs.writeFileSync(path.join(out, 'CHAPTERS.md'), `# valkey.io mockup walkthrough: chapters\n\nRecorded ${report.startedAt.slice(0, 10)} against ${base} with Chrome ${report.chrome}. Times are positions in each track's video.mp4.\n\n${chaptersMd.join('\n')}`);

if (!failed) {
  const r = await buildReplay({ out, tracks: Object.keys(report.tracks), distDir: path.resolve('..', 'dist'), origin: base });
  console.log(`\nreplay: ${r.dir} (${r.assets} site files copied)`);
}
process.exit(failed ? 1 : 0);
