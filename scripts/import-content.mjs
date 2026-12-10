#!/usr/bin/env node
// Import real content into the mockup. Prototype of the ingestion step in
// docs/02-unified-site-plan.md: read source repos at their checked-out commit,
// normalize, validate, and write plain Markdown + JSON the site builds from.
//
// Usage: node scripts/import-content.mjs [--repos DIR] [--only commands,topics,blog,site,planet] [--offline]
//   --repos   directory holding the sibling checkouts (default: ../..)
//   --offline skip the network fetch for Planet and keep the last snapshot
//
// Sources:
//   commands  valkey-doc/commands/*.md + command JSON from valkey and the module repos
//   topics    valkey-doc/topics/*.md (+ images), grouped by valkey-doc/topics/index.md
//   blog      valkey-io.github.io/content/blog (+ authors, images)
//   site      valkey-io.github.io: releases, events, clients + integrations (_data/libraries), participants,
//             TSC, performance, Try Valkey, community subpages, connect, code of conduct
//   planet    https://planet.valkey.io/atom.xml
//
// Output is committed, so a deploy does not need the source checkouts.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parse as parseYaml } from 'yaml';
import { parse as parseToml } from 'smol-toml';
import { findOversizeSvgs, kb, HINT } from './lib/svg-size.mjs';
import { buildCommandPage, fixFences, frontmatter, normalizeSource, rewriteDocLinks, splitYamlFrontmatter, summarizeGroups } from './lib/commands.mjs';

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : dflt; };
const REPOS = path.resolve(opt('repos', '../..'));
const ONLY = new Set((opt('only', 'commands,topics,blog,site,planet')).split(','));
const OFFLINE = args.includes('--offline');
const ROOT = process.cwd();
const GEN = path.join(ROOT, 'src/data/generated');
const repo = (name) => path.join(REPOS, name);
const git = (dir, ...a) => { try { return execFileSync('git', ['-C', dir, ...a], { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
const sha = (dir) => git(dir, 'rev-parse', '--short', 'HEAD') || 'unknown';
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
const writeJson = (name, data) => write(path.join(GEN, name), JSON.stringify(data, null, 1) + '\n');
const rmrf = (dir) => fs.rmSync(dir, { recursive: true, force: true });
const copy = (from, to) => { if (fs.existsSync(from)) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); return true; } return false; };
const warnings = [];
const warn = (m) => warnings.push(m);
const sources = {};
// Full commit per source repo, so CI can check out the same inputs (see the drift check).
const commits = {};
const read = (f) => normalizeSource(fs.readFileSync(f, 'utf8'));

function importCommands(groupsJson) {
  const doc = repo('valkey-doc');
  const jsonDirs = [
    ['valkey', path.join(repo('valkey'), 'src/commands'), null],
    ['valkey-bloom', path.join(repo('valkey-bloom'), 'src/commands'), 'Valkey Bloom'],
    ['valkey-json', path.join(repo('valkey-json'), 'src/commands'), 'Valkey JSON'],
    ['valkey-search', path.join(repo('valkey-search'), 'src/commands'), 'Valkey Search'],
    ['valkey-large-object', path.join(repo('valkey-large-object'), 'src/commands'), 'Valkey Large Object'],
  ];
  for (const [n, d] of [...jsonDirs, ['valkey-doc', path.join(doc, 'x/x')]]) {
    const dir = path.dirname(path.dirname(d));
    sources[n] = sha(dir);
    commits[n] = git(dir, 'rev-parse', 'HEAD') || undefined;
  }

  const out = path.join(ROOT, 'src/content/docs/commands');
  rmrf(out);
  const list = [];
  // Every command with a valkey-doc page, plus commands that only have JSON
  // metadata (new commands whose docs are not merged yet, e.g. PH* path hash).
  const docFiles = new Set(fs.readdirSync(path.join(doc, 'commands')).filter((f) => f.endsWith('.md') && f !== 'index.md').map((f) => f.replace(/\.md$/, '')));
  const jsonOnly = new Set();
  for (const [, d] of jsonDirs) {
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d)) {
      const b = f.replace(/\.json$/, '');
      // Skip internal commands such as FT._DEBUG.
      if (f.endsWith('.json') && !docFiles.has(b) && !b.includes('._')) jsonOnly.add(b);
    }
  }
  for (const base of [...docFiles, ...jsonOnly].sort()) {
    const owners = jsonDirs.filter(([, d]) => fs.existsSync(path.join(d, `${base}.json`)));
    if (owners.length === 0) { warn(`command ${base}: no JSON metadata, skipped`); continue; }
    if (owners.length > 1) warn(`command ${base}: metadata in ${owners.map((o) => o[0]).join(' and ')}; using ${owners[0][0]}`);
    const [ownerRepo, dir, moduleName] = owners[0];
    const json = JSON.parse(read(path.join(dir, `${base}.json`)));
    const docBody = docFiles.has(base) ? splitYamlFrontmatter(read(path.join(doc, 'commands', `${base}.md`)))[1] : null;
    const { markdown, entry, images } = buildCommandPage({ base, json, ownerRepo, moduleName, groupsJson, docBody });
    for (const img of images) copy(path.join(doc, 'commands', img), path.join(ROOT, 'public/commands', img)) || warn(`command ${base}: missing image ${img}`);
    write(path.join(out, `${entry.slug}.md`), markdown);
    list.push(entry);
  }
  list.sort((a, b) => a.name.localeCompare(b.name));
  const groups = summarizeGroups(list, groupsJson);
  writeJson('commands.json', { groups, commands: list });
  return list.length;
}

// ------------------------------------------------------------------ topics
function importTopics() {
  const dir = path.join(repo('valkey-doc'), 'topics');
  const out = path.join(ROOT, 'src/content/docs/topics');
  rmrf(out);
  const topics = new Map();
  // Editorial flags from valkey-io.github.io config.toml: review_list shows an
  // "under review" note, publish_hold hides the content (same as the Zola site).
  let review = new Set();
  let hold = new Set();
  try {
    const cfg = parseToml(read(path.join(repo('valkey-io.github.io'), 'config.toml')));
    const slugOf = (p) => p.replace(/^\/topics\/|\/$/g, '');
    review = new Set((cfg.extra?.review_list ?? []).map(slugOf));
    hold = new Set((cfg.extra?.publish_hold ?? []).map(slugOf));
  } catch (e) { warn(`topics: could not read review_list/publish_hold (${e.message})`); }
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
    const flags = hold.has(slug)
      ? { banner: { content: 'This page is on hold and may be available after revisions.' } }
      : review.has(slug)
        ? { banner: { content: '<strong>This page is under review.</strong> It may be incorrect, contain invalid links, or need technical review, and may change substantially or be removed.' } }
        : {};
    if (hold.has(slug)) body = `This topic is being revised. See the source in [valkey-doc](https://github.com/valkey-io/valkey-doc/blob/main/topics/${f}).`;
    write(path.join(out, `${slug}.md`), frontmatter({
      title: String(title).replace(/^"|"$/g, ''),
      slug: `topics/${slug}`,
      description,
      editUrl: `https://github.com/valkey-io/valkey-doc/edit/main/topics/${f}`,
      ...flags,
    }) + fixFences(body.trim()) + src);
    topics.set(slug, { slug, title: String(title), description, ...(review.has(slug) ? { review: true } : {}), ...(hold.has(slug) ? { hold: true } : {}) });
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
  // Authors: every profile in content/authors, as a collection (bio = Markdown body).
  const authors = {};
  const authorsOut = path.join(ROOT, 'src/content/authors');
  rmrf(authorsOut);
  for (const f of fs.readdirSync(path.join(site, 'content/authors')).filter((x) => x.endsWith('.md') && x !== '_index.md')) {
    const id = f.replace(/\.md$/, '');
    const [y, bio] = splitYamlFrontmatter(read(path.join(site, 'content/authors', f)));
    authors[id] = { id, name: y.title ?? id, github: y.extra?.github, photo: y.extra?.photo };
    if (y.extra?.photo) copy(path.join(site, 'static', y.extra.photo), path.join(ROOT, 'public', y.extra.photo));
    const tsc = y.extra?.tsc ? { affiliation: y.extra.tsc.affiliation, position: y.extra.tsc.position } : undefined;
    write(path.join(authorsOut, `${id}.md`), frontmatter({ name: authors[id].name, github: authors[id].github, photo: authors[id].photo, tsc }) + bio.trim() + '\n');
  }
  const authorOf = (id) => { if (!authors[id]) { authors[id] = { id, name: id }; warn(`blog: unknown author ${id}`); } };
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

// -------------------------------------------------------------------- site
// Everything else on valkey.io: downloads/releases, events, clients, participants,
// leadership (TSC), performance, Try Valkey, community subpages and plain pages.
function importSite() {
  const site = repo('valkey-io.github.io');
  const content = path.join(site, 'content');
  sources['valkey-io.github.io'] = sha(site);
  // Zola front matter is TOML (+++) or YAML (---).
  const split = (raw) => {
    const t = raw.match(/^\+\+\+\s*\n([\s\S]*?)\n\+\+\+\s*\n?/);
    if (t) return [parseToml(t[1]), raw.slice(t[0].length)];
    return splitYamlFrontmatter(raw);
  };
  const load = (rel) => split(read(path.join(content, rel)));
  // Copy site-absolute assets (/img, /assets) that Markdown bodies reference.
  const assets = (md) => {
    for (const m of md.matchAll(/(?:\]\(|src="|href=")(\/(?:img|assets)\/[^)"\s]+)/g)) copy(path.join(site, 'static', m[1]), path.join(ROOT, 'public', m[1]));
    return md;
  };
  const pagesOut = path.join(ROOT, 'src/content/pages');
  rmrf(pagesOut);
  const page = (id, title, body, extra = {}) => write(path.join(pagesOut, `${id}.md`), frontmatter({ title, ...extra }) + assets(fixFences(body.trim())) + '\n');
  const counts = {};

  // Plain pages
  for (const [id, rel] of [['connect', 'connect.md'], ['participants', 'participants.md'], ['performance', 'performance.md'], ['leadership', 'leadership.md'], ['meetup-groups', 'community/meetup-groups.md']]) {
    const [fm, body] = load(rel);
    page(id, fm.title, body.replace(/^\s*#\s+.+\n/, ''), fm.description ? { description: fm.description } : {});
  }
  page('code-of-conduct', 'Code of Conduct', read(path.join(site, 'CODE_OF_CONDUCT.md')).replace(/^\s*#\s+.+\n/, ''));
  // Clients and integrations: the catalog in _data/libraries/ (valkey-io.github.io#602,
  // rendered by templates/libraries.html at /clients/ and /integrations/).
  // manifest.json lists entry files in display order; metadata.json defines the
  // client feature flags; _data/lang_colors.toml gives language badge colors.
  const libDir = path.join(site, '_data/libraries');
  const libManifest = JSON.parse(read(path.join(libDir, 'manifest.json')));
  const entry = (rel) => {
    const e = JSON.parse(read(path.join(libDir, rel)));
    return { id: path.basename(rel, '.json'), ...e, firstParty: (e.repository ?? '').startsWith('https://github.com/valkey-io/') };
  };
  const libraries = {
    features: JSON.parse(read(path.join(libDir, 'metadata.json'))).featureDescriptions,
    langColors: parseToml(read(path.join(site, '_data/lang_colors.toml'))),
    clients: libManifest.clients.map(entry),
    integrations: libManifest.integrations.map(entry),
  };
  writeJson('libraries.json', libraries);
  // The catalog behaviour (search, facets, Valkey toggle, sort, copy) is upstream's own script.
  copy(path.join(site, 'static/assets/js/libraries.js'), path.join(ROOT, 'public/assets/js/libraries.js'));
  copy(path.join(site, 'static/img/Valkey-logo.svg'), path.join(ROOT, 'public/img/Valkey-logo.svg'));
  rmrf(path.join(GEN, 'clients.json'));
  counts.clients = libraries.clients.length;
  counts.integrations = libraries.integrations.length;

  // Try Valkey (V86 emulator) pages
  for (const [id, rel] of [['try-valkey', 'try-valkey/_index.md'], ['try-valkey-pyconafrica-workshop', 'try-valkey/pyconafrica-workshop.md']]) {
    const [fm, body] = load(rel);
    page(id, fm.title, body, { stateFile: fm.extra?.state_file, fsBaseUrl: fm.extra?.filesystem_base_url, fsBaseFs: fm.extra?.filesystem_base_fs });
  }

  // Releases
  const relDir = path.join(content, 'download/releases');
  const releases = fs.readdirSync(relDir).filter((f) => /^v[\d-]+.*\.md$/.test(f)).map((f) => {
    const [fm, body] = split(read(path.join(relDir, f)));
    return { slug: f.replace(/\.md$/, ''), title: String(fm.title), date: new Date(fm.date).toISOString().slice(0, 10), ...fm.extra, notes: body.trim() };
  });
  const ver = (t) => t.split(/[.-]/).map((x) => (/^\d+$/.test(x) ? Number(x) : x));
  releases.sort((a, b) => {
    const [x, y] = [ver(a.tag), ver(b.tag)];
    for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i] - x[i];
    return (a.tag.includes('-') ? 1 : 0) - (b.tag.includes('-') ? 1 : 0) || b.date.localeCompare(a.date);
  });
  writeJson('releases.json', { releases });
  counts.releases = releases.length;

  // Events
  const evOut = path.join(ROOT, 'src/content/events');
  // Hand-written conference pages (`curated: true` in the front matter) survive a re-import.
  const keptEvents = fs.existsSync(evOut)
    ? fs.readdirSync(evOut).filter((f) => f.endsWith('.md')).map((f) => [f, fs.readFileSync(path.join(evOut, f), 'utf8')]).filter(([, t]) => /^curated: true$/m.test(t.split('\n---')[0]))
    : [];
  rmrf(evOut);
  const evDir = path.join(content, 'events');
  const evEntries = fs.readdirSync(evDir).flatMap((f) => {
    if (f.endsWith('.md') && f !== '_index.md') return [{ slug: f.replace(/\.md$/, ''), rel: `events/${f}`, dir: null }];
    if (fs.existsSync(path.join(evDir, f, 'index.md'))) return [{ slug: f, rel: `events/${f}/index.md`, dir: path.join(evDir, f) }];
    return [];
  });
  for (const { slug, rel, dir } of evEntries) {
    const f = `${slug}.md`;
    let [fm, body] = load(rel);
    if (dir) {
      // Co-located images are copied; other files (slide PDFs, tens of MB) stay on valkey.io.
      const isImg = (u) => /\.(png|jpe?g|gif|webp|svg)$/i.test(u);
      for (const x of fs.readdirSync(dir)) if (isImg(x)) copy(path.join(dir, x), path.join(ROOT, 'public/events', slug, x));
      body = body.replace(/(\]\(|src="|href=")\.?\/?((?!https?:|\/|#|mailto:)[^)"\s]+)/g, (all, a, u) => `${a}${isImg(u) ? `/events/${slug}/` : `https://valkey.io/events/${slug}/`}${u.replace(/^\.\//, '')}`);
    }
    write(path.join(evOut, f), frontmatter({
      title: fm.title,
      date: new Date(fm.date).toISOString().slice(0, 10),
      type: fm.extra?.event_type ?? 'first-party',
      location: fm.extra?.location,
      locationUrl: fm.extra?.location_url,
      externalUrl: fm.extra?.external_url,
      logo: fm.extra?.event_logo,
    }) + assets(body.trim()) + '\n');
    if (fm.extra?.event_logo) copy(path.join(site, 'static', fm.extra.event_logo), path.join(ROOT, 'public', fm.extra.event_logo));
    counts.events = (counts.events ?? 0) + 1;
  }

  for (const [f, text] of keptEvents) if (!fs.existsSync(path.join(evOut, f))) write(path.join(evOut, f), text);

  // Community subpages (conference welcome pages with cards)
  const comOut = path.join(ROOT, 'src/content/community');
  rmrf(comOut);
  for (const f of fs.readdirSync(path.join(content, 'community')).filter((x) => x.endsWith('.md') && !['_index.md', 'meetup-groups.md'].includes(x))) {
    const [fm, body] = load(`community/${f}`);
    write(path.join(comOut, f), frontmatter({ title: fm.title, description: fm.description, cards: fm.extra?.cards ?? [] }) + assets(body.trim()) + '\n');
    counts.communityPages = (counts.communityPages ?? 0) + 1;
  }

  // Participants (Markdown offering/company -> page body) and performance data
  const parts = parseYaml(read(path.join(site, '_data/participants.yml')));
  const pOut = path.join(ROOT, 'src/content/participants');
  rmrf(pOut);
  for (const p of parts) {
    const id = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (p.image?.path) copy(path.join(site, 'static', p.image.path), path.join(ROOT, 'public', p.image.path));
    const body = `${p.offering ? `### Valkey offering\n\n${p.offering.trim()}\n\n` : ''}### About the organization\n\n${String(p.company ?? '').trim()}\n`;
    write(path.join(pOut, `${id}.md`), frontmatter({ name: p.name, link: p.link, image: p.image?.path, alt: p.image?.alt ?? `${p.name} logo` }) + body);
  }
  counts.participants = parts.length;
  writeJson('perf.json', parseToml(read(path.join(site, '_data/perf.toml'))));
  return counts;
}

// -------------------------------------------------------------------- main
const groupsJson = JSON.parse(fs.readFileSync(path.join(repo('valkey-doc'), 'groups.json'), 'utf8'));
const report = {};
if (ONLY.has('commands')) report.commands = importCommands(groupsJson);
if (ONLY.has('topics')) report.topics = importTopics();
if (ONLY.has('blog')) report.blog = importBlog();
if (ONLY.has('site')) report.site = importSite();
if (ONLY.has('planet')) {
  try { report.planet = await importPlanet(); } catch (e) { warn(`${e.message}; kept previous snapshot`); report.planet = 'failed'; }
}
const manifestPath = path.join(GEN, 'manifest.json');
const prev = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
writeJson('manifest.json', { importedAt: new Date().toISOString(), sources: { ...prev.sources, ...sources }, commits: { ...prev.commits, ...commits }, counts: { ...prev.counts, ...report } });
console.log(JSON.stringify(report));
// Upstream sources may contain SVGs over the 500 KB project limit. Re-importing copies them back,
// so say so here; `pnpm check:svg` (run by test_mockup.sh and CI) fails until they are shrunk.
for (const { file, bytes } of findOversizeSvgs(path.join(ROOT, 'public'))) warn(`${path.relative(ROOT, file)} is ${kb(bytes)}: ${HINT}`);
if (warnings.length) console.log(`${warnings.length} warning(s):\n  ${warnings.slice(0, 40).join('\n  ')}${warnings.length > 40 ? '\n  ...' : ''}`);
