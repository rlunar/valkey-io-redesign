// Package the per-design builds (dist-designs/<name>/, from scripts/build-design.mjs) for hosting
// under /d/<name>/ on the main site's bucket, so reviewers can compare designs side by side.
//
// A full build is 150 MB per design, so each copy keeps only the HTML pages worth reviewing plus its own
// hashed /_astro assets. Everything else (images, fonts, JSON, the other pages) is shared with the main
// site: URLs to it stay root-relative. Links to pages that are included are prefixed with /d/<name>/,
// so navigation stays inside the design; links to pages that are not included go to the main site.
//
// Usage: node scripts/package-designs.mjs        Output: dist-designs-site/d/<name>/ (+ designs.json)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'dist-designs');
const OUT = path.join(ROOT, 'dist-designs-site', 'd');

const SAMPLE_COMMANDS = ['set', 'get', 'del', 'hset', 'lpush', 'xadd', 'zadd', 'expire', 'scan', 'ping', 'incr', 'publish', 'json.set', 'ft.search'];
const SAMPLE_TOPICS = ['acl', 'replication', 'persistence', 'data-types', 'cluster-tutorial', 'pubsub', 'transactions', 'security', 'lua-api', 'programmability'];
const BLOG_POSTS = 6;
const DROP_DIRS = new Set(['authors', 'events']); // large lists, little design value; the index pages stay

/** Routes ("/", "/blog/") of every built HTML page, excluding the pages dropped from the copy. */
function pickRoutes(dir) {
  const all = [];
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    const rel = String(f).split(path.sep).join('/');
    if (!rel.endsWith('index.html') && rel !== '404.html') continue;
    all.push(rel === '404.html' ? '/404.html' : '/' + rel.slice(0, -'index.html'.length));
  }
  const posts = all.filter((r) => /^\/blog\/[^/]+\/$/.test(r)).sort().reverse().slice(0, BLOG_POSTS);
  return new Set(all.filter((r) => {
    const parts = r.split('/').filter(Boolean);
    if (!parts.length || r === '/404.html') return true;
    const [top, second] = parts;
    if (parts.length === 1) return true;
    if (top === 'commands') return SAMPLE_COMMANDS.includes(second) && parts.length === 2;
    if (top === 'topics') return SAMPLE_TOPICS.includes(second) && parts.length === 2;
    if (top === 'blog') return posts.includes(r);
    if (DROP_DIRS.has(top)) return false;
    if (top === 'download') return parts.length <= 2 && (second === 'releases' || parts.length === 1);
    return true;
  }));
}

function rewrite(html, name, routes) {
  const prefix = `/d/${name}`;
  // Design-specific hashed assets (CSS, JS, island chunks): rewrite everywhere they are named.
  html = html.replace(/(["'(=])\/_astro\//g, `$1${prefix}/_astro/`);
  // Page links: only to pages that are part of this copy.
  html = html.replace(/\b(href|action)="(\/[^"#?]*)([?#][^"]*)?"/g, (m, attr, p, rest = '') => {
    if (p.startsWith('//') || p.startsWith(prefix + '/')) return m;
    return routes.has(p) ? `${attr}="${prefix}${p}${rest}"` : m;
  });
  return html;
}

fs.rmSync(path.join(ROOT, 'dist-designs-site'), { recursive: true, force: true });
const names = fs.readdirSync(SRC, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'valkey').map((d) => d.name).sort();
const summary = [];
for (const name of names) {
  const from = path.join(SRC, name);
  const to = path.join(OUT, name);
  const routes = pickRoutes(from);
  let bytes = 0;
  for (const r of routes) {
    const file = r === '/404.html' ? '404.html' : path.join(r.slice(1), 'index.html');
    const html = rewrite(fs.readFileSync(path.join(from, file), 'utf8'), name, routes);
    fs.mkdirSync(path.dirname(path.join(to, file)), { recursive: true });
    fs.writeFileSync(path.join(to, file), html);
    bytes += Buffer.byteLength(html);
  }
  // Own CSS/JS. url(/_astro/...) inside stylesheets needs the same prefix.
  fs.cpSync(path.join(from, '_astro'), path.join(to, '_astro'), { recursive: true });
  for (const f of fs.readdirSync(path.join(to, '_astro'))) {
    if (!f.endsWith('.css') && !f.endsWith('.js')) continue;
    const p = path.join(to, '_astro', f);
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/(["'(])\/_astro\//g, `$1/d/${name}/_astro/`));
  }
  summary.push({ name, pages: routes.size, mb: +(bytes / 1048576).toFixed(1) });
}
fs.writeFileSync(path.join(OUT, 'designs.json'), JSON.stringify(summary, null, 2));
const total = summary.reduce((n, s) => n + s.mb, 0);
console.table(summary);
console.log(`${names.length} designs, about ${total.toFixed(0)} MB of HTML. Output: ${path.relative(ROOT, OUT)}`);
