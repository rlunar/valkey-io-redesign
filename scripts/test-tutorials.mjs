#!/usr/bin/env node
// Runs every tutorial example against a real Valkey server, so the code on the
// site is the code that was tested.
//
// Also replays the use-case snippets, examples/use-cases/*.cli, and the home page
// terminal scenes, examples/home/*.cli (same transcript
// format as session.cli), and runs the valkey-cli quick reference, examples/cli-reference/*.sh (format in
// src/lib/cli-reference-core.ts): every line in order, output checked, and every
// valkey-cli option checked against `valkey-cli --help`.
//
// For each examples/tutorials/<slug>/:
//   session.cli  valkey-cli transcript: each "127.0.0.1:6379> CMD" line is run with
//                valkey-cli --no-raw and its output compared with the lines below it.
//   *.py, *.mjs  run with the server address in VALKEY_HOST/VALKEY_PORT; stdout must
//                equal expected.txt.
//
// Usage: node scripts/test-tutorials.mjs [slug ...]
//   Starts a throwaway valkey/valkey container on 127.0.0.1 (needs Docker) unless
//   VALKEY_CONTAINER names a running one (then VALKEY_PORT is its host port).
//   PYTHON=/path/to/python (needs valkey-glide; see examples/tutorials/requirements.txt)
//   Node examples need `npm install` in examples/tutorials/.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkOutput, flagsOf, parseSection } from '../src/lib/cli-reference-core.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'examples/tutorials');
const PYTHON = process.env.PYTHON || 'python3';
const releases = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/generated/releases.json'), 'utf8')).releases;
const IMAGE = process.env.VALKEY_IMAGE || `valkey/valkey:${releases.find((r) => !r.tag.includes('-')).tag}`;

const freePort = () => new Promise((ok) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const run = (cmd, args, opts = {}) => spawnSync(cmd, args, { encoding: 'utf8', timeout: 60000, ...opts });

// ---- server
let container = process.env.VALKEY_CONTAINER;
let port = Number(process.env.VALKEY_PORT || 6379);
let started = false;
if (!container) {
  port = await freePort();
  container = `valkey-tutorials-${process.pid}`;
  const r = run('docker', ['run', '-d', '--rm', '--name', container, '-p', `127.0.0.1:${port}:6379`, IMAGE]);
  if (r.status !== 0) { console.error(`Could not start ${IMAGE}: ${r.stderr.trim()}`); process.exit(2); }
  started = true;
  for (let i = 0; i < 50; i++) { if (run('docker', ['exec', container, 'valkey-cli', 'ping']).stdout.trim() === 'PONG') break; await new Promise((r2) => setTimeout(r2, 200)); }
}
const stop = () => { if (started) run('docker', ['rm', '-f', container]); };
process.on('exit', stop);
const cli = (args) => run('docker', ['exec', container, 'valkey-cli', '--no-raw', ...args]);
const serverVersion = cli(['INFO', 'server']).stdout.match(/valkey_version:(\S+)/)?.[1] ?? '?';

// ---- valkey-cli transcripts
/** Split a valkey-cli line into arguments: whitespace-separated, "double quoted" allowed. */
function splitArgs(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  let has = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '\\' && i + 1 < line.length) { cur += line[++i]; continue; }
      if (c === '"') { quoted = false; continue; }
      cur += c;
    } else if (c === '"') { quoted = true; has = true; }
    else if (/\s/.test(c)) { if (has || cur) out.push(cur); cur = ''; has = false; }
    else { cur += c; has = true; }
  }
  if (quoted) throw new Error(`Unclosed quote in: ${line}`);
  if (has || cur) out.push(cur);
  return out;
}

const PROMPT = /^\S+:\d+> /;
const STREAM_ID = /\b\d{13}-\d+\b/g;

function parseTranscript(text) {
  const steps = [];
  for (const line of text.replace(/\n+$/, '').split('\n')) {
    if (PROMPT.test(line)) steps.push({ cmd: line.replace(PROMPT, ''), expect: [] });
    else if (steps.length) steps.at(-1).expect.push(line);
    else throw new Error(`Output before the first prompt: ${line}`);
  }
  return steps;
}

function runTranscript(file) {
  const errors = [];
  const ids = new Map(); // stream IDs in the transcript -> IDs the server returned
  cli(['FLUSHALL']);
  for (const { cmd, expect } of parseTranscript(fs.readFileSync(file, 'utf8'))) {
    const args = splitArgs(cmd.replace(STREAM_ID, (id) => ids.get(id) ?? id));
    const got = cli(args).stdout.replace(/\n+$/, '').split('\n');
    const lines = Math.max(got.length, expect.length);
    for (let i = 0; i < lines; i++) {
      let want = expect[i] ?? '<missing>';
      const have = got[i] ?? '<missing>';
      // Bind transcript stream IDs to the real ones in the same position.
      const wantIds = want.match(STREAM_ID) ?? [];
      const haveIds = have.match(STREAM_ID) ?? [];
      wantIds.forEach((w, j) => { if (!ids.has(w) && haveIds[j]) ids.set(w, haveIds[j]); });
      want = want.replace(STREAM_ID, (id) => ids.get(id) ?? id);
      // TTL counts down: accept anything from 0 to the value in the transcript.
      const ttl = /^P?TTL\b/i.test(cmd) && /^\(integer\) (\d+)$/.exec(want);
      const ok = ttl ? (/^\(integer\) (\d+)$/.exec(have) && Number(have.slice(10)) <= Number(ttl[1]) && Number(have.slice(10)) >= 0) : want === have;
      if (!ok) { errors.push(`${cmd}\n      want: ${expect.join(' | ')}\n      got:  ${got.join(' | ')}`); break; }
    }
  }
  return errors;
}

// ---- programs
function runProgram(file) {
  const expected = path.join(path.dirname(file), 'expected.txt');
  const env = { ...process.env, VALKEY_HOST: '127.0.0.1', VALKEY_PORT: String(port) };
  const r = file.endsWith('.py') ? run(PYTHON, [file], { env }) : run(process.execPath, [file], { env, cwd: path.dirname(file) });
  if (r.status !== 0) return [`exit ${r.status}: ${(r.stderr || r.stdout).trim().split('\n').slice(-3).join(' | ')}`];
  const want = fs.readFileSync(expected, 'utf8');
  return r.stdout === want ? [] : [`stdout differs\n      want: ${want.trim().replace(/\n/g, ' | ')}\n      got:  ${r.stdout.trim().replace(/\n/g, ' | ')}`];
}

// ---- valkey-cli quick reference
const CLI_DIR = path.join(ROOT, 'examples/cli-reference');
let cliHelp;
function knownFlag(flag) {
  cliHelp ??= ['--help', '--cluster help'].map((a) => run('docker', ['exec', container, 'sh', '-c', `valkey-cli ${a} 2>&1`]).stdout).join('\n');
  const esc = flag.replace(/[-]/g, '\\-');
  return new RegExp(`(^|\\s)${esc}(\\s|$)`, 'm').test(cliHelp);
}
function runCliSection(file) {
  const errors = [];
  const section = parseSection(path.basename(file, '.sh'), fs.readFileSync(file, 'utf8'));
  cli(['FLUSHALL']);
  for (const item of section.items) {
    const bad = flagsOf(item.cmd).filter((f) => !knownFlag(f));
    if (bad.length) { errors.push(`${item.cmd}\n      unknown option(s): ${bad.join(' ')}`); continue; }
    if (item.skip) continue;
    const r = run('docker', ['exec', container, 'sh', '-c', `cd /tmp && { ${item.cmd} ; } 2>&1`]);
    const out = r.stdout ?? '';
    if (r.status !== 0) errors.push(`${item.cmd}\n      exit ${r.status}: ${out.trim().split('\n').slice(-2).join(' | ')}`);
    else if (!checkOutput(item, out)) errors.push(`${item.cmd}\n      want: ${item.expect.length ? item.expect.join(' | ') : `/${item.match}/`}\n      got:  ${out.trim().replace(/\n/g, ' | ')}`);
  }
  run('docker', ['exec', container, 'valkey-cli', 'ACL', 'DELUSER', 'app']);
  run('docker', ['exec', container, 'valkey-cli', 'CONFIG', 'SET', 'maxmemory-policy', 'noeviction']);
  const n = section.items.filter((i) => !i.setup);
  return { errors, note: `${n.length - n.filter((i) => i.skip).length} run, ${n.filter((i) => i.skip).length} flag-checked only` };
}

// ---- main
const only = new Set(process.argv.slice(2));
const slugs = fs.readdirSync(DIR).filter((d) => fs.statSync(path.join(DIR, d)).isDirectory() && d !== 'node_modules' && (!only.size || only.has(d))).sort();
const pyOk = run(PYTHON, ['-c', 'import glide']).status === 0;
const nodeOk = fs.existsSync(path.join(DIR, 'node_modules/@valkey/valkey-glide'));
console.log(`Valkey ${serverVersion} (${started ? IMAGE : container}) on 127.0.0.1:${port}`);
if (!pyOk) console.log(`! ${PYTHON} has no valkey-glide: Python examples skipped (pip install -r examples/tutorials/requirements.txt)`);
if (!nodeOk) console.log('! examples/tutorials/node_modules missing: Node examples skipped (npm install in examples/tutorials)');

let failed = 0;
let passed = 0;
for (const slug of slugs) {
  for (const f of fs.readdirSync(path.join(DIR, slug)).sort()) {
    const file = path.join(DIR, slug, f);
    let errors;
    if (f === 'session.cli') errors = runTranscript(file);
    else if (f.endsWith('.py')) { if (!pyOk) continue; errors = runProgram(file); }
    else if (f.endsWith('.mjs')) { if (!nodeOk) continue; errors = runProgram(file); }
    else continue;
    if (errors.length) { failed++; console.log(`✗ ${slug}/${f}\n    ${errors.join('\n    ')}`); }
    else { passed++; console.log(`✓ ${slug}/${f}`); }
  }
}
if (!only.size || only.has('use-cases')) {
  const dir = path.join(ROOT, 'examples/use-cases');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.cli')).sort()) {
    const errors = runTranscript(path.join(dir, f));
    cli(['CONFIG', 'SET', 'maxmemory-policy', 'noeviction']);
    cli(['CONFIG', 'SET', 'notify-keyspace-events', '']);
    if (errors.length) { failed++; console.log(`✗ use-cases/${f}\n    ${errors.join('\n    ')}`); }
    else { passed++; console.log(`✓ use-cases/${f}`); }
  }
}
// Deep dives (src/pages/learn/deep-dives/): the "Try it" transcripts.
if (!only.size || only.has('deep-dives')) {
  const dir = path.join(ROOT, 'examples/deep-dives');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.cli')).sort()) {
    const errors = runTranscript(path.join(dir, f));
    if (errors.length) { failed++; console.log(`✗ deep-dives/${f}\n    ${errors.join('\n    ')}`); }
    else { passed++; console.log(`✓ deep-dives/${f}`); }
  }
}
// Hero terminal on the home page (src/components/HeroTerminal.astro): each file is one scene.
if (!only.size || only.has('home')) {
  const dir = path.join(ROOT, 'examples/home');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.cli')).sort()) {
    const errors = runTranscript(path.join(dir, f));
    if (errors.length) { failed++; console.log(`✗ home/${f}\n    ${errors.join('\n    ')}`); }
    else { passed++; console.log(`✓ home/${f}`); }
  }
}
if (!only.size || only.has('cli-reference')) {
  for (const f of fs.readdirSync(CLI_DIR).filter((x) => x.endsWith('.sh')).sort()) {
    const { errors, note } = runCliSection(path.join(CLI_DIR, f));
    if (errors.length) { failed++; console.log(`✗ cli-reference/${f}\n    ${errors.join('\n    ')}`); }
    else { passed++; console.log(`✓ cli-reference/${f} (${note})`); }
  }
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
