// Entry point for agents and tools: what data the site publishes and where.
import type { APIRoute } from 'astro';
import manifest from '../../data/generated/manifest.json';
import { DOCS_LICENSE } from '../../lib/agent-core';
import { jsonResponse } from '../../lib/agent';

export const GET: APIRoute = () => jsonResponse({
  name: 'Valkey',
  description: 'Valkey: open source (BSD-3-Clause), high-performance key/value datastore. A Linux Foundation project.',
  site: 'https://valkey.io/',
  mockup: 'Design mockup of valkey.io. Content is imported from the valkey-io repositories; some pages use placeholder text.',
  license: { docs: DOCS_LICENSE, docsName: 'CC BY-SA 4.0', code: 'https://github.com/valkey-io/valkey/blob/unstable/COPYING' },
  importedAt: manifest.importedAt,
  sources: manifest.commits,
  endpoints: [
    { path: '/llms.txt', type: 'text/markdown', description: 'Overview for language models, with links to Markdown copies of the docs.' },
    { path: '/api/commands.json', type: 'application/json', description: 'Every command: name, group, since, summary, complexity, page and Markdown URLs.' },
    { path: '/api/topics.json', type: 'application/json', description: 'Documentation topics by group and section, with page and Markdown URLs.' },
    { path: '/api/blog.json', type: 'application/json', description: 'Blog posts, newest first: title, date, authors, category, page and Markdown URLs.' },
    { path: '/search-index.json', type: 'application/json', description: 'Search index used by the site search: commands, topics, posts and pages.' },
    { path: '/commands.md', type: 'text/markdown', description: 'Command index. Each command also has /commands/<slug>.md.' },
    { path: '/topics.md', type: 'text/markdown', description: 'Topic index. Each topic also has /topics/<slug>.md.' },
    { path: '/blog.md', type: 'text/markdown', description: 'Blog index. Each post also has /blog/<slug>.md.' },
    { path: '/atom.xml', type: 'application/atom+xml', description: 'Blog feed.' },
    { path: '/sitemap-index.xml', type: 'application/xml', description: 'Sitemap of every HTML page.' },
  ],
});
