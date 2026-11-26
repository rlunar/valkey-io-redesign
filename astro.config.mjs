import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/valkey-io/valkey' }],
      customCss: ['./src/styles/tokens.css', './src/styles/starlight.css'],
      components: {
        Header: './src/components/StarHeader.astro',
        Footer: './src/components/StarFooter.astro',
      },
      sidebar: [
        { label: 'Commands', items: [{ label: 'All commands', link: '/commands/' }, { label: 'Samples', items: [{ autogenerate: { directory: 'commands' } }] }] },
        { label: 'Topics', items: [{ label: 'All topics', link: '/topics/' }, { label: 'Guides', items: [{ autogenerate: { directory: 'topics' } }] }] },
      ],
    }),
  ],
});
