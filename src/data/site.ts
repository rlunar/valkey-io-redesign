// Site navigation and small hand-written lists. Commands, topics, blog and
// Planet come from src/data/generated (scripts/import-content.mjs).
export const nav = [
  { label: 'Get started', href: '/get-started/' },
  { label: 'Tutorials', href: '/tutorials/' },
  { label: 'Commands', href: '/commands/' },
  { label: 'Topics', href: '/topics/' },
  { label: 'Clients', href: '/clients/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Community', href: '/community/' },
  { label: 'Download', href: '/download/' },
];

export const clients = ['Valkey GLIDE', 'valkey-py', 'valkey-go', 'valkey-java', 'iovalkey (Node.js)', 'valkey-swift', 'libvalkey (C)', 'Spring Data Valkey'];

export const events = [
  { m: 'Jun', d: '12', t: 'Valkey community call', p: 'Monthly open call. Agenda on GitHub.' },
  { m: 'Jul', d: '08', t: 'Valkey Day (example)', p: 'Talks and workshops. Placeholder event.' },
  { m: 'Sep', d: '22', t: 'Contributor office hours', p: 'Bring your first PR. Placeholder event.' },
];
