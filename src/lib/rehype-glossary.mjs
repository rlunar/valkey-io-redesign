// Glossary marks: on topic and tutorial pages, turn the first mention of each
// glossary term into a link to /glossary/#id that carries its one-line
// definition (data-gloss). src/components/GlossaryTips.astro shows it as a
// tooltip on hover and keyboard focus; without JavaScript it is a plain link.
//
// Rules: only text outside links, code, headings and similar; whole words only;
// each term once per page; at most MAX_MARKS per page; never the term a page is
// about (no link from /topics/acl/ back to the ACL entry pointing at itself).
//
// Astro 7 renders Markdown with Sätteri, so the build uses `satteriGlossary()`
// (a Sätteri hast plugin, registered in astro.config.mjs). `markTree()` applies
// the same marker to a plain hast tree and is what the unit tests exercise.
import { fileURLToPath } from 'node:url';
import { autoPhrases, caseSensitive, glossary } from '../data/glossary.mjs';

const MAX_MARKS = 12;
const SKIP = new Set(['a', 'code', 'pre', 'kbd', 'samp', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'script', 'style', 'svg', 'abbr', 'button', 'select', 'textarea', 'figcaption']);
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const classes = (node) => { const c = node.properties?.className ?? node.properties?.class; return Array.isArray(c) ? c : typeof c === 'string' ? c.split(/\s+/) : []; };
const skipped = (el) => el.type === 'element' && (SKIP.has(el.tagName) || classes(el).includes('no-gloss'));

/** Page URL for a content file, e.g. .../content/docs/topics/acl.md -> /topics/acl/ */
export function pageUrl(file = '') {
  const p = file.replace(/\\/g, '/');
  const m = p.match(/\/content\/docs\/(topics\/[^/]+?)\.mdx?$/) ?? p.match(/\/content\/(tutorials\/[^/]+?)\.mdx?$/);
  return m ? `/${m[1]}/` : undefined;
}

/** Should this content file get glossary marks? */
export const wantsGlossary = (file = '') => !!pageUrl(file);

/**
 * One page's marker. `split(text)` returns the hast nodes that replace a text
 * node (text and glossary links), or null when nothing in it is marked.
 */
export function createMarker({ terms = glossary, selfUrl, max = MAX_MARKS } = {}) {
  const phrases = autoPhrases(terms).filter(({ term }) => !selfUrl || term.link?.split('#')[0] !== selfUrl);
  const re = phrases.length ? new RegExp(`(?<![\\w-])(${phrases.map((p) => escape(p.phrase)).join('|')})(?![\\w-])`, 'gi') : null;
  const byLower = new Map();
  for (const p of phrases) {
    const k = p.phrase.toLowerCase();
    if (!byLower.has(k)) byLower.set(k, []);
    byLower.get(k).push(p);
  }
  const done = new Set();
  const marked = [];
  const full = () => marked.length >= max;

  function split(text) {
    if (!re || full()) return null;
    const parts = [];
    let pos = 0;
    re.lastIndex = 0;
    for (let m; !full() && (m = re.exec(text)); ) {
      const hit = byLower.get(m[1].toLowerCase()).find((p) => !done.has(p.term.id) && (!caseSensitive(p.phrase) || p.phrase === m[1]));
      if (!hit) continue;
      done.add(hit.term.id);
      marked.push(hit.term.id);
      if (m.index > pos) parts.push({ type: 'text', value: text.slice(pos, m.index) });
      parts.push({
        type: 'element',
        tagName: 'a',
        properties: { href: `/glossary/#${hit.term.id}`, className: ['gloss'], dataGloss: hit.term.short, dataTerm: hit.term.term },
        children: [{ type: 'text', value: m[1] }],
      });
      pos = m.index + m[1].length;
    }
    if (!parts.length) return null;
    if (pos < text.length) parts.push({ type: 'text', value: text.slice(pos) });
    return parts;
  }
  return { split, full, marked };
}

/** Mark a plain hast tree in place. Returns the ids marked, in order. */
export function markTree(tree, options) {
  const marker = createMarker(options);
  const walk = (node) => {
    if (!node.children) return;
    for (let i = 0; i < node.children.length && !marker.full(); i++) {
      const child = node.children[i];
      if (child.type === 'element') { if (!skipped(child)) walk(child); continue; }
      if (child.type !== 'text') continue;
      const parts = marker.split(child.value);
      if (parts) { node.children.splice(i, 1, ...parts); i += parts.length - 1; }
    }
  };
  walk(tree);
  return marker.marked;
}

/** Sätteri hast plugin (markdown.processor: satteri({ hastPlugins: [satteriGlossary()] })). */
export function satteriGlossary() {
  return (factory) => {
    const file = factory.fileURL ? fileURLToPath(factory.fileURL) : '';
    if (!wantsGlossary(file)) return null;
    const marker = createMarker({ selfUrl: pageUrl(file) });
    return {
      name: 'valkey-glossary',
      text(node, ctx) {
        if (marker.full()) return;
        for (let p = ctx.parent(node); p; p = ctx.parent(p)) if (skipped(p)) return;
        const parts = marker.split(node.value);
        if (parts) ctx.replaceNode(node, parts);
      },
    };
  };
}
