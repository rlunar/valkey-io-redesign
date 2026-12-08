#!/usr/bin/env node
// Serves out/replay/ on 127.0.0.1 (loopback only) so the replay page can load
// its files. Usage: node serve-replay.mjs [--port 4410] [--dir out/replay]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';

const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i === -1 ? d : process.argv[i + 1]; };
const port = Number(arg('port', 4410));
const root = path.resolve(arg('dir', 'out/replay'));
if (!fs.existsSync(path.join(root, 'index.html'))) { console.error(`No replay in ${root}. Run: npm run record`); process.exit(1); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.json': 'application/json' };

const COMPRESS = new Set(['.html', '.js', '.css', '.json', '.svg']);

http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(root, rel.endsWith('/') ? `${rel}index.html` : rel);
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  // The recording links to site pages (canonical, prefetch, anchors) that are not copied: answer quietly.
  if (rel.startsWith('/site/') && (rel.endsWith('/') || !path.extname(rel))) { res.writeHead(204).end(); return; }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404).end('not found'); return; }
  const ext = path.extname(file);
  const headers = { 'Content-Type': TYPES[ext] ?? 'application/octet-stream' };
  const gzip = COMPRESS.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');
  if (gzip) headers['Content-Encoding'] = 'gzip';
  res.writeHead(200, headers);
  const stream = fs.createReadStream(file);
  (gzip ? stream.pipe(zlib.createGzip({ level: 6 })) : stream).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`Replay: http://127.0.0.1:${port}/  (Ctrl+C to stop)`));
