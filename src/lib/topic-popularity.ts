// "Popular documentation" without analytics: rank topics by how many other
// pages link to them. Counts distinct linking pages among topics, blog posts
// and tutorials (command pages are left out: every one links the protocol
// topic from its reply section). Links from a topic to itself or to a sibling
// with the same first word (large-object-* to large-object-*) do not count.
import fs from 'node:fs';
import path from 'node:path';

const CONTENT = path.resolve('src/content');
const LINK = /\]\((?:https:\/\/valkey\.io)?\/topics\/([a-z0-9.+_-]+?)\/?(?:#[^)]*)?\)/g;
const family = (slug: string) => slug.split('-')[0];

function files(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p) : /\.mdx?$/.test(e.name) ? [p] : [];
  });
}

/** [slug, number of pages linking to it], most linked first. */
export function inboundLinks(known: Set<string>): [string, number][] {
  const from = new Map<string, Set<string>>();
  const sources = [...files(path.join(CONTENT, 'docs/topics')), ...files(path.join(CONTENT, 'blog')), ...files(path.join(CONTENT, 'tutorials'))];
  for (const file of sources) {
    const isTopic = file.includes(`${path.sep}docs${path.sep}topics${path.sep}`);
    const self = path.basename(file).replace(/\.mdx?$/, '');
    for (const [, slug] of fs.readFileSync(file, 'utf8').matchAll(LINK)) {
      if (!known.has(slug) || (isTopic && (slug === self || family(slug) === family(self)))) continue;
      if (!from.has(slug)) from.set(slug, new Set());
      from.get(slug)!.add(file);
    }
  }
  return [...from].map(([slug, set]) => [slug, set.size] as [string, number]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
