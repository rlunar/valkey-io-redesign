// Pure transforms used by scripts/import-content.mjs to build command (and topic)
// pages from valkey-doc Markdown and the command JSON in valkey/src/commands/.
// No file system access here, so scripts/import-content.test.mjs can test it.
import { parse as parseYaml, stringify as toYaml } from 'yaml';

// Code fence languages: lowercase ("C" -> "c") and map aliases the highlighter lacks.
const FENCE_ALIAS = { conf: 'ini', 'valkey-cli': 'text', cli: 'text', redis: 'text' };
export const fixFences = (md) =>
  md.replace(/^(\s*(?:```|~~~))([A-Za-z][\w+-]*)/gm, (_, f, lang) => f + (FENCE_ALIAS[lang.toLowerCase()] ?? lang.toLowerCase()));

export const frontmatter = (data) => `---\n${toYaml(data, { lineWidth: 0 })}---\n`;

/** Strip a UTF-8 BOM, normalize CRLF and drop blank lines before front matter. */
export const normalizeSource = (text) => text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/^\s+(?=---|\+\+\+)/, '');

export function splitYamlFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return [{}, raw];
  return [parseYaml(m[1]) ?? {}, raw.slice(m[0].length)];
}

/**
 * Rewrite valkey-doc relative links to site URLs (same job as the Zola fix_links
 * macros). Relative image paths get `imagePrefix` and are added to `images`.
 */
export function rewriteDocLinks(md, { from, imagePrefix, images = new Set() }) {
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
  const fix = (url) => {
    const [p, hash = ''] = url.split('#');
    const h = hash ? `#${hash}` : '';
    let m;
    if ((m = p.match(/^https?:\/\/valkey\.io\/(topics|commands)\/([^/]+)\/?$/))) return `/${m[1]}/${m[2]}/${h}`;
    if (/^(https?:|mailto:|\/)/.test(p) || p === '') return url;
    if ((m = p.match(/^\.\.\/(commands|topics)\/([^/]+?)(\.md)?\/?$/))) return `/${m[1]}/${m[2].toLowerCase()}/${h}`;
    if ((m = p.match(/^\.\.\/(commands|topics)\/?$/))) return `/${m[1]}/${h}`;
    if (/^\.\.\/clients\/?/.test(p)) return `https://valkey.io/clients/${h}`;
    if (/^(?:\.\/)?index\.md$/.test(p)) return `/${from}/${h}`;
    if ((m = p.match(/^(?:\.\/)?([^/]+?)\.md$/))) return `/${from}/${m[1].toLowerCase()}/${h}`;
    return url;
  };
  md = md.replace(/(\]\()([^)\s]+)((?:\s+"[^"]*")?\))/g, (all, a, url, b) => `${a}${fix(url)}${b}`);
  md = md.replace(/^(\s*\[[^\]]+\]:\s*)(\S+)/gm, (all, a, url) => `${a}${fix(url)}`);
  return md;
}

/** Usage line from command JSON `arguments` (Zola macros/command.html arguments_parse). */
export function syntax(name, args = []) {
  const one = (a) => {
    let s;
    if (a.type === 'pure-token') s = a.token;
    else if (a.type === 'oneof') s = (a.arguments ?? []).map(one).join(' | ');
    else if (a.type === 'block') s = (a.arguments ?? []).map(one).join(' ');
    else s = a.display_text ?? a.name;
    if (a.token && a.type !== 'pure-token') s = `${a.token} ${s}`;
    if (a.type === 'oneof' && !a.optional) s = `<${s}>`;
    if (a.multiple) {
      // Repeat the item without its token unless the token repeats too (multiple_token).
      const item = a.multiple_token || a.type === 'pure-token' ? s : s.replace(new RegExp(`^${(a.token ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} `), '');
      s = `${s} [${item} ...]`;
    }
    if (a.optional) s = `[${s}]`;
    return s;
  };
  return [name, ...args.map(one)].join(' ');
}

/** Groups missing from valkey-doc/groups.json (new in the server, or module-only). */
export const GROUP_FALLBACK = {
  pathhash: { display: 'Path hash', description: 'Operations on the Path Hash data type' },
  sentinel: { display: 'Sentinel', description: 'Valkey Sentinel commands' },
  large_object: { display: 'Large object', description: 'Valkey Large Object module commands' },
};

/** groups.json keys use hyphens ("sorted-set"); command JSON uses underscores ("sorted_set"). */
export function resolveGroup(groupsJson, groupKey = 'generic') {
  const g = groupsJson[groupKey.replace(/_/g, '-')] ?? GROUP_FALLBACK[groupKey];
  return {
    name: g?.display ?? (groupKey.charAt(0).toUpperCase() + groupKey.slice(1)).replace(/[_-]/g, ' '),
    description: g?.description ?? '',
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cell = (t) => String(t ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

/** Arguments table and Reply list for a command that has JSON but no valkey-doc page. */
export function jsonOnlyBody(c) {
  const flat = [];
  const walk = (args, depth = 0) => (args ?? []).forEach((a) => {
    flat.push({ depth, a });
    if (a.arguments) walk(a.arguments, depth + 1);
  });
  walk(c.arguments);
  const hasSince = flat.some(({ a }) => a.since);
  const hasSummary = flat.some(({ a }) => a.summary);
  const argHead = `| Argument | Type |${hasSince ? ' Since |' : ''}${hasSummary ? ' Description |' : ''}\n|---|---|${hasSince ? '---|' : ''}${hasSummary ? '---|' : ''}`;
  const argRows = flat.map(({ depth, a }) => `| ${'&nbsp;&nbsp;'.repeat(depth)}\`${cell(a.token ?? a.display_text ?? a.name)}\` | ${cell(a.type)}${a.optional ? ', optional' : ''}${a.multiple ? ', multiple' : ''} |${hasSince ? ` ${cell(a.since ?? '')} |` : ''}${hasSummary ? ` ${cell(a.summary ?? '')} |` : ''}`);
  // Reply: the schema description, else each alternative's description or type.
  const replies = [];
  const typeOf = (x) => (x.const !== undefined ? `\`${x.const}\`` : x.type ?? '');
  const collect = (sch) => {
    if (!sch) return;
    const alts = sch.anyOf ?? sch.oneOf;
    if (sch.description) replies.push(`${typeOf(sch) ? `${typeOf(sch)}: ` : ''}${sch.description}`);
    else if (!alts && typeOf(sch)) replies.push(typeOf(sch));
    if (alts && !sch.description) alts.forEach(collect);
  };
  collect(c.reply_schema);
  return [
    c.summary ? `${c.summary}\n` : '',
    argRows.length ? `## Arguments\n\n${argHead}\n${argRows.join('\n')}\n` : '',
    replies.length ? `## Reply\n\n${replies.length > 1 ? 'One of the following:\n\n' : ''}${replies.map((r) => `- ${r}`).join('\n')}\n` : '',
  ].filter(Boolean).join('\n');
}

/**
 * Build one command page.
 * @param {object} o
 * @param {string} o.base        file name without extension, e.g. "cluster-info", "bf.add"
 * @param {object} o.json        parsed command JSON ({ "INFO": { container: "CLUSTER", ... } })
 * @param {string} o.ownerRepo   repo that owns the JSON, e.g. "valkey", "valkey-bloom"
 * @param {string|null} o.moduleName  "Valkey Bloom" etc. for module commands
 * @param {object} o.groupsJson  valkey-doc/groups.json
 * @param {string|null} o.docBody Markdown body from valkey-doc (front matter removed), or null
 * @returns {{ markdown: string, entry: object, images: Set<string> }}
 */
export function buildCommandPage({ base, json, ownerRepo, moduleName = null, groupsJson, docBody = null }) {
  const key = Object.keys(json)[0];
  const c = json[key];
  const name = c.container ? `${c.container} ${key}` : key;
  const slug = base.toLowerCase();
  const f = `${base}.md`;
  const hasDoc = docBody !== null;
  const { name: group } = resolveGroup(groupsJson, c.group ?? 'generic');
  const since = c.since ?? c.module_since ?? '';
  const deprecated = Boolean(c.deprecated_since) || (c.doc_flags ?? []).includes('DEPRECATED');
  const images = new Set();
  const body = hasDoc ? rewriteDocLinks(docBody, { from: 'commands', imagePrefix: '/commands/', images }) : jsonOnlyBody(c);

  const acl = (c.acl_categories ?? []).map((a) => `@${a.toLowerCase()}`);
  const meta = [
    since && `${moduleName ? `${moduleName} ` : 'Since '}${since}`,
    group,
    c.complexity && `Complexity: ${c.complexity}`,
    acl.length && `ACL: ${acl.join(' ')}`,
    deprecated && `Deprecated since ${c.deprecated_since ?? ''}`.trim(),
  ].filter(Boolean);
  const moduleRepo = moduleName ? `https://github.com/valkey-io/${ownerRepo}` : '';
  const head = [
    `<ul class="meta-strip">${meta.map((m) => `<li>${esc(m)}</li>`).join('')}${moduleRepo ? `<li><a href="${moduleRepo}">Module repo</a></li>` : ''}</ul>`,
    '',
    `<div class="syntax"><b>${esc(name)}</b>${esc(syntax(name, c.arguments).slice(name.length))}</div>`,
    '',
    c.replaced_by ? `:::caution[Deprecated]\nInstead of \`${name}\`, use ${c.replaced_by}.\n:::\n` : '',
  ].join('\n');
  const history = (c.history ?? []).length
    ? `\n\n## History\n\n| Version | Change |\n|---|---|\n${c.history.map(([v, t]) => `| ${v} | ${cell(t)} |`).join('\n')}\n`
    : '';
  const jsonUrl = `https://github.com/valkey-io/${ownerRepo}/blob/${ownerRepo === 'valkey' ? 'unstable' : 'main'}/src/commands/${base}.json`;
  const src = hasDoc
    ? `\n\n---\n\n<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/${f}">valkey-doc/commands/${f}</a> (CC BY-SA 4.0). Metadata: <a href="${jsonUrl}">${ownerRepo}/src/commands/${base}.json</a>.</p>\n`
    : `\n\n---\n\n<p class="doc-source">Generated from <a href="${jsonUrl}">${ownerRepo}/src/commands/${base}.json</a>.</p>\n`;
  const markdown = frontmatter({
    title: name,
    slug: `commands/${slug}`,
    description: c.summary ?? '',
    sidebar: { hidden: true },
    ...(hasDoc
      ? { editUrl: `https://github.com/valkey-io/valkey-doc/edit/main/commands/${f}` }
      : { editUrl: false, banner: { content: `No valkey-doc page yet. This reference is generated from the command metadata in <code>${ownerRepo}</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=${encodeURIComponent(key)}">look for an open docs PR</a>.` } }),
  }) + head + '\n' + fixFences(body.trim()) + history + src;

  const entry = { name, slug, group, groupKey: c.group ?? 'generic', since, module: moduleName ?? undefined, summary: c.summary ?? '', complexity: c.complexity ?? '', deprecated: deprecated || undefined, undocumented: !hasDoc || undefined };
  return { markdown, entry, images };
}

/** Group counts for commands.json, largest first. */
export function summarizeGroups(list, groupsJson) {
  const descs = {
    ...Object.fromEntries(Object.values(GROUP_FALLBACK).map((x) => [x.display, x.description])),
    ...Object.fromEntries(Object.values(groupsJson).map((x) => [x.display, x.description])),
  };
  const counts = list.reduce((m, c) => ((m[c.group] = (m[c.group] ?? 0) + 1), m), {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([g, n]) => ({ name: g, count: n, description: descs[g] ?? '' }));
}
