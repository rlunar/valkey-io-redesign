// Every topic section with an "Available since" marker (src/lib/since-core.mjs),
// for the "New in recent releases" list on /topics/ and the docs list on
// release pages. Read from the imported Markdown at build time.
import fs from 'node:fs';
import path from 'node:path';
import { sinceSections } from './since-core.mjs';
import topicData from '../data/generated/topics.json';
import { compareVersions } from './support-core';

export interface SinceEntry { topic: string; topicTitle: string; heading: string; href: string; version: string; product?: string }

const DIR = path.resolve('src/content/docs/topics');
const topics = topicData.topics as Record<string, { title: string }>;

export const sinceEntries: SinceEntry[] = fs.readdirSync(DIR)
  .filter((f) => f.endsWith('.md'))
  .flatMap((f) => {
    const slug = f.replace(/\.md$/, '');
    return sinceSections(fs.readFileSync(path.join(DIR, f), 'utf8')).map((s) => ({
      topic: slug, topicTitle: topics[slug]?.title ?? slug, heading: s.heading, href: `/topics/${slug}/#${s.id}`, version: s.version, product: s.product,
    }));
  })
  .sort((a, b) => compareVersions(b.version, a.version) || a.topicTitle.localeCompare(b.topicTitle));

/** Valkey release lines with marked sections, newest first: [["9.2", entries], ...] */
export function byValkeyLine(limit = 3): [string, SinceEntry[]][] {
  const lines = [...new Set(sinceEntries.filter((e) => e.product === 'Valkey').map((e) => e.version))].slice(0, limit);
  return lines.map((v) => [v, sinceEntries.filter((e) => e.product === 'Valkey' && e.version === v)]);
}
