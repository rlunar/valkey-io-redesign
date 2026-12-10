// The tour of the valkey.io mockup: chapters of steps. A step has a caption
// (`say`, shown on screen and held long enough to read) and actions (`do`,
// see lib/driver.mjs). Actions that expect something wait for it and fail the
// run when it never happens, so the tour is also an end-to-end test.
// `covers` lists the feature ids (features.mjs) a chapter demonstrates.

export const TRACKS = {
  desktop: { viewport: { width: 1280, height: 720 } },
  mobile: { viewport: { width: 390, height: 844 }, mobile: true },
  // 1080p footage for the guided film (video/); chapters have no captions, the film adds its own.
  film: { viewport: { width: 1920, height: 1080 } },
};

const visibleCount = (sel) => `[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e) => e.offsetParent !== null).length`;
/** True when a filter hid some, but not all, of the items. */
const someHidden = (sel) => `(() => { const all = document.querySelectorAll(${JSON.stringify(sel)}); const vis = ${visibleCount(sel)}; return vis > 0 && vis < all.length; })()`;

export const tour = [
  // ---- Footage for the guided film (video/), recorded at 1920x1080 without captions ----------
  { id: 'film-search', track: 'film', title: 'Film: search for the C# sample', covers: ['film-footage'], steps: [
    { do: [['goto', '/'], ['wait', 1200], ['key', 'Control+k'], ['expectJs', '!!document.querySelector("dialog.ss-dialog[open]")'], ['type', '.ss-dialog[open] input', 'connect with glide'], ['expectText', '.ss-dialog[open] .ss-list', 'Connect to Valkey']], hold: 1800 },
    { do: [['key', 'Enter'], ['expectUrl', '/blog/connect-to-valkey-with-glide/']], hold: 1200 },
  ] },
  { id: 'film-csharp', track: 'film', title: 'Film: the C# tab', covers: ['film-footage'], steps: [
    { do: [['goto', '/blog/connect-to-valkey-with-glide/'], ['wait', 1200], ['scroll', '.code-tabs >> nth=0'], ['wait', 900]], hold: 400 },
    { do: [['click', '.code-tabs-list [role="tab"]:text-is("C#") >> nth=0'], ['expectText', '.code-tabs-panels', 'dotnet add package']], hold: 1800 },
    { do: [['scroll', '.code-tabs >> nth=1'], ['expectText', '.code-tabs >> nth=1', 'GlideClient.CreateClient']], hold: 3200 },
  ] },
  { id: 'film-start', track: 'film', title: 'Film: Get started', covers: ['film-footage'], steps: [
    { do: [['goto', '/get-started/'], ['expectCount', '.path-step', 4]], hold: 2200 },
    { do: [['goto', '/get-started/run-valkey/'], ['expectText', '.code-tabs-panels', 'valkey/valkey:9-alpine']], hold: 3000 },
  ] },
  { id: 'film-commands', track: 'film', title: 'Film: commands', covers: ['film-footage'], steps: [
    { do: [['goto', '/commands/'], ['wait', 800], ['type', '#q', 'expire'], ['expectJs', 'parseInt(document.querySelector("#count").textContent) < 498']], hold: 1800 },
    { do: [['goto', '/commands/set/'], ['wait', 600]], hold: 2200 },
  ] },
  { id: 'film-learn', track: 'film', title: 'Film: use cases and deep dive', covers: ['film-footage'], steps: [
    { do: [['goto', '/use-cases/queues/'], ['scroll', '[data-topology="queues"]'], ['expectText', '[data-topology="queues"] .topo-status', 'XADD', 20000]], hold: 3500 },
    { do: [['goto', '/learn/deep-dives/how-valkey-works/'], ['scroll', '[data-deepdive]'], ['click', '.dd-play'], ['expectText', '.dd-count', 'Step 6 of 10', 40000]], hold: 1500 },
  ] },
  { id: 'film-projects', track: 'film', title: 'Film: projects', covers: ['film-footage'], steps: [
    { do: [['goto', '/projects/'], ['wait', 1000], ['scrollBy', 500]], hold: 1600 },
    { do: [['goto', '/glide/'], ['expectText', 'h1', 'GLIDE']], hold: 2200 },
  ] },
  { id: 'film-clients', track: 'film', title: 'Film: clients', covers: ['film-footage'], steps: [
    { do: [['goto', '/clients/'], ['wait', 900], ['click', '.filter-pill[data-value="C#"]'], ['expectJs', '!!document.querySelector(".filter-pill[data-value=\\"C#\\"][aria-pressed=\\"true\\"]")']], hold: 2600 },
  ] },
  { id: 'film-map', track: 'film', title: 'Film: meetup map', covers: ['film-footage'], steps: [
    { do: [['goto', '/community/meetup-groups/'], ['scroll', '.mg-map'], ['expectCount', '.mg-map .mg-dot', 10]], hold: 4500 },
  ] },
  { id: 'film-docs', track: 'film', title: 'Film: docs details', covers: ['film-footage'], steps: [
    { do: [['goto', '/cli/'], ['expectText', 'main', 'valkey-cli quick reference'], ['wait', 600], ['scrollBy', 520]], hold: 1500 },
    { do: [['goto', '/topics/replication/'], ['scroll', '.since-badge'], ['hover', '.gloss >> nth=0'], ['expectJs', '!document.getElementById("gloss-tip").hidden']], hold: 2200 },
    { do: [['goto', '/download/releases/'], ['scroll', '#support']], hold: 2600 },
  ] },
  { id: 'film-home', track: 'film', title: 'Film: home', covers: ['film-footage'], steps: [
    { do: [['goto', '/'], ['expectText', 'h1', 'datastore']], hold: 3500 },
    { do: [['scrollBy', 700], ['wait', 1200], ['scrollBy', 700]], hold: 1500 },
  ] },

  // ---- Home ---------------------------------------------------------------------------
  { id: 'home', track: 'desktop', title: 'Home', covers: ['home-terminal'], steps: [
    { say: 'A tour of the valkey.io design mockup: every page is built from the real Valkey repositories.', do: [['goto', '/'], ['expectText', 'h1', 'datastore']] },
    { say: 'The hero terminal types real valkey-cli sessions. Every command and reply is replayed against a Valkey server in CI.', do: [['expectText', '[data-term-screen]', 'greeting'], ['expectText', '[data-term-screen]', 'HSET', 30000]] },
    { say: 'Three short scenes in turn: strings, a hash with a TTL, and a leaderboard.', do: [['expectText', '[data-term-screen]', 'ZADD', 30000]], hold: 2500 },
  ] },
  { id: 'home-caching', track: 'desktop', title: 'Home: caching and MONITOR', covers: ['home-caching'], steps: [
    { say: 'Caching, animated: a miss, the slow database, SET with a TTL, then fast hits.', do: [['scroll', '.home-uc-demo'], ['expectText', '[data-monitor-terminal]', '"SET" "product:42"', 30000]] },
    { say: 'The window beside it is valkey-cli MONITOR: every command Valkey receives, in MONITOR’s real format. The database read never appears; it is not a Valkey command.', do: [['expectText', '[data-monitor-terminal]', '"GET" "product:42"']], hold: 6500 },
    { say: 'Seven use cases below, each with its own diagram.', do: [['scroll', '.uc-home']] },
  ] },

  // ---- Navigation, search, theme, languages -------------------------------------------
  { id: 'navigation', track: 'desktop', title: 'Header menus', covers: ['nav-dropdowns'], steps: [
    { say: 'Six top-level items, with dropdowns like valkey.io. Learn holds the guides.', do: [['goto', '/'], ['click', '.nav-caret >> nth=0'], ['expectText', '.nav-group[data-open] .nav-submenu', 'Deep dives']] },
    { say: 'Documentation: commands, topics, clients and integrations.', do: [['click', '.nav-caret >> nth=1'], ['expectText', '.nav-group[data-open] .nav-submenu', 'Integrations']] },
    { say: 'Community: events, meetup groups, participants, leadership and Planet.', do: [['click', '.nav-caret >> nth=2'], ['expectText', '.nav-group[data-open] .nav-submenu', 'Meetup groups']] },
    { say: 'The parent links stay clickable. Escape or a click elsewhere closes a menu.', do: [['key', 'Escape'], ['expectJs', '!document.querySelector(".nav-group[data-open]")']], hold: 1500 },
  ] },
  { id: 'search', track: 'desktop', title: 'Search', covers: ['search'], steps: [
    { say: 'Search covers commands, topics, posts and pages. Press / or Ctrl+K from anywhere.', do: [['goto', '/'], ['key', 'Control+k'], ['expectJs', '!!document.querySelector("dialog.ss-dialog[open]")']] },
    { say: 'Results rank as you type.', do: [['type', '.ss-dialog[open] input', 'hset'], ['expectText', '.ss-dialog[open] .ss-list', 'HSET']] },
    { say: 'Arrow keys and Enter open a result.', do: [['key', 'ArrowDown'], ['key', 'Enter'], ['expectUrl', '/commands/']] },
  ] },
  { id: 'theme', track: 'desktop', title: 'Light and dark theme', covers: ['theme'], steps: [
    { say: 'One light and dark switch for the whole site, docs pages included. It follows your OS until you choose.', do: [['goto', '/commands/set/'], ['theme', 'dark']], hold: 3000 },
    { say: 'And back to light.', do: [['theme', 'light']] },
  ] },
  { id: 'languages', track: 'desktop', title: 'Languages', covers: ['languages'], steps: [
    { say: 'Five languages. The home page, Get started and the chrome are translated; every other page falls back to English with a notice.', do: [['goto', '/'], ['click', '[data-lang-picker] summary'], ['click', 'a[data-lang="es"]'], ['expectJs', 'document.documentElement.lang === "es"']], hold: 3500 },
    { say: 'Switch back from the same picker.', do: [['click', '[data-lang-picker] summary'], ['click', 'a[data-lang="en"]'], ['expectJs', 'document.documentElement.lang === "en"']] },
  ] },

  // ---- Learn ---------------------------------------------------------------------------
  { id: 'get-started', track: 'desktop', title: 'Get started', covers: ['get-started'], steps: [
    { say: 'Get started: four short steps from installing to connecting from code.', do: [['goto', '/get-started/'], ['expectCount', '.path-step', 4]] },
    { say: 'Each step has a check that it worked and a fix for the usual problems.', do: [['click', '.path-step >> nth=0'], ['expectUrl', '/get-started/run-valkey/']] },
    { say: 'A page feedback box with no tracking: Yes thanks you; No opens a prefilled GitHub issue.', do: [['scroll', '[data-feedback]'], ['click', '[data-feedback] button[data-answer="yes"]'], ['expectText', '.feedback-thanks', 'Thanks']] },
  ] },
  { id: 'get-started-steps', track: 'desktop', title: 'Get started: run, connect, next steps', covers: ['get-started-steps'], steps: [
    { say: 'Step 1, run Valkey: Docker uses valkey/valkey:9-alpine, the latest Valkey 9 release.', do: [['goto', '/get-started/run-valkey/'], ['expectText', '.code-tabs-panels', 'valkey/valkey:9-alpine']], hold: 2500 },
    { say: 'The same page covers macOS, Linux, source, Kubernetes and the browser.', do: [['click', '.code-tabs-list [role="tab"]:text-is("macOS") >> nth=0'], ['expectText', '.code-tabs-panels', 'brew install valkey'], ['click', '.code-tabs-list [role="tab"]:text-is("Kubernetes") >> nth=0'], ['expectText', '.code-tabs-panels', 'helm install']] },
    { say: 'Step 3, connect from code: one language choice for the whole site.', do: [['goto', '/get-started/connect/'], ['click', '.code-tabs-list [role="tab"]:text-is("TypeScript") >> nth=0'], ['expectText', '.code-tabs-panels', 'npm install'], ['click', '.code-tabs-list [role="tab"]:text-is("C#") >> nth=0'], ['expectText', '.code-tabs-panels', 'dotnet add package']], hold: 1500 },
    { say: 'Ruby, then back to Python.', do: [['click', '.code-tabs-list [role="tab"]:text-is("Ruby") >> nth=0'], ['expectText', '.code-tabs-panels', 'gem install'], ['click', '.code-tabs-list [role="tab"]:text-is("Python") >> nth=0']] },
    { say: 'Step 4, next steps.', do: [['goto', '/get-started/next-steps/'], ['expectJs', 'document.querySelector("h1").textContent.length > 0']] },
  ] },
  { id: 'tutorials', track: 'desktop', title: 'Tutorials', covers: ['tutorials'], steps: [
    { say: 'Tutorials filter by goal and level.', do: [['goto', '/tutorials/'], ['click', '.chip[data-v="Caching"]'], ['expectJs', visibleCount('.tut-card') + ' >= 1']] },
    { say: 'All goals again, then open one.', do: [['click', '.chip[data-v=""] >> nth=0'], ['click', '.tut-card[href="/tutorials/rate-limiting/"]'], ['expectUrl', '/tutorials/rate-limiting/']] },
    { say: 'The code on the page is the code CI runs against a real Valkey; the badge links to it.', do: [['scroll', '.tested'], ['expectText', '.tested', 'runs in CI']] },
  ] },
  { id: 'use-cases', track: 'desktop', title: 'Use cases', covers: ['use-cases'], steps: [
    { say: 'Use cases: caching, sessions, queues, rate limiting, leaderboards, messaging and vector search.', do: [['goto', '/use-cases/'], ['expectCount', '.uc-card', 7]] },
    { say: 'How Valkey runs: standalone, replication, Sentinel and cluster, each animated while on screen.', do: [['scroll', '.topo-grid']], hold: 9000 },
    { say: 'Each use case page has its own diagram, replaying the commands from its tested transcript.', do: [['goto', '/use-cases/queues/'], ['scroll', '[data-topology="queues"]'], ['expectText', '[data-topology="queues"] .topo-status', 'XADD', 20000]], hold: 7000 },
  ] },
  { id: 'deep-dive', track: 'desktop', title: 'Deep dive', covers: ['deep-dives'], steps: [
    { say: 'Deep dives explain how Valkey works inside, one animated walkthrough at a time.', do: [['goto', '/learn/deep-dives/'], ['click', '.dd-card'], ['expectUrl', '/how-valkey-works/']] },
    { say: 'Follow one SET through the server. Next goes one step at a time.', do: [['scroll', '[data-deepdive]'], ['click', '.dd-next'], ['expectText', '.dd-count', 'Step 2 of 10'], ['wait', 1800], ['click', '.dd-next'], ['expectText', '.dd-count', 'Step 3 of 10'], ['wait', 1800]] },
    { say: 'The slider jumps to any step. Every step is also written out below the diagram.', do: [['focus', '.dd-slider input'], ['key', 'ArrowRight'], ['key', 'ArrowRight'], ['expectText', '.dd-count', 'Step 5 of 10']], hold: 3500 },
    { say: 'Play runs the rest: the AOF write comes before the reply, the fsync later, replication after the reply, then a snapshot.', do: [['click', '.dd-play'], ['expectText', '.dd-count', 'Step 10 of 10', 60000]], hold: 3000 },
  ] },

  // ---- Reference -------------------------------------------------------------------------
  { id: 'commands', track: 'desktop', title: 'Commands', covers: ['commands'], steps: [
    { say: 'All 498 commands from Valkey and its modules. Filter by name or summary.', do: [['goto', '/commands/'], ['type', '#q', 'expire'], ['expectJs', 'parseInt(document.querySelector("#count").textContent) < 498']] },
    { say: 'Or by group.', do: [['key', 'Control+a'], ['key', 'Backspace'], ['click', '.chip[data-group="Hash"]'], ['expectJs', 'parseInt(document.querySelector("#count").textContent) < 100']] },
  ] },
  { id: 'command-page', track: 'desktop', title: 'A command page', covers: ['command-page'], steps: [
    { say: 'A command page: syntax, the version that added it, complexity and ACL categories.', do: [['goto', '/commands/set/'], ['expectText', '.syntax', 'IFEQ'], ['scroll', '.meta-strip']] },
    { say: 'The sidebar lists the other commands in the same group.', do: [['scroll', '.syntax']], hold: 2500 },
    { say: 'History and examples come from valkey-doc and the command’s JSON metadata.', do: [['scrollBy', 700], ['scrollBy', 700]] },
  ] },
  { id: 'topics', track: 'desktop', title: 'Topics', covers: ['topics'], steps: [
    { say: 'Topics grouped like valkey-doc, with shortcuts for common tasks and a list of what is new.', do: [['goto', '/topics/'], ['expectText', 'main', 'What do you want to do?'], ['scroll', 'text=New in recent releases']] },
    { say: 'Sections that start in a given release carry an Available since badge.', do: [['goto', '/topics/replication/'], ['scroll', '.since-badge']] },
    { say: 'The first mention of a term shows its definition on hover or focus.', do: [['hover', '.gloss >> nth=0'], ['expectJs', '!document.getElementById("gloss-tip").hidden']], hold: 3500 },
  ] },
  { id: 'topology', track: 'desktop', title: 'Topology diagrams', covers: ['topology'], steps: [
    { say: 'Replication: writes go to the primary, then out to the replicas.', do: [['goto', '/topics/replication/'], ['expectText', '[data-topology="replication"] .topo-status', 'streams', 20000]], hold: 3500 },
    { say: 'Sentinel: three Sentinels watch the primary; when it stops answering they agree and promote a replica.', do: [['goto', '/topics/sentinel/'], ['expectText', '[data-topology="sentinel"] .topo-status', 'promoted', 30000]], hold: 3500 },
    { say: 'Cluster: each key hashes to one of 16384 slots, owned by one of three shards. The slots shown match CLUSTER KEYSLOT.', do: [['goto', '/topics/cluster-tutorial/'], ['expectText', '[data-topology="cluster"] .topo-status', 'slot', 20000]], hold: 9000 },
  ] },
  { id: 'glossary', track: 'desktop', title: 'Glossary', covers: ['glossary'], steps: [
    { say: 'The glossary: one sentence per term, filtered by area.', do: [['goto', '/glossary/'], ['click', '.chip[data-v="Security"]'], ['expectJs', someHidden('.glossary-term')]], hold: 2500 },
  ] },
  { id: 'cli', track: 'desktop', title: 'valkey-cli reference', covers: ['cli-reference'], steps: [
    { say: 'A valkey-cli quick reference by task. Every line runs in CI, and options are checked against valkey-cli --help.', do: [['goto', '/cli/'], ['expectText', 'main', 'valkey-cli quick reference'], ['scrollBy', 650], ['scrollBy', 650]] },
  ] },

  // ---- Blog and community ----------------------------------------------------------------
  { id: 'blog', track: 'desktop', title: 'Blog', covers: ['blog'], steps: [
    { say: 'The blog: 81 posts imported from valkey.io, with categories.', do: [['goto', '/blog/'], ['click', 'a.chip[href^="/blog/category/"] >> nth=1'], ['expectUrl', '/blog/category/']] },
    { say: 'A post with samples in seven languages: Python, Java, TypeScript, PHP, C#, Ruby and Go: pick one and every code block follows.', do: [['goto', '/blog/connect-to-valkey-with-glide/'], ['scroll', '.code-tabs >> nth=0'], ['click', '.code-tabs-list [role="tab"]:text-is("Go") >> nth=0'], ['expectText', '.code-tabs-panels', 'go get']], hold: 2500 },
    { say: 'Author photos and bios, as on the live site.', do: [['scroll', '.post-authors']] },
  ] },
  { id: 'blog-languages', track: 'desktop', title: 'Blog: code samples in seven languages', covers: ['blog-languages'], steps: [
    { say: 'The new blog look: a featured image, author, reading time and category.', do: [['goto', '/blog/connect-to-valkey-with-glide/'], ['expectText', 'h1', 'Connect to Valkey']], hold: 2500 },
    { say: 'Pick a language once: Python, Java, TypeScript, PHP, C#, Ruby or Go.', do: [['scroll', '.code-tabs >> nth=0'], ['click', '.code-tabs-list [role="tab"]:text-is("TypeScript") >> nth=0'], ['expectText', '.code-tabs-panels', 'npm install']], hold: 1500 },
    { say: 'Every code block on the page follows your choice. PHP, C# and Ruby too.', do: [['click', '.code-tabs-list [role="tab"]:text-is("PHP") >> nth=0'], ['expectText', '.code-tabs-panels', 'pie install'], ['click', '.code-tabs-list [role="tab"]:text-is("C#") >> nth=0'], ['expectText', '.code-tabs-panels', 'dotnet add package'], ['click', '.code-tabs-list [role="tab"]:text-is("Ruby") >> nth=0'], ['expectText', '.code-tabs-panels', 'gem install']] },
    { say: 'The choice is remembered, so the next post and the Get started guide open on your language.', do: [['scroll', '.code-tabs >> nth=1'], ['expectText', '.code-tabs >> nth=1', 'require "valkey"']], hold: 2500 },
  ] },
  { id: 'community', track: 'desktop', title: 'Community', covers: ['community'], steps: [
    { say: 'The community page, ported from valkey.io: participants, photos and ways to contribute.', do: [['goto', '/community/'], ['scrollBy', 600], ['scrollBy', 700], ['scrollBy', 700]] },
  ] },
  { id: 'meetup-map', track: 'desktop', title: 'Meetup groups on a world map', covers: ['meetup-map'], steps: [
    { say: 'A world map with one dot per meetup group; the dot size follows the member count.', do: [['goto', '/community/meetup-groups/'], ['scroll', '.mg-map'], ['expectCount', '.mg-map .mg-dot', 10]], hold: 3000 },
    { say: 'Select a dot to jump to its group card: San Francisco Bay Area.', do: [['click', '.mg-map a[href="#valkey-usa-sfo"]'], ['expectUrl', '#valkey-usa-sfo']], hold: 2500 },
  ] },
  { id: 'meetups', track: 'desktop', title: 'Meetup groups', covers: ['meetup-groups'], steps: [
    { say: 'Ten Valkey meetup groups by region, imported from Open Community Groups. Two of them are missing from that site’s own community page.', do: [['goto', '/community/meetup-groups/'], ['expectText', '#mg-title', '10 Valkey meetup groups']] },
    { say: 'Member counts and founded month for each; a card links to the group page.', do: [['scroll', '.mg-region >> nth=2']] },
    { say: 'The charter follows: one group per metro area, free to attend, a meetup at least every six months.', do: [['scroll', '#charter']] },
  ] },
  { id: 'events', track: 'desktop', title: 'Events', covers: ['events'], steps: [
    { say: 'Events: a calendar plus a page per event; external events redirect to their own site.', do: [['goto', '/events/'], ['scroll', '.calendar-grid'], ['click', '#cal-prev'], ['click', '#cal-prev'], ['click', '#cal-next']] },
  ] },
  { id: 'people', track: 'desktop', title: 'Participants and leadership', covers: ['people'], steps: [
    { say: 'Participating organisations.', do: [['goto', '/participants/'], ['scrollBy', 600]] },
    { say: 'And the Technical Steering Committee, derived from the author pages.', do: [['goto', '/leadership/'], ['scrollBy', 500]] },
  ] },

  // ---- Ecosystem ---------------------------------------------------------------------------
  { id: 'clients', track: 'desktop', title: 'Clients and integrations', covers: ['clients'], steps: [
    { say: 'The client catalog: filter by language, search, or show only libraries the Valkey project maintains.', do: [['goto', '/clients/'], ['click', '.filter-pill[data-value="Python"]'], ['expectJs', '!!document.querySelector(".filter-pill[data-value=\\"Python\\"][aria-pressed=\\"true\\"]")']], hold: 2500 },
    { say: 'Integrations use the same catalog.', do: [['goto', '/integrations/'], ['scrollBy', 600]] },
  ] },
  { id: 'releases', track: 'desktop', title: 'Download and releases', covers: ['releases'], steps: [
    { say: 'Download: the latest releases and install options.', do: [['goto', '/download/'], ['scrollBy', 500]] },
    { say: 'Support status is computed from the published policy: supported, ending soon or end of life.', do: [['goto', '/download/releases/'], ['scroll', '#support']], hold: 3000 },
  ] },

  { id: 'projects', track: 'desktop', title: 'Projects, Planet and performance', covers: ['projects'], steps: [
    { say: 'The projects hub links the Valkey ecosystem, and mockups for GLIDE, Valkey Admin and Spring Data Valkey.', do: [['goto', '/projects/'], ['scrollBy', 450], ['goto', '/glide/'], ['expectText', 'h1', 'GLIDE']], hold: 2500 },
    { say: 'Planet Valkey: the latest posts from project, company and press feeds, kept as a snapshot in git.', do: [['goto', '/planet/'], ['expectCount', 'article, .feed-item', 5], ['scrollBy', 500]] },
    { say: 'Performance dashboards and ways to connect.', do: [['goto', '/performance/'], ['scrollBy', 400], ['goto', '/connect/'], ['scrollBy', 300]] },
  ] },

  // ---- About the site ------------------------------------------------------------------------
  { id: 'brand', track: 'desktop', title: 'Brand', covers: ['brand'], steps: [
    { say: 'The brand page: logos, colours, fonts, the icon set and trademark guidance.', do: [['goto', '/brand/'], ['scrollBy', 700], ['scrollBy', 700], ['scrollBy', 700]] },
  ] },
  { id: 'about-site', track: 'desktop', title: 'About the mockup', covers: ['about-site'], steps: [
    { say: 'TL;DR: one table of what the site contains, with live counts and sources.', do: [['goto', '/tldr/'], ['scrollBy', 400]] },
    { say: 'How it works: which repositories and file formats feed which pages, and the commit each was built from.', do: [['goto', '/how-it-works/'], ['scrollBy', 800]] },
    { say: 'And every page in one filterable list.', do: [['goto', '/landing/'], ['expectCount', 'table tbody tr', 20]] },
  ] },
  { id: 'agents', track: 'desktop', title: 'For agents', covers: ['agents'], steps: [
    { say: 'For agents: /llms.txt maps the site and points at Markdown copies.', do: [['goto', '/llms.txt'], ['expectText', 'body', '# Valkey']] },
    { say: 'Every command, topic and post has a clean Markdown copy.', do: [['goto', '/commands/set.md'], ['expectText', 'body', 'Canonical: https://valkey.io/commands/set/']] },
    { say: 'And a JSON API: commands, topics and posts.', do: [['goto', '/api/index.json'], ['expectText', 'body', '/api/commands.json']] },
    { say: 'The mockup stays closed to crawlers and AI training for now: robots.txt disallows everything.', do: [['goto', '/robots.txt'], ['expectText', 'body', 'Disallow: /']] },
  ] },
  { id: 'not-found', track: 'desktop', title: '404', covers: ['not-found'], steps: [
    { say: 'A helpful 404 with search and the main entry points.', do: [['goto', '/does-not-exist/'], ['expectText', 'h1', 'Page not found']], hold: 3000 },
  ] },

  // ---- Phone ---------------------------------------------------------------------------------
  { id: 'phone-menu', track: 'mobile', title: 'Phone: menu', covers: ['mobile-menu'], steps: [
    { say: 'On a phone the header collapses into one menu.', do: [['goto', '/'], ['expectText', 'h1', 'datastore']] },
    { say: 'Each group folds open.', do: [['click', '[data-menu-toggle]'], ['expectJs', '!document.getElementById("mobile-menu").hidden'], ['click', '#mobile-menu .mm-group summary >> nth=0'], ['expectText', '#mobile-menu', 'Glossary']] },
    { say: 'The terminal still types, and wraps long lines instead of scrolling sideways.', do: [['click', '[data-menu-toggle]'], ['scroll', '[data-hero-terminal]'], ['expectText', '[data-term-screen]', 'valkey-cli']], hold: 5000 },
  ] },
  { id: 'phone-diagrams', track: 'mobile', title: 'Phone: diagrams', covers: ['mobile-menu'], steps: [
    { say: 'Diagrams keep a readable size and scroll inside their card.', do: [['goto', '/learn/deep-dives/how-valkey-works/'], ['scroll', '[data-deepdive]'], ['click', '.dd-next'], ['expectText', '.dd-count', 'Step 2 of 10']], hold: 3500 },
    { say: 'Docs pages keep the site chrome; the index folds under the header.', do: [['goto', '/commands/set/'], ['expectText', '.syntax', 'IFEQ']], hold: 2500 },
  ] },
  { id: 'phone-groups', track: 'mobile', title: 'Phone: meetup groups', covers: ['mobile-menu'], steps: [
    { say: 'Cards stack into one column.', do: [['goto', '/community/meetup-groups/'], ['scroll', '.mg-region >> nth=1'], ['expectText', '#mg-title', '10 Valkey meetup groups']], hold: 3000 },
  ] },
];
