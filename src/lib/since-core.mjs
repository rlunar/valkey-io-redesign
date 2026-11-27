// "Available since" badges for topic sections (kubernetes.io "Feature state"
// style), read from what valkey-doc already writes under a heading:
//   ## Dual-channel replication
//   *Available since Valkey 8.0.*
//   ## Roles
//   Starting with Valkey 9.2, permissions can be defined once ...
// Only a version at the START of the first paragraph under a heading counts:
// a mention later in a paragraph is usually about one detail of the section,
// not the section itself ("The pattern slot optimization is introduced in 8.0").
// Pure functions; used by the Sätteri plugin (src/lib/since-badges.mjs) and by
// the "New in recent releases" lists (src/lib/since-index.ts).

const LEAD = /^[*_\s]*(?:Available since|Available starting (?:with|from|in)|Starting (?:with|from|in)|Since|Introduced in|New in|Added in)\s+(Valkey|Redis OSS|Redis)?\s*(?:version\s+)?v?(\d+\.\d+)(?:\.\d+)?\b/i;

/** { product, version } when `text` starts with a version marker, else null. */
export function sinceFromText(text = '') {
  const m = text.trim().match(LEAD);
  if (!m) return null;
  const product = m[1] ? (m[1].toLowerCase() === 'valkey' ? 'Valkey' : 'Redis OSS') : undefined;
  return { product, version: m[2] };
}

/** True when the paragraph is only the marker ("*Available since Valkey 8.0.*"), so the badge can replace it. */
export function isOnlyMarker(text = '') {
  return /^[*_\s]*(?:Available since|Available starting (?:with|from|in)|Since|New in|Added in|Introduced in)\s+(?:Valkey|Redis OSS|Redis)?\s*(?:version\s+)?v?\d+\.\d+(?:\.\d+)?\.?[*_\s]*$/i.test(text.trim());
}

export const sinceLabel = ({ product, version }) => `Since ${product ? `${product} ` : ''}${version}`;

/** github-slugger compatible heading ids (what Astro gives headings). */
export function slugify(text) {
  return text.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
}

/** Markdown inline code/emphasis stripped to the text a reader sees. */
export const plainText = (md) => md.replace(/`([^`]*)`/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_]/g, '').trim();

/**
 * Sections with a version marker in a Markdown document:
 * [{ heading, id, depth, product, version }]
 */
export function sinceSections(markdown) {
  const lines = markdown.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
  const out = [];
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*(```|~~~)/.test(lines[i])) fence = !fence;
    const h = !fence && lines[i].match(/^(#{2,4})\s+(.+?)\s*#*\s*$/);
    if (!h) continue;
    let j = i + 1;
    while (j < lines.length && !lines[j].trim()) j++;
    const para = [];
    while (j < lines.length && lines[j].trim() && !/^(#|\s*```)/.test(lines[j])) para.push(lines[j++]);
    const since = sinceFromText(plainText(para.join(' ')));
    if (since) {
      const heading = plainText(h[2]);
      out.push({ heading, id: slugify(heading), depth: h[1].length, ...since });
    }
  }
  return out;
}
