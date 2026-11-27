// Sätteri hast plugin: an "Available since" badge under topic headings whose
// first paragraph starts with a version (rules in src/lib/since-core.mjs).
// "*Available since Valkey 8.0.*" on its own is replaced by the badge; a
// sentence such as "Starting with Valkey 9.2, roles ..." is kept and the badge
// goes above it. The badge is a sibling of the heading, not inside it, so the
// heading's anchor and its table-of-contents entry do not change.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isOnlyMarker, sinceFromText, sinceLabel } from './since-core.mjs';

const releases = JSON.parse(fs.readFileSync(new URL('../data/generated/releases.json', import.meta.url), 'utf8')).releases;
const latestLine = releases.find((r) => !r.tag.includes('-')).tag.split('.').slice(0, 2).join('.');
const HEADINGS = new Set(['h2', 'h3', 'h4']);

export function badgeNode(since, latest = latestLine) {
  const isNew = since.product !== 'Redis OSS' && since.version === latest;
  return {
    type: 'element',
    tagName: 'p',
    properties: { className: ['since-badge'] },
    children: [
      { type: 'element', tagName: 'span', properties: { className: ['since-label'] }, children: [{ type: 'text', value: 'Feature state' }] },
      { type: 'element', tagName: 'span', properties: { className: ['since-version'] }, children: [{ type: 'text', value: sinceLabel(since) }] },
      ...(isNew ? [{ type: 'element', tagName: 'span', properties: { className: ['since-new'] }, children: [{ type: 'text', value: 'New' }] }] : []),
    ],
  };
}

export function satteriSinceBadges() {
  return (factory) => {
    const file = factory.fileURL ? fileURLToPath(factory.fileURL) : '';
    if (!/[\\/]content[\\/]docs[\\/]topics[\\/][^\\/]+\.mdx?$/.test(file)) return null;
    return {
      name: 'valkey-since-badges',
      element: {
        filter: ['p'],
        visit(node, ctx) {
          const parent = ctx.parent(node);
          const i = ctx.indexOf(node);
          if (!parent || i === undefined) return;
          let k = i - 1;
          while (k >= 0 && parent.children[k].type === 'text' && !parent.children[k].value.trim()) k--;
          const prev = parent.children[k];
          if (!prev || prev.type !== 'element' || !HEADINGS.has(prev.tagName)) return;
          const text = ctx.textContent(node);
          const since = sinceFromText(text);
          if (!since) return;
          if (isOnlyMarker(text)) ctx.replaceNode(node, badgeNode(since));
          else ctx.insertBefore(node, badgeNode(since));
        },
      },
    };
  };
}
