// Resolves the ids in src/data/use-cases.ts to real pages. Throws at build
// time when something does not exist, so a renamed topic or command fails the
// build instead of leaving a dead link.
import { getCollection } from 'astro:content';
import { useCases, type UseCase } from '../data/use-cases';
import commandData from '../data/generated/commands.json';
import topicData from '../data/generated/topics.json';
import libraries from '../data/generated/libraries.json';
import { glossary } from '../data/glossary.mjs';
import { getPosts } from './blog';

const snippets = import.meta.glob('../../examples/use-cases/*.cli', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const snippetText = (file: string) => Object.entries(snippets).find(([p]) => p.endsWith(`/${file}.cli`))?.[1];

export { useCases, type UseCase };

export async function resolveUseCase(u: UseCase) {
  const missing: string[] = [];
  const need = <T>(kind: string, id: string, v: T | undefined): T[] => { if (v === undefined) { missing.push(`${kind} "${id}"`); return []; } return [v]; };
  const topics = topicData.topics as Record<string, { title: string; description?: string }>;
  const cmds = new Map(commandData.commands.map((c) => [c.name, c]));
  const libs = new Map([...libraries.clients, ...libraries.integrations].map((l) => [l.id, l]));
  const tutorials = new Map((await getCollection('tutorials')).map((t) => [t.id, t]));
  const posts = new Map((await getPosts()).map((p) => [p.id, p]));
  const terms = new Map(glossary.map((g) => [g.id, g]));
  const resolved = {
    ...u,
    snippetText: u.snippet ? need('snippet', u.snippet.file, snippetText(u.snippet.file))[0] : undefined,
    tutorials: u.tutorials.flatMap((id) => need('tutorial', id, tutorials.get(id)).map((t) => ({ href: `/tutorials/${t.id}/`, title: t.data.title, text: t.data.description, level: t.data.level, meta: `${t.data.minutes} min · ${t.data.languages.join(', ')}` }))),
    guides: u.guides.flatMap((id) => need('topic', id, topics[id]).map((t) => ({ href: `/topics/${id}/`, title: t.title, text: t.description ?? '' }))),
    commands: u.commands.flatMap((n) => need('command', n, cmds.get(n)).map((c) => ({ href: `/commands/${c.slug}/`, name: c.name, summary: c.summary }))),
    integrations: [...u.integrations, ...(u.clients ?? [])].flatMap((id) => need('library', id, libs.get(id)).map((l) => ({ href: `/${libraries.clients.some((c) => c.id === id) ? 'clients' : 'integrations'}/#${id}`, name: l.name, text: l.description }))),
    blog: u.blog.flatMap((id) => need('blog post', id, posts.get(id))),
    glossary: u.glossary.flatMap((id) => need('glossary term', id, terms.get(id))),
  };
  if (missing.length) throw new Error(`Use case "${u.slug}" links to missing ${missing.join(', ')} (src/data/use-cases.ts)`);
  return resolved;
}
