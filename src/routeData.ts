// Starlight route middleware: on a command page, expand that command's group in
// the sidebar and list its commands, like the "Alphabetical Command List" aside
// on the Zola command pages. Also mark docs pages for the breadcrumb.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import commandData from './data/generated/commands.json';

type Entry = { type: 'link' | 'group'; label: string; href?: string; isCurrent?: boolean; badge?: unknown; attrs?: Record<string, string>; entries?: Entry[]; collapsed?: boolean };

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const id = route.entry.id;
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
