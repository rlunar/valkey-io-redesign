// Site navigation and small hand-written lists. Commands, topics, blog and
// Planet come from src/data/generated (scripts/import-content.mjs).
import type { MessageKey } from '../i18n';

/** `key` is the translated label; `label` is used when there is no key. */
export type NavLink = { href: string; key?: MessageKey; label?: string };
export type NavItem = NavLink & { children?: NavLink[] };

// Primary navigation, ordered like the live valkey.io header (Download,
// Documentation, Blog, Community) plus a Learn dropdown. Try Valkey is not a nav item;
// it stays in the footer and on the home page. The
// parent link of a group stays clickable.
export const nav: NavItem[] = [
  { key: 'nav.download', href: '/download/' },
  { key: 'footer.learn', href: '/get-started/', children: [
    { key: 'nav.getStarted', href: '/get-started/' },
    { key: 'nav.tutorials', href: '/tutorials/' },
    { key: 'footer.useCases', href: '/use-cases/' },
    { key: 'footer.cliReference', href: '/cli/' },
    { key: 'footer.glossary', href: '/glossary/' },
    { key: 'nav.deepDives', href: '/learn/deep-dives/' },
    { key: 'nav.demoVideo', href: '/video/' },
  ] },
  { key: 'nav.docs', href: '/topics/', children: [
    { key: 'nav.commands', href: '/commands/' },
    { key: 'nav.topics', href: '/topics/' },
    { key: 'nav.clients', href: '/clients/' },
    { key: 'footer.integrations', href: '/integrations/' },
  ] },
  { key: 'nav.blog', href: '/blog/' },
  { key: 'nav.community', href: '/community/', children: [
    { key: 'footer.getInvolved', href: '/community/' },
    { key: 'footer.events', href: '/events/' },
    { key: 'nav.meetups', href: '/community/meetup-groups/' },
    { key: 'footer.participants', href: '/participants/' },
    { key: 'footer.leadership', href: '/leadership/' },
    { label: 'Planet', href: '/planet/' },
  ] },
];

export const clients = ['Valkey GLIDE', 'valkey-py', 'valkey-go', 'valkey-java', 'iovalkey (Node.js)', 'valkey-swift', 'libvalkey (C)', 'Spring Data Valkey'];

export const events = [
  { m: 'Jun', d: '12', t: 'Valkey community call', p: 'Monthly open call. Agenda on GitHub.' },
  { m: 'Jul', d: '08', t: 'Valkey Day (example)', p: 'Talks and workshops. Placeholder event.' },
  { m: 'Sep', d: '22', t: 'Contributor office hours', p: 'Bring your first PR. Placeholder event.' },
];
