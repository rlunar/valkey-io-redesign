// /llms.txt (https://llmstxt.org/): a short map of the site for language models
// and agents, pointing at the Markdown copies (/topics.md, /commands.md, ...).
import type { APIRoute } from 'astro';
import { llmsTxt } from '../lib/agent-core';
import { commandList, postList, topicGroups } from '../lib/agent';

export const GET: APIRoute = async () => {
  const groups = topicGroups();
  const topicCount = groups.reduce((n, g) => n + g.sections.reduce((m, s) => m + s.topics.length, 0), 0);
  const posts = await postList();
  const text = llmsTxt({
    title: 'Valkey',
    summary: 'Valkey is an open source (BSD-3-Clause), in-memory data structure store used as a database, cache, message broker and streaming engine. It is a Linux Foundation project.',
    notes: [
      'This site is a design mockup of https://valkey.io/. Docs, commands and blog posts are imported from the valkey-io GitHub repositories; some other pages use placeholder text.',
      '',
      'Every command, topic and blog post has a Markdown copy: add `.md` to the page path without the trailing slash (for example /commands/set.md for /commands/set/). Documentation text is licensed CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/); its source is https://github.com/valkey-io/valkey-doc.',
    ],
    sections: [
      { title: 'Docs', links: [
        { title: 'Documentation topics', href: '/topics.md', note: `Index of all ${topicCount} topics (persistence, replication, cluster, security, modules, ...).` },
        { title: 'Command reference', href: '/commands.md', note: `Index of all ${commandList().length} commands by group, with syntax, complexity and the version that added each one.` },
        ...groups.flatMap((g) => g.sections.flatMap((s) => s.topics)).filter((t) => ['introduction', 'quickstart', 'faq', 'data-types', 'persistence', 'replication', 'cluster-tutorial', 'acl', 'security'].includes(t.slug))
          .map((t) => ({ title: t.title, href: t.markdown, note: t.description })),
      ] },
      { title: 'Learn', links: [
        { title: 'Get started', href: '/get-started/', note: 'Run Valkey, try the first commands and connect from an app (four short steps).' },
        { title: 'Tutorials', href: '/tutorials/', note: 'Tested walkthroughs in Python and Node.js (Valkey GLIDE).' },
        { title: 'valkey-cli reference', href: '/cli/', note: 'Common valkey-cli commands by task.' },
        { title: 'Glossary', href: '/glossary/' },
        { title: 'Deep dive: how Valkey works', href: '/learn/deep-dives/how-valkey-works/', note: 'One SET through the threads, keyspace, AOF, replica and snapshot, step by step.' },
        { title: 'Use cases', href: '/use-cases/' },
      ] },
      { title: 'Blog', links: [
        { title: 'Blog index', href: '/blog.md', note: `${posts.length} posts, newest first.` },
        ...posts.slice(0, 5).map((p) => ({ title: p.title, href: p.markdown, note: `${p.date}. ${p.description}` })),
      ] },
      { title: 'Data', links: [
        { title: 'API index', href: '/api/index.json', note: 'Lists every machine-readable file the site publishes.' },
        { title: 'Commands as JSON', href: '/api/commands.json' },
        { title: 'Topics as JSON', href: '/api/topics.json' },
        { title: 'Blog posts as JSON', href: '/api/blog.json' },
      ] },
      { title: 'Optional', links: [
        { title: 'Download and releases', href: '/download/' },
        { title: 'Client libraries', href: '/clients/' },
        { title: 'Integrations', href: '/integrations/' },
        { title: 'Community', href: '/community/' },
        { title: 'Source code', href: 'https://github.com/valkey-io/valkey' },
      ] },
    ],
  });
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
