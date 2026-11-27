import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import fs from 'node:fs';

// Sidebar built from the imported content (scripts/import-content.mjs).
const readJson = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'));
const commandData = readJson('./src/data/generated/commands.json');
const topicData = readJson('./src/data/generated/topics.json');
const commandSidebar = {
  label: 'Commands',
  collapsed: false,
  items: [
    { label: 'All commands', link: '/commands/' },
    ...commandData.groups.map((g) => ({ label: g.name, link: `/commands/?group=${encodeURIComponent(g.name)}`, badge: { text: String(g.count), variant: 'default' } })),
  ],
};
const topicSidebar = {
  label: 'Topics',
  items: [
    { label: 'All topics', link: '/topics/' },
    ...topicData.groups.map((g) => ({
      label: g.title,
      collapsed: true,
      items: g.sections.flatMap((sec) => {
        const links = sec.topics.map((slug) => ({ label: topicData.topics[slug].title, link: `/topics/${slug}/` }));
        return sec.title ? [{ label: sec.title, collapsed: true, items: links }] : links;
      }),
    })),
  ],
};

// Mockup config. Landing (/), /commands/, /topics/ and /community/ are custom
// Astro pages. Individual commands and topics are Starlight docs pages.
export default defineConfig({
  site: 'https://valkey.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    starlight({
      title: 'Valkey',
      description: 'Valkey documentation: commands and topics.',
      disable404Route: false,
      // Site-wide search-ahead (src/components/SiteSearch.astro) replaces Pagefind.
      pagefind: false,
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/valkey-io/valkey' }],
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      components: {
        Header: './src/components/StarHeader.astro',
        Footer: './src/components/StarFooter.astro',
      },
      sidebar: [topicSidebar, commandSidebar],
    }),
  ],
});
