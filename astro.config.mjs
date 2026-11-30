import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import { satteriGlossary } from './src/lib/rehype-glossary.mjs';
import { satteriSinceBadges } from './src/lib/since-badges.mjs';

// Sidebar built from the imported content (scripts/import-content.mjs).
const readJson = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'));
const commandData = readJson('./src/data/generated/commands.json');
const topicData = readJson('./src/data/generated/topics.json');
const commandSidebar = {
  label: 'Commands',
  collapsed: true,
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

// Sitemap <lastmod>: only for pages with a real date (blog posts, releases).
// Docs pages have none until the importer records per-file commit dates.
const lastmod = new Map();
const blogDir = new URL('./src/content/blog/', import.meta.url);
for (const f of fs.readdirSync(blogDir, { recursive: true })) {
  const m = /^(.*?)(\/index)?\.mdx?$/.exec(String(f));
  if (!m) continue;
  const date = /^date:\s*['"]?(\d{4}-\d{2}-\d{2})/m.exec(fs.readFileSync(new URL(String(f), blogDir), 'utf8'))?.[1];
  if (date) lastmod.set(`/blog/${m[1]}/`, date);
}
for (const r of readJson('./src/data/generated/releases.json').releases) if (r.date) lastmod.set(`/download/releases/${r.slug}/`, r.date);

// Mockup config. Landing (/), /commands/, /topics/ and /community/ are custom
// Astro pages. Individual commands and topics are Starlight docs pages.
export default defineConfig({
  site: 'https://valkey.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Aliases and redirects from the Zola site (valkey-io.github.io content front matter).
  redirects: {
    '/slack': 'https://join.slack.com/t/valkey-oss-developer/shared_invite/zt-2nxs51chx-EB9hu9Qdch3GMfRcztTSkQ',
    '/docs/topics': '/topics/',
  },
  // Topic pages: "Available since" badges (src/lib/since-badges.mjs) and glossary
  // hover definitions on topic and tutorial pages (src/data/glossary.mjs).
  markdown: { processor: satteri({ hastPlugins: [satteriSinceBadges(), satteriGlossary()] }) },
  integrations: [
    // Listed here so Starlight does not add its own copy; adds <lastmod> where known.
    sitemap({
      serialize(item) {
        const date = lastmod.get(new URL(item.url).pathname);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
    starlight({
      title: 'Valkey',
      favicon: '/img/favicon/favicon-32x32.png',
      description: 'Valkey documentation: commands and topics.',
      // /404.html is a normal site page (src/pages/404.astro), not Starlight's.
      disable404Route: true,
      // Site-wide search-ahead (src/components/SiteSearch.astro) replaces Pagefind.
      pagefind: false,
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/valkey-io/valkey' }],
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      // Docs pages share the site chrome (banner, header, hero, footer): see StarPageFrame.astro.
      components: {
        PageFrame: './src/components/StarPageFrame.astro',
        TwoColumnContent: './src/components/StarTwoColumn.astro',
        PageTitle: './src/components/StarPageTitle.astro',
      },
      sidebar: [topicSidebar, commandSidebar],
      routeMiddleware: './src/routeData.ts',
      // Per-page editUrl comes from the imported frontmatter (valkey-doc edit links).
      editLink: { baseUrl: 'https://github.com/valkey-io/valkey-doc/edit/main/' },
    }),
  ],
});
