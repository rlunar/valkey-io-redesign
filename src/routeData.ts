// Starlight route middleware: on a command page, expand that command's group in
// the sidebar and list its commands, like the "Alphabetical Command List" aside
// on the Zola command pages. On every docs page, add agent metadata: noindex
// while the mockup is closed to crawlers, a link to the Markdown copy and
// TechArticle JSON-LD.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import commandData from './data/generated/commands.json';
import { crawlersAllowed, jsonLdScript, NOINDEX, techArticleLd } from './lib/agent-core';

type Entry = { type: 'link' | 'group'; label: string; href?: string; isCurrent?: boolean; badge?: unknown; attrs?: Record<string, string>; entries?: Entry[]; collapsed?: boolean };

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const id = route.entry.id;
  const docsKind = id.startsWith('commands/') ? 'Commands' : id.startsWith('topics/') ? 'Topics' : undefined;
  if (docsKind) {
    const site = String(context.site ?? 'https://valkey.io');
    if (!crawlersAllowed()) route.head.push({ tag: 'meta', attrs: { name: 'robots', content: NOINDEX }, content: '' });
    route.head.push({ tag: 'link', attrs: { rel: 'alternate', type: 'text/markdown', href: `/${id}.md` }, content: '' });
    route.head.push({
      tag: 'script', attrs: { type: 'application/ld+json' },
      content: jsonLdScript(techArticleLd({ site, path: `/${id}/`, title: route.entry.data.title, description: route.entry.data.description, section: docsKind })),
    });
  }
  if (!id.startsWith('commands/')) return;
  const slug = id.slice('commands/'.length);
  const cmd = commandData.commands.find((c) => c.slug === slug);
  if (!cmd) return;
  const sidebar = route.sidebar as Entry[];
  const commandsGroup = sidebar.find((e) => e.type === 'group' && e.label === 'Commands');
  if (!commandsGroup?.entries) return;
  commandsGroup.collapsed = false;
  commandsGroup.entries = commandsGroup.entries.map((e) => {
    if (e.type !== 'link' || e.label !== cmd.group) return e;
    return {
      type: 'group',
      label: cmd.group,
      collapsed: false,
      badge: e.badge,
      entries: commandData.commands
        .filter((c) => c.group === cmd.group)
        .map((c) => ({ type: 'link', label: c.name, href: `/commands/${c.slug}/`, isCurrent: c.slug === slug, badge: undefined, attrs: {} })),
    };
  });
  // Topics group stays collapsed on command pages.
  const topics = sidebar.find((e) => e.type === 'group' && e.label === 'Topics');
  if (topics) topics.collapsed = true;
});
