// Build-time search index for the search-ahead box. Static JSON, fetched once on
// first use. Later this same document list feeds the Valkey Search + Rust API.
import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import commandData from '../data/generated/commands.json';
import topicData from '../data/generated/topics.json';
import { getPosts } from '../lib/blog';
import type { SearchDoc } from '../lib/search-core';


export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const out: SearchDoc[] = [];

  // Commands: name, summary, group and module. Headings are skipped: 450+
  // pages share the same Reply/Examples sections, which only add noise.
  for (const c of commandData.commands) {
    out.push({
      kind: 'command',
      title: c.name,
      url: `/commands/${c.slug}/`,
      description: c.summary,
      keywords: [c.group, c.module ?? ''].filter(Boolean),
    });
  }

  // Topics, with their section headings and the index group they belong to.
  const groupOf = new Map<string, string>();
  for (const g of topicData.groups) for (const sec of g.sections) for (const t of sec.topics) groupOf.set(t, [g.title, sec.title].filter(Boolean).join(' '));
  for (const d of docs.filter((x) => x.id.startsWith('topics/'))) {
    const { headings } = await render(d);
    const slug = d.id.slice('topics/'.length);
    out.push({
      kind: 'topic',
      title: d.data.title,
      url: `/${d.id}/`,
      description: d.data.description,
      keywords: [groupOf.get(slug) ?? '', slug.replace(/-/g, ' ')].filter(Boolean),
      headings: headings.filter((h) => h.depth <= 3).map((h) => h.text).slice(0, 40),
    });
  }

  for (const p of await getPosts()) {
    out.push({
      kind: 'blog',
      title: p.data.title,
      url: `/blog/${p.id}/`,
      description: p.data.description,
      keywords: [p.data.category, ...(p.data.languages ?? [])],
      date: p.data.date.toISOString().slice(0, 10),
    });
  }

  const site: [string, string, string, string[]][] = [
    ['Get started', '/#get-started', 'Install Valkey with Docker, a package manager or from source.', ['install', 'download', 'docker', 'quickstart']],
    ['Valkey GLIDE', '/glide/', 'Official multi-language client with a Rust core.', ['client', 'python', 'java', 'node', 'go', 'csharp', 'php', 'driver']],
    ['Valkey Admin', '/valkey-admin/', 'Web and desktop UI to monitor and manage Valkey.', ['dashboard', 'gui', 'monitoring', 'key browser']],
    ['Spring Data Valkey', '/spring/', 'Spring Data module and Spring Boot starter.', ['java', 'spring boot', 'template']],
    ['Planet Valkey', '/planet/', 'Valkey posts from project, company and press feeds.', ['news', 'feeds', 'rss']],
    ['Community', '/community/', 'Contribute code, docs and content, speak at events.', ['contribute', 'slack', 'discussions', 'code of conduct']],
    ['Projects', '/projects/', 'Clients, tools, modules and community sites.', ['ecosystem', 'modules']],
    ['Blog', '/blog/', 'Releases, deep dives and how-tos.', ['news', 'posts']],
    ['All commands', '/commands/', 'Command reference.', ['reference']],
    ['All topics', '/topics/', 'Guides and concepts.', ['docs', 'documentation']],
  ];
  for (const [title, url, description, keywords] of site) out.push({ kind: 'page', title, url, description, keywords });

  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
};
