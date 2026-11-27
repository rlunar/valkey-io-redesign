#!/usr/bin/env node
// Import real content into the mockup. Prototype of the ingestion step in
// docs/02-unified-site-plan.md: read source repos at their checked-out commit,
// normalize, validate, and write plain Markdown + JSON the site builds from.
//
// Usage: node scripts/import-content.mjs [--repos DIR] [--only commands,topics,blog,planet] [--offline]
//   --repos   directory holding the sibling checkouts (default: ../..)
//   --offline skip the network fetch for Planet and keep the last snapshot
//
// Sources:
//   commands  valkey-doc/commands/*.md + command JSON from valkey and the module repos
//   topics    valkey-doc/topics/*.md (+ images), grouped by valkey-doc/topics/index.md
//   blog      valkey-io.github.io/content/blog (+ authors, images)
//   planet    https://planet.valkey.io/atom.xml
//
// Output is committed, so a deploy does not need the source checkouts.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parse as parseYaml, stringify as toYaml } from 'yaml';
import { parse as parseToml } from 'smol-toml';

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : dflt; };
const REPOS = path.resolve(opt('repos', '../..'));
const ONLY = new Set((opt('only', 'commands,topics,blog,planet')).split(','));
const OFFLINE = args.includes('--offline');
const ROOT = process.cwd();
const GEN = path.join(ROOT, 'src/data/generated');
const repo = (name) => path.join(REPOS, name);
const sha = (dir) => { try { return execFileSync('git', ['-C', dir, 'rev-parse', '--short', 'HEAD']).toString().trim(); } catch { return 'unknown'; } };
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
const writeJson = (name, data) => write(path.join(GEN, name), JSON.stringify(data, null, 1) + '\n');
const rmrf = (dir) => fs.rmSync(dir, { recursive: true, force: true });
const copy = (from, to) => { if (fs.existsSync(from)) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); return true; } return false; };
// Code fence languages: lowercase ("C" -> "c") and map aliases the highlighter lacks.
const FENCE_ALIAS = { conf: 'ini', 'valkey-cli': 'text', cli: 'text', redis: 'text' };
const fixFences = (md) => md.replace(/^(\s*(?:```|~~~))([A-Za-z][\w+-]*)/gm, (_, f, lang) => f + (FENCE_ALIAS[lang.toLowerCase()] ?? lang.toLowerCase()));
const frontmatter = (data) => `---\n${toYaml(data, { lineWidth: 0 })}---\n`;
const warnings = [];
const warn = (m) => warnings.push(m);
const sources = {};
// Strip a UTF-8 BOM, normalize CRLF and drop blank lines before frontmatter.
const read = (f) => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/^\s+(?=---|\+\+\+)/, '');

function splitYamlFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return [{}, raw];
  return [parseYaml(m[1]) ?? {}, raw.slice(m[0].length)];
}

// Markdown link rewriting shared by commands and topics (valkey-doc conventions).
function rewriteDocLinks(md, { from, imagePrefix, images }) {
  // Images first: ![alt](foo.png) and <img src="foo.png"> relative to the doc.
  md = md.replace(/(!\[[^\]]*\]\()([^)\s]+)(\))/g, (all, a, url, b) => {
    if (/^(https?:|\/|#|data:)/.test(url)) return all;
    images.add(url.replace(/^\.\//, ''));
    return `${a}${imagePrefix}${url.replace(/^\.\//, '')}${b}`;
  });
  md = md.replace(/(<img[^>]*\ssrc=")([^"]+)(")/g, (all, a, url, b) => {
    if (/^(https?:|\/|data:)/.test(url)) return all;
    images.add(url.replace(/^\.\//, ''));
    return `${a}${imagePrefix}${url.replace(/^\.\//, '')}${b}`;
  });
  // Links: [text](target) and reference definitions [id]: target
  const fix = (url) => {
    const [p, hash = ''] = url.split('#');
    const h = hash ? `#${hash}` : '';
    let m;
    if ((m = p.match(/^https?:\/\/valkey\.io\/(topics|commands)\/([^/]+)\/?$/))) return `/${m[1]}/${m[2]}/${h}`;
    if (/^(https?:|mailto:|\/)/.test(p) || p === '') return url;
    if ((m = p.match(/^\.\.\/(commands|topics)\/([^/]+?)(\.md)?\/?$/))) return `/${m[1]}/${m[2].toLowerCase()}/${h}`;
    if ((m = p.match(/^\.\.\/(commands|topics)\/?$/))) return `/${m[1]}/${h}`;
    if ((m = p.match(/^\.\.\/clients\/?/))) return `https://valkey.io/clients/${h}`;
    if (/^(?:\.\/)?index\.md$/.test(p)) return `/${from}/${h}`;
    if ((m = p.match(/^(?:\.\/)?([^/]+?)\.md$/))) return `/${from}/${m[1].toLowerCase()}/${h}`;
    return url;
  };
  md = md.replace(/(\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g, (all, a, url, b) => `${a}${fix(url)}${b}`);
  md = md.replace(/^(\s*\[[^\]]+\]:\s*)(\S+)/gm, (all, a, url) => `${a}${fix(url)}`);
  return md;
}

// ---------------------------------------------------------------- commands
function syntax(name, args = []) {
  const one = (a) => {
    let s;
    if (a.type === 'pure-token') s = a.token;
    else if (a.type === 'oneof') s = (a.arguments ?? []).map(one).join(' | ');
    else if (a.type === 'block') s = (a.arguments ?? []).map(one).join(' ');
    else s = a.display_text ?? a.name;
    if (a.token && a.type !== 'pure-token') s = `${a.token} ${s}`;
    if (a.type === 'oneof' && !a.optional) s = `<${s}>`;
    if (a.multiple) s = `${s} [${a.multiple_token && a.token ? `${a.token} ` : ''}${a.type === 'block' || a.type === 'oneof' ? '...' : `${a.display_text ?? a.name} ...`}]`;
    if (a.optional) s = `[${s}]`;
    return s;
  };
  return [name, ...args.map(one)].join(' ');
}

function importCommands(groupsJson) {
  const doc = repo('valkey-doc');
  const jsonDirs = [
    ['valkey', path.join(repo('valkey'), 'src/commands'), null],
    ['valkey-bloom', path.join(repo('valkey-bloom'), 'src/commands'), 'Valkey Bloom'],
    ['valkey-json', path.join(repo('valkey-json'), 'src/commands'), 'Valkey JSON'],
    ['valkey-search', path.join(repo('valkey-search'), 'src/commands'), 'Valkey Search'],
    ['valkey-large-object', path.join(repo('valkey-large-object'), 'src/commands'), 'Valkey Large Object'],
  ];
  for (const [n, d] of jsonDirs) sources[n] = sha(path.dirname(path.dirname(d)));
  sources['valkey-doc'] = sha(doc);

  const out = path.join(ROOT, 'src/content/docs/commands');
  rmrf(out);
  const list = [];
  const files = fs.readdirSync(path.join(doc, 'commands')).filter((f) => f.endsWith('.md') && f !== 'index.md');
  for (const f of files) {
    const base = f.replace(/\.md$/, '');
    const owners = jsonDirs.filter(([, d]) => fs.existsSync(path.join(d, `${base}.json`)));
    if (owners.length === 0) { warn(`command ${base}: no JSON metadata, skipped`); continue; }
    if (owners.length > 1) warn(`command ${base}: metadata in ${owners.map((o) => o[0]).join(' and ')}; using ${owners[0][0]}`);
    const [ownerRepo, dir, moduleName] = owners[0];
    const json = JSON.parse(fs.readFileSync(path.join(dir, `${base}.json`), 'utf8'));
    const key = Object.keys(json)[0];
    const c = json[key];
    const name = c.container ? `${c.container} ${key}` : key;
    const slug = base.toLowerCase();
    const groupKey = c.group ?? 'generic';
    const group = groupsJson[groupKey]?.display ?? (groupKey.charAt(0).toUpperCase() + groupKey.slice(1)).replace(/_/g, ' ');
    const since = c.since ?? c.module_since ?? '';
    const deprecated = Boolean(c.deprecated_since) || (c.doc_flags ?? []).includes('DEPRECATED');
    const images = new Set();
    let [, body] = splitYamlFrontmatter(read(path.join(doc, 'commands', f)));
    body = rewriteDocLinks(body, { from: 'commands', imagePrefix: '/commands/', images });
    for (const img of images) copy(path.join(doc, 'commands', img), path.join(ROOT, 'public/commands', img)) || warn(`command ${base}: missing image ${img}`);

    const acl = (c.acl_categories ?? []).map((a) => `@${a.toLowerCase()}`);
    const meta = [
      since && `${moduleName ? `${moduleName} ` : 'Since '}${since}`,
      group,
      c.complexity && `Complexity: ${c.complexity}`,
      acl.length && `ACL: ${acl.join(' ')}`,
      deprecated && `Deprecated since ${c.deprecated_since ?? ''}`.trim(),
    ].filter(Boolean);
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const head = [
      `<ul class="meta-strip">${meta.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`,
      '',
      `<div class="syntax"><b>${esc(name)}</b>${esc(syntax(name, c.arguments).slice(name.length))}</div>`,
      '',
      c.replaced_by ? `:::caution[Deprecated]\nThis command is deprecated. Use ${c.replaced_by} instead.\n:::\n` : '',
    ].join('\n');
    const history = (c.history ?? []).length
      ? `\n\n## History\n\n| Version | Change |\n|---|---|\n${c.history.map(([v, t]) => `| ${v} | ${t.replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`).join('\n')}\n`
      : '';
    const src = `\n\n---\n\n<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/${f}">valkey-doc/commands/${f}</a> and <code>${ownerRepo}</code> command metadata. CC BY-SA 4.0.</p>\n`;
    write(path.join(out, `${slug}.md`), frontmatter({
      title: name,
      slug: `commands/${slug}`,
      description: c.summary ?? '',
      sidebar: { hidden: true },
    }) + head + '\n' + fixFences(body.trim()) + history + src);
    list.push({ name, slug, group, groupKey, since, module: moduleName ?? undefined, summary: c.summary ?? '', complexity: c.complexity ?? '', deprecated: deprecated || undefined });
  }
  list.sort((a, b) => a.name.localeCompare(b.name));
  const counts = list.reduce((m, c) => ((m[c.group] = (m[c.group] ?? 0) + 1), m), {});
  const groups = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([g, n]) => ({ name: g, count: n, description: Object.values(groupsJson).find((x) => x.display === g)?.description ?? '' }));
  writeJson('commands.json', { groups, commands: list });
  return list.length;
}

// ------------------------------------------------------------------ topics
function importTopics() {
  const dir = path.join(repo('valkey-doc'), 'topics');
  const out = path.join(ROOT, 'src/content/docs/topics');
  rmrf(out);
  const topics = new Map();
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md') && x !== 'index.md')) {
    const slug = f.replace(/\.md$/, '').toLowerCase();
    let [fm, body] = splitYamlFrontmatter(read(path.join(dir, f)));
    let title = fm.title;
    const h1 = body.match(/^\s*#\s+(.+)\s*$/m);
    if (!title && h1) title = h1[1];
    if (h1 && body.trimStart().startsWith('#') && !body.trimStart().startsWith('##')) body = body.replace(/^\s*#\s+.+\n/, '');
    if (!title) { warn(`topic ${slug}: no title, skipped`); continue; }
    const images = new Set();
    body = rewriteDocLinks(body, { from: 'topics', imagePrefix: '/topics/', images });
    for (const img of images) copy(path.join(dir, img), path.join(ROOT, 'public/topics', img)) || warn(`topic ${slug}: missing image ${img}`);
    const description = String(fm.description ?? '').trim();
    const src = `\n\n---\n\n<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/topics/${f}">valkey-doc/topics/${f}</a>. CC BY-SA 4.0.</p>\n`;
    write(path.join(out, `${slug}.md`), frontmatter({ title: String(title).replace(/^"|"$/g, ''), slug: `topics/${slug}`, description }) + fixFences(body.trim()) + src);
    topics.set(slug, { slug, title: String(title), description });
  }

  // Groups from topics/index.md: "## 2. Developer Guide" > "### Core Concepts" > "* [Label](file.md)"
  const index = fs.readFileSync(path.join(dir, 'index.md'), 'utf8');
  const groups = [];
  let g = null;
  let sub = null;
  const used = new Set();
  for (const line of index.split('\n')) {
    let m;
    if ((m = line.match(/^##\s+(?:\d+\.\s*)?(.+?)\s*$/)) && !line.startsWith('###')) { g = { title: m[1], sections: [] }; groups.push(g); sub = null; continue; }
    if ((m = line.match(/^###\s+(.+?)\s*$/)) && g) { sub = { title: m[1], topics: [] }; g.sections.push(sub); continue; }
    if ((m = line.match(/^\s*[*-]\s+.*?\[([^\]]+)\]\(([^)#]+?)\.md(?:#[^)]*)?\)/)) && g) {
      const slug = m[2].replace(/^\.\//, '').toLowerCase();
      if (!topics.has(slug) || used.has(slug)) continue;
      if (!sub) { sub = { title: '', topics: [] }; g.sections.push(sub); }
      sub.topics.push(slug);
      used.add(slug);
    }
  }
  const rest = [...topics.keys()].filter((s) => !used.has(s)).sort();
  if (rest.length) groups.push({ title: 'More topics', sections: [{ title: '', topics: rest }] });
  const clean = groups.map((x) => ({ ...x, sections: x.sections.filter((s) => s.topics.length) })).filter((x) => x.sections.length);
  writeJson('topics.json', { groups: clean, topics: Object.fromEntries(topics) });
  return topics.size;
}

// -------------------------------------------------------------------- blog
function importBlog() {
  const site = repo('valkey-io.github.io');
  sources['valkey-io.github.io'] = sha(site);
  const blogDir = path.join(site, 'content/blog');
  const out = path.join(ROOT, 'src/content/blog');
  // Keep hand-written mockup posts (no `source` field); replace imported ones.
  for (const f of fs.existsSync(out) ? fs.readdirSync(out) : []) {
    const p = path.join(out, f);
    if (fs.readFileSync(p, 'utf8').includes('\nsource: valkey-io/')) fs.rmSync(p);
  }
  const authors = {};
  const authorOf = (id) => {
    if (authors[id]) return;
    const f = path.join(site, 'content/authors', `${id}.md`);
    if (!fs.existsSync(f)) { authors[id] = { id, name: id }; warn(`blog: unknown author ${id}`); return; }
    const [y] = splitYamlFrontmatter(fs.readFileSync(f, 'utf8'));
    authors[id] = { id, name: y.title ?? id, github: y.extra?.github, photo: y.extra?.photo };
    if (y.extra?.photo) copy(path.join(site, 'static', y.extra.photo), path.join(ROOT, 'public', y.extra.photo));
  };
  const entries = fs.readdirSync(blogDir).flatMap((f) => {
    const p = path.join(blogDir, f);
    if (fs.statSync(p).isDirectory() && fs.existsSync(path.join(p, 'index.md'))) return [{ name: f, file: path.join(p, 'index.md'), dir: p }];
    if (f.endsWith('.md') && f !== '_index.md' && f !== 'README.md') return [{ name: f.replace(/\.md$/, ''), file: p, dir: null }];
    return [];
  });
  let n = 0;
  const now = Date.now();
  for (const e of entries) {
    const raw = read(e.file);
    const m = raw.match(/^\+\+\+\s*\n([\s\S]*?)\n\+\+\+\s*\n?/);
    if (!m) { warn(`blog ${e.name}: no TOML frontmatter`); continue; }
    let fm;
    try { fm = parseToml(m[1]); } catch (err) { warn(`blog ${e.name}: bad TOML (${err.message.split('\n')[0]})`); continue; }
    if (fm.draft) continue;
    if (Date.parse(fm.date) > now) continue; // scheduled, not published yet
    const slug = fm.slug ?? e.name.replace(/^\d{4}-\d{1,2}-\d{1,2}-/, '');
    let body = raw.slice(m[0].length);
    // Zola youtube shortcode -> privacy-friendly embed
    body = body.replace(/\{\{\s*youtube\(\s*id\s*=\s*"([^"]+)"[^)]*\)\s*\}\}/g, (_, id) =>
      `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" loading="lazy" allowfullscreen></iframe></div>`);
    if (/\{\{|\{%/.test(body.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, ''))) warn(`blog ${slug}: unhandled Zola shortcode left in body`);
    // Co-located images move to /blog/<slug>/...
    if (e.dir) {
      const rel = (url) => !/^(https?:|\/|#|data:|mailto:)/.test(url);
      body = body.replace(/(!\[[^\]]*\]\()([^)\s]+)/g, (all, a, url) => (rel(url) ? `${a}/blog/${slug}/${url.replace(/^\.\//, '')}` : all));
      body = body.replace(/(<img[^>]*\ssrc=")([^"]+)/g, (all, a, url) => (rel(url) ? `${a}/blog/${slug}/${url.replace(/^\.\//, '')}` : all));
      for (const f of fs.readdirSync(e.dir, { recursive: true })) {
        const p = path.join(e.dir, f);
        if (fs.statSync(p).isFile() && !f.endsWith('.md')) copy(p, path.join(ROOT, 'public/blog', slug, f));
      }
    }
    for (const mm of body.matchAll(/\((\/assets\/[^)\s"]+)\)|(?:src|href)="(\/assets\/[^"]+)"/g)) copy(path.join(site, 'static', mm[1] ?? mm[2]), path.join(ROOT, 'public', mm[1] ?? mm[2]));
    const image = fm.extra?.featured_image;
    if (image) copy(path.join(site, 'static', image), path.join(ROOT, 'public', image));
    (fm.authors ?? []).forEach(authorOf);
    const category = fm.taxonomies?.blog_type?.[0] ?? 'Announcements';
    write(path.join(out, `${slug}.md`), frontmatter({
      title: fm.title,
      description: fm.description ?? '',
      date: new Date(fm.date).toISOString().slice(0, 10),
      authors: fm.authors ?? [],
      category,
      image,
      featured: Boolean(fm.extra?.featured) || undefined,
      source: `valkey-io/valkey-io.github.io/content/blog/${path.relative(blogDir, e.file)}`,
    }) + fixFences(body.trimStart()));
    n++;
  }
  const prior = fs.existsSync(path.join(ROOT, 'src/data/legacy/authors.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/legacy/authors.json'), 'utf8')) : {};
  write(path.join(ROOT, 'src/data/legacy/authors.json'), JSON.stringify({ ...authors, mockup: prior.mockup ?? { id: 'mockup', name: 'Valkey docs team (mockup)' } }, null, 2) + '\n');
  return n;
}

// ------------------------------------------------------------------ planet
const decode = (s) => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d))).replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&amp;/g, '&');
const text = (html) => decode(decode(html).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

async function importPlanet() {
  const target = path.join(GEN, 'planet.json');
  if (OFFLINE) return fs.existsSync(target) ? 'kept snapshot' : 'no snapshot';
  const res = await fetch('https://planet.valkey.io/atom.xml', { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`planet: HTTP ${res.status}`);
  const xml = await res.text();
  const tag = (s, t) => s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`))?.[1] ?? '';
  const items = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const url = e.match(/<link[^>]*href="([^"]+)"/)?.[1] ?? '';
    const summary = text(tag(e, 'content') || tag(e, 'summary'));
    return {
      title: text(tag(e, 'title')),
      url: /^https?:\/\//.test(url) ? url : '',
      date: tag(e, 'updated') || tag(e, 'published'),
      source: text(tag(tag(e, 'author'), 'name')),
      sourceUrl: ((u) => (/^https?:\/\//.test(u) ? u : ''))(text(tag(tag(e, 'author'), 'uri'))),
      summary: summary.length > 280 ? `${summary.slice(0, 277).replace(/\s+\S*$/, '')}…` : summary,
    };
  }).filter((i) => i.title && i.url);
  writeJson('planet.json', { fetched: new Date().toISOString(), feed: 'https://planet.valkey.io/atom.xml', items });
  return items.length;
}

// -------------------------------------------------------------------- main
const groupsJson = JSON.parse(fs.readFileSync(path.join(repo('valkey-doc'), 'groups.json'), 'utf8'));
const report = {};
if (ONLY.has('commands')) report.commands = importCommands(groupsJson);
if (ONLY.has('topics')) report.topics = importTopics();
if (ONLY.has('blog')) report.blog = importBlog();
if (ONLY.has('planet')) {
  try { report.planet = await importPlanet(); } catch (e) { warn(`${e.message}; kept previous snapshot`); report.planet = 'failed'; }
}
const manifestPath = path.join(GEN, 'manifest.json');
const prev = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
writeJson('manifest.json', { importedAt: new Date().toISOString(), sources: { ...prev.sources, ...sources }, counts: { ...prev.counts, ...report } });
console.log(JSON.stringify(report));
if (warnings.length) console.log(`${warnings.length} warning(s):\n  ${warnings.slice(0, 40).join('\n  ')}${warnings.length > 40 ? '\n  ...' : ''}`);
