// Everything the walkthrough has to show. A chapter lists the ids it covers
// in tour.mjs; tour.test.mjs and record.mjs fail when a feature has no
// chapter, so a new feature cannot be forgotten.
export const features = [
  { id: 'home-terminal', title: 'Home: valkey-cli session typed out' },
  { id: 'home-caching', title: 'Home: caching diagram with a live MONITOR window' },
  { id: 'nav-dropdowns', title: 'Header: Learn, Documentation and Community dropdowns' },
  { id: 'search', title: 'Search with / or Ctrl+K' },
  { id: 'theme', title: 'Light and dark theme' },
  { id: 'languages', title: 'Language picker and translated pages' },
  { id: 'get-started', title: 'Get started: four guided steps' },
  { id: 'get-started-steps', title: 'Get started: run, connect (language tabs), next steps' },
  { id: 'tutorials', title: 'Tutorials: filters and tested code' },
  { id: 'use-cases', title: 'Use cases with an animated diagram each' },
  { id: 'commands', title: 'Commands: filter and group' },
  { id: 'command-page', title: 'A command page: syntax, history, group sidebar' },
  { id: 'topics', title: 'Topics: tasks, groups and "since" badges' },
  { id: 'topology', title: 'Topology diagrams on replication, Sentinel and cluster' },
  { id: 'glossary', title: 'Glossary: filter and hover definitions' },
  { id: 'cli-reference', title: 'valkey-cli quick reference' },
  { id: 'deep-dives', title: 'Deep dive: step-by-step animated walkthrough' },
  { id: 'blog', title: 'Blog: categories, posts, code tabs, authors' },
  { id: 'blog-languages', title: 'Blog and guide code samples in seven languages' },
  { id: 'community', title: 'Community page' },
  { id: 'meetup-groups', title: 'Meetup groups by region and the charter' },
  { id: 'meetup-map', title: 'Meetup groups world map with a dot per group' },
  { id: 'events', title: 'Events calendar' },
  { id: 'clients', title: 'Clients and integrations catalog' },
  { id: 'releases', title: 'Download and release support status' },
  { id: 'people', title: 'Participants and leadership' },
  { id: 'projects', title: 'Projects hub, Planet, performance and the sub-project mockups' },
  { id: 'brand', title: 'Brand page' },
  { id: 'about-site', title: 'TL;DR, how it works and all pages' },
  { id: 'agents', title: 'For agents: llms.txt, Markdown copies, JSON API' },
  { id: 'mobile-menu', title: 'Phone layout and menu' },
  { id: 'film-footage', title: 'Caption-free 1080p footage for the guided film' },
  { id: 'not-found', title: '404 page' },
];

/** Feature ids no chapter covers. */
export const uncovered = (tour) => features.map((f) => f.id).filter((id) => !tour.some((c) => c.covers?.includes(id)));
