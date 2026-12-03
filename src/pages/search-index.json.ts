// Build-time search index for the search-ahead box. Static JSON, fetched once on
// first use. Later this same document list feeds the Valkey Search + Rust API.
import meetupGroups from '../data/generated/meetup-groups.json';
import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import commandData from '../data/generated/commands.json';
import topicData from '../data/generated/topics.json';
import { getPosts } from '../lib/blog';
import type { SearchDoc } from '../lib/search-core';
import libraries from '../data/generated/libraries.json';
import { glossary } from '../data/glossary.mjs';
import { useCases } from '../data/use-cases';
import { latestPerMajor } from '../lib/releases';


export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const out: SearchDoc[] = [];

  // Commands: name, summary, group and module. Headings are skipped: 450+
  // pages share the same Reply/Examples sections, which only add noise.
  for (const c of commandData.commands) {
    out.push({
      kind: 'command',
      title: c.name,
      url: `/commands/${c.slug}/`,
      description: c.summary,
      keywords: [c.group, c.module ?? ''].filter(Boolean),
    });
  }

  // Topics, with their section headings and the index group they belong to.
  const groupOf = new Map<string, string>();
  for (const g of topicData.groups) for (const sec of g.sections) for (const t of sec.topics) groupOf.set(t, [g.title, sec.title].filter(Boolean).join(' '));
  for (const d of docs.filter((x) => x.id.startsWith('topics/'))) {
    const { headings } = await render(d);
    const slug = d.id.slice('topics/'.length);
    out.push({
      kind: 'topic',
      title: d.data.title,
      url: `/${d.id}/`,
      description: d.data.description,
      keywords: [groupOf.get(slug) ?? '', slug.replace(/-/g, ' ')].filter(Boolean),
      headings: headings.filter((h) => h.depth <= 3).map((h) => h.text).slice(0, 40),
    });
  }

  for (const p of await getPosts()) {
    out.push({
      kind: 'blog',
      title: p.data.title,
      url: `/blog/${p.id}/`,
      description: p.data.description,
      keywords: [p.data.category, ...(p.data.languages ?? [])],
      date: p.data.date.toISOString().slice(0, 10),
    });
  }

  const site: [string, string, string, string[]][] = [
    ['Get started', '/get-started/', 'From zero to your first app in four short steps.', ['install', 'quickstart', 'tutorial', 'beginner', 'first']],
    ['Run Valkey', '/get-started/run-valkey/', 'Start a server with Docker, Homebrew, apt/dnf, source, Kubernetes or in the browser.', ['install', 'docker', 'brew', 'apt', 'helm', 'ping']],
    ['First commands', '/get-started/first-commands/', 'SET, GET, expiry, counters, hashes and lists in valkey-cli.', ['tutorial', 'cli', 'beginner']],
    ['Connect from your app', '/get-started/connect/', 'Install a client and write your first program in Python, Java, Node.js, Go, PHP, C#, Ruby or Swift.', ['client', 'glide', 'hello world', 'python', 'java', 'node', 'go']],
    ['Next steps', '/get-started/next-steps/', 'Caching, sessions, queues, search, high availability and production.', ['learn', 'paths']],
    ['Download', '/download/', 'Latest Valkey release: containers, packages and binaries.', ['download', 'release', 'docker', 'binary', 'install']],
    ['Releases', '/download/releases/', 'Every Valkey release, including security fixes.', ['versions', 'changelog', 'download']],
    ['Glossary', '/glossary/', `${glossary.length} Valkey terms in one sentence each.`, ['glossary', 'terms', 'definitions', 'vocabulary', 'what is']],
    ['valkey-cli quick reference', '/cli/', 'Common valkey-cli commands and options by task: connect, keys, scan, inspect, output formats, backups, ACL, cluster.', ['cli', 'cheat sheet', 'cheatsheet', 'valkey-cli', 'redis-cli', 'commands', 'scan', 'bigkeys', 'pipe']],
    ['Release support status', '/download/releases/#support', 'Which Valkey versions get bug and security fixes, and until when.', ['support', 'eol', 'end of life', 'lts', 'maintenance', 'security fixes', 'upgrade']],
    ['Clients', '/clients/', 'Client libraries by language, with install commands and advanced features.', ['clients', 'driver', 'sdk', 'library', ...new Set(libraries.clients.map((c) => c.language))]],
    ['Integrations', '/integrations/', 'Frameworks, job queues, AI libraries and operations tools that work with Valkey.', ['integrations', 'framework', 'queue', 'ai', 'agent', 'rag', 'operator', 'helm', ...new Set(libraries.integrations.flatMap((i) => i.tags ?? []))]],
    ['Events', '/events/', 'Upcoming and past Valkey events and meetups.', ['conference', 'meetup', 'calendar']],
    ['Participants', '/participants/', 'Organizations that participate in Valkey.', ['companies', 'vendors', 'support']],
    ['Leadership', '/leadership/', 'The Valkey Technical Steering Committee.', ['tsc', 'maintainers', 'governance']],
    ['Performance dashboards', '/performance/', 'Throughput across Valkey versions.', ['benchmark', 'throughput', 'rps']],
    ['Try Valkey', '/try-valkey/', 'Run Valkey and valkey-cli in your browser.', ['browser', 'emulator', 'playground', 'demo']],
    ['Connect', '/connect/', 'Questions, bugs, feature requests, social and security contacts.', ['help', 'support', 'contact']],
    ['Code of Conduct', '/code_of_conduct/', 'Community code of conduct.', ['conduct', 'coc']],
    ['Meetup groups', '/community/meetup-groups/', `${meetupGroups.totals.groups} Valkey meetup groups and the charter for starting one.`, ['meetup', 'charter', 'user group', 'local', ...meetupGroups.groups.flatMap((g) => [g.city, g.country])]],
    ['Slack', '/slack/', 'Join the Valkey Slack workspace.', ['chat', 'slack']],
    ['Authors', '/authors/', 'People who write for the Valkey blog.', ['writers']],
    ['Valkey GLIDE', '/glide/', 'Official multi-language client with a Rust core.', ['client', 'python', 'java', 'node', 'go', 'csharp', 'php', 'driver']],
    ['Valkey Admin', '/valkey-admin/', 'Web and desktop UI to monitor and manage Valkey.', ['dashboard', 'gui', 'monitoring', 'key browser']],
    ['Spring Data Valkey', '/spring/', 'Spring Data module and Spring Boot starter.', ['java', 'spring boot', 'template']],
    ['Planet Valkey', '/planet/', 'Valkey posts from project, company and press feeds.', ['news', 'feeds', 'rss']],
    ['Community', '/community/', 'Contribute code, docs and content, speak at events.', ['contribute', 'slack', 'discussions', 'code of conduct']],
    ['Projects', '/projects/', 'Clients, tools, modules and community sites.', ['ecosystem', 'modules']],
    ['Blog', '/blog/', 'Releases, deep dives and how-tos.', ['news', 'posts']],
    ['All commands', '/commands/', 'Command reference.', ['reference']],
    ['All topics', '/topics/', 'Guides and concepts.', ['docs', 'documentation']],
  ];
  site.push(['Deep dives', '/learn/deep-dives/', 'How Valkey works inside, with step-by-step animated diagrams.', ['internals', 'architecture', 'threads', 'aof', 'fsync', 'replication', 'learn']]);
  site.push(['How Valkey works: follow one command', '/learn/deep-dives/how-valkey-works/', 'One SET through I/O threads, the main thread, the keyspace, the AOF, a replica and a snapshot.', ['internals', 'event loop', 'io-threads', 'appendfsync', 'everysec', 'bgsave', 'fork', 'copy-on-write', 'wait']]);
  site.push(['Tutorials', '/tutorials/', 'Hands-on tutorials with tested code, plus guides by goal.', ['tutorial', 'how to', 'learn', 'example']]);
  for (const t of await getCollection('tutorials')) {
    out.push({ kind: 'page', title: `Tutorial: ${t.data.title}`, url: `/tutorials/${t.id}/`, description: t.data.description, keywords: ['tutorial', t.data.goal, t.data.level, ...t.data.languages] });
  }
  for (const [title, url, description, keywords] of site) out.push({ kind: 'page', title, url, description, keywords });
  for (const r of latestPerMajor()) out.push({ kind: 'page', title: `Valkey ${r.tag}`, url: `/download/releases/${r.slug}/`, description: `Download Valkey ${r.tag}, released ${r.date}.`, keywords: ['download', 'release'], date: r.date });
  for (const c of libraries.clients) out.push({ kind: 'page', title: c.name, url: `/clients/#${c.id}`, description: c.description, keywords: ['client', c.language, c.license].filter(Boolean) });
  out.push({ kind: 'page', title: 'Use cases', url: '/use-cases/', description: 'What people build with Valkey, with tested examples.', keywords: ['use cases', 'examples', 'patterns', 'what is valkey for'] });
  for (const u of useCases) out.push({ kind: 'page', title: `${u.title} with Valkey`, url: `/use-cases/${u.slug}/`, description: u.pitch, keywords: ['use case', 'pattern', ...u.commands.slice(0, 4).map((c) => c.toLowerCase())] });
  for (const g of glossary) out.push({ kind: 'page', title: `${g.term} (glossary)`, url: `/glossary/#${g.id}`, description: g.short, keywords: ['glossary', 'definition', ...(g.aliases ?? []), ...g.tags] });
  for (const i of libraries.integrations) out.push({ kind: 'page', title: i.name, url: `/integrations/#${i.id}`, description: i.description, keywords: ['integration', ...(i.tags ?? []), i.language].filter(Boolean) });

  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
};
