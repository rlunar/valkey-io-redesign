// Astro glue for the agent-facing files: Markdown copies of commands, topics
// and blog posts, their indexes, and the /api/*.json data. Pure formatting is
// in agent-core.ts.
import { getCollection, type CollectionEntry } from 'astro:content';
import commandData from '../data/generated/commands.json';
import topicData from '../data/generated/topics.json';
import { getPosts, authorOf, type Post } from './blog';
import { toAgentMarkdown } from './agent-core';

export const SITE = 'https://valkey.io';
const abs = (path: string) => new URL(path, SITE).href;

export type DocEntry = CollectionEntry<'docs'>;

/** Starlight docs entries under commands/ or topics/, keyed by slug. */
export async function docsUnder(prefix: 'commands' | 'topics'): Promise<{ slug: string; entry: DocEntry }[]> {
  const all = await getCollection('docs');
  return all
    .filter((e) => e.id.startsWith(`${prefix}/`))
    .map((entry) => ({ slug: entry.id.slice(prefix.length + 1), entry }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

export const docMarkdown = (prefix: 'commands' | 'topics', slug: string, e: DocEntry) =>
  toAgentMarkdown({ title: e.data.title, description: e.data.description, canonical: abs(`/${prefix}/${slug}/`), body: e.body ?? '' });

export const postMarkdown = (p: Post) =>
  toAgentMarkdown({
    title: p.data.title,
    description: p.data.description,
    canonical: abs(`/blog/${p.id}/`),
    meta: [`Published: ${p.data.date.toISOString().slice(0, 10)}`, `Authors: ${p.data.authors.map((a) => authorOf(a).name).join(', ') || 'Valkey'}`, `Category: ${p.data.category}`],
    body: p.body ?? '',
  });

export const markdownResponse = (text: string) => new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
export const jsonResponse = (data: unknown) => new Response(JSON.stringify(data, null, 1) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });

// ---- Data for the indexes and the JSON API -------------------------------------------

export function commandList() {
  return commandData.commands.map((c) => ({ ...c, url: `/commands/${c.slug}/`, markdown: `/commands/${c.slug}.md` }));
}

export function topicGroups() {
  const topics = topicData.topics as Record<string, { slug: string; title: string; description?: string }>;
  return topicData.groups.map((g) => ({
    title: g.title,
    sections: g.sections.map((s) => ({
      title: s.title,
      topics: s.topics.filter((slug) => topics[slug]).map((slug) => ({ ...topics[slug], url: `/topics/${slug}/`, markdown: `/topics/${slug}.md` })),
    })),
  }));
}

export async function postList() {
  return (await getPosts()).map((p) => ({
    slug: p.id,
    title: p.data.title,
    description: p.data.description,
    date: p.data.date.toISOString().slice(0, 10),
    category: p.data.category,
    authors: p.data.authors.map((a) => authorOf(a).name),
    url: `/blog/${p.id}/`,
    markdown: `/blog/${p.id}.md`,
  }));
}

export { commandData };
