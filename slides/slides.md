---
theme: default
title: One Valkey website
info: Plan to consolidate the Valkey websites into one unified valkey.io. Mockup status and roadmap.
class: dark-slide
transition: slide-left
mdc: true
routerMode: hash
---

<img src="/brand/valkey-horizontal-white.svg" class="logo" />

<div class="eyebrow" style="margin-top:130px">Proposal · design mockup</div>

# One Valkey website

Docs, commands, use cases, clients and tools in one place

<span class="lav">Roberto Luna-Rojas · Valkey OSS @ AWS</span>

<!-- Draft. Mockup content marked "mockup" on the site is not real. -->

---
class: dark-slide
---

# Where is the answer?

<div class="grid3" style="margin-top:30px;color:#1A2026">

<div class="card"><h3>valkey.io</h3><p>Zola site: blog, download, community. Docs live in a separate repo (valkey-doc) and a different look.</p></div>
<div class="card"><h3>glide.valkey.io</h3><p>Client docs, own theme and search.</p></div>
<div class="card"><h3>valkey-admin.valkey.io</h3><p>Admin UI docs and landing page.</p></div>
<div class="card"><h3>spring.valkey.io</h3><p>Spring Data Valkey docs.</p></div>
<div class="card"><h3>planet.valkey.io</h3><p>Aggregated community feed.</p></div>
<div class="card"><h3>GitHub READMEs</h3><p>Operator, Helm, bundle, modules: docs only in repos.</p></div>
</div>

<p class="lav" style="margin-top:28px">Each site has its own navigation, search, theme and release process. A user asking "how do I connect from Java?" crosses three of them.</p>

---

# What it costs today

<div class="grid2" style="margin-top:20px">
<div class="card bad"><h3>For users</h3><p>No single search. Inconsistent branding and dark mode. Version info scattered. Few translations.</p></div>
<div class="card bad"><h3>For maintainers</h3><p>Several build pipelines and themes to update. Brand and nav changes are repeated per site. Content drifts.</p></div>
<div class="card bad"><h3>For discovery</h3><p>Search engines and AI agents see fragments. No single sitemap or llms.txt.</p></div>
<div class="card bad"><h3>For new contributors</h3><p>Unclear where a doc change belongs.</p></div>
</div>

---
clicks: 3
---

# Six sites become one

<MergeSites :step="$clicks" />

<!-- Click through: today, one shell, content moves in, redirects. -->

---

# The idea: one site, one shell

<div class="grid2">
<div>

- One header, search, theme, footer and brand
- Content stays **in its home repo** and is imported at build time
- Each project keeps its own section and its own maintainers
- Old subdomains redirect to the new paths

</div>
<div class="card good">

```text
valkey.io/
├─ get-started/   tutorials/   use-cases/
├─ commands/      topics/      cli/
├─ clients/       integrations/
├─ glide/         spring/      valkey-admin/
├─ planet/        blog/        community/
└─ download/      brand/       llms.txt
```

</div>
</div>

---

# How the content gets in

<ImportFlow />

<p style="font-size:.85rem;margin-top:4px">Solid outlines are imported in the mockup today. Dashed outlines are the next imports.</p>

---
class: dark-slide
---

# What the mockup already shows

<div class="eyebrow">Astro + Starlight, built from the real repos</div>

<div class="grid3" style="margin-top:26px">
<div><div class="big">498</div>commands, core and modules</div>
<div><div class="big">85</div>topics from valkey-doc</div>
<div><div class="big">80</div>blog posts imported</div>
<div><div class="big">61</div>release pages</div>
<div><div class="big">5</div>languages (draft)</div>
<div><div class="big">154</div>unit tests passing</div>
</div>

<p class="lav" style="margin-top:26px">Counts from the last content import (2026-11-27) and the test run on the current checkout.</p>

---

# Home and navigation

<div class="grid2">
<Clip src="/clips/home-caching.mp4" caption="Home: caching diagram with a live MONITOR window" />
<Shot src="/shots/home.jpg" class="shot" />
</div>

- Six top-level items with dropdowns, hero terminal replayed against a real Valkey in CI

---

# Search, theme, languages

<div class="grid3">
<Clip src="/clips/search.mp4" caption="Search commands, topics, posts and pages: / or Ctrl+K" />
<Clip src="/clips/theme.mp4" caption="Light and dark theme, follows the OS" />
<Clip src="/clips/languages.mp4" caption="Five languages (draft translations)" />
</div>

- One search and one theme across every section, including the project sites

---

# Get started in four steps

<div class="grid2">
<Clip src="/clips/get-started-steps.mp4" caption="Run Valkey, connect from code, next steps" />
<Clip src="/clips/get-started.mp4" caption="Four guided steps, each with a check and a fix" />
</div>

- Docker tab: `valkey/valkey:9-alpine`, always the latest Valkey 9 release
- macOS, Linux, source, Kubernetes and in-browser tabs on the same page
- Page feedback without tracking: "No" opens a prefilled GitHub issue

---

# Code samples in seven languages

<div class="grid2">
<Clip src="/clips/blog-languages.mp4" caption="Pick a language once; every block on the page follows" />
<div>

<p style="margin-top:0">
<span class="tag">Python</span> <span class="tag">Java</span> <span class="tag">TypeScript</span> <span class="tag">PHP</span> <span class="tag">C#</span> <span class="tag">Ruby</span> <span class="tag">Go</span>
</p>

- Blog posts and guides share one tab component and one remembered choice
- The Get started "Connect" page uses the same labels, plus Swift
- No JavaScript: every block is shown, labelled
- Tutorials stay Python and Node.js for now, because CI runs them against Valkey

</div>
</div>

---

# New look for the blog

<div class="grid2">
<Shot src="/shots/blog-post.jpg" class="shot" />
<Shot src="/shots/blog-index.jpg" class="shot" />
</div>

- Featured image, author, date and reading time in the post header
- Categories, author pages and Atom feed kept from the live site
- 80 posts imported; each also has a Markdown copy for agents

---

# Meetup groups on a world map

<div class="grid2">
<Clip src="/clips/meetup-map.mp4" caption="One dot per group; select a dot to jump to its card" />
<Shot src="/shots/meetup-map.jpg" class="shot" />
</div>

- Drawn at build time with d3-geo and Natural Earth land, no map service
- Dot size follows the member count; coordinates live in one file, and the build fails if a new group has none

---

# Docs: commands and topics

<div class="grid3">
<Clip src="/clips/commands.mp4" caption="All 498 commands, filter by name or summary" />
<Shot src="/shots/command-set.jpg" class="shot" />
<Shot src="/shots/topics.jpg" class="shot" />
</div>

- Syntax, since-version, complexity and ACL categories on every command page
- "Feature state" badges for features added in a given version

---

# Docs that help you decide

<div class="grid3">
<Clip src="/clips/topics.mp4" caption="Topics: task shortcuts, Available since badges, hover definitions" />
<Clip src="/clips/cli.mp4" caption="valkey-cli quick reference by task" />
<Shot src="/shots/glossary.jpg" class="shot" />
</div>

- **Available since** badges on topic sections, taken from the text of valkey-doc
- **Glossary**: the first mention of a term shows its definition on hover or focus
- **valkey-cli reference**: every line runs in CI, and options are checked against `valkey-cli --help`

---

# Know which version to run

<div class="grid2">
<Clip src="/clips/releases.mp4" caption="Download, then release support status" />
<Shot src="/shots/support.jpg" class="shot" />
</div>

- Supported, ending soon or end of life, computed from the published support policy and the build date
- Every release page warns when it is a pre-release, has a newer patch, or ends within six months

---

# Use cases and tutorials

<div class="grid2">
<Clip src="/clips/use-cases.mp4" caption="Seven use cases, each links its tutorials, commands and posts" />
<Clip src="/clips/tutorials.mp4" caption="Tutorials filter by goal and level" />
</div>

- Every transcript and program is replayed in CI (`pnpm test:tutorials`)

---

# Deep dives and diagrams

<div class="grid2">
<Clip src="/clips/deep-dive.mp4" caption="Deep dive: how Valkey works inside, step by step" />
<Clip src="/clips/topology.mp4" caption="Replication, Sentinel and cluster topologies" />
</div>

- Animated with d3, still with `prefers-reduced-motion`, every step also written out

---

# Clients and integrations

<div class="grid2">
<Clip src="/clips/clients.mp4" caption="Client catalog: filter by language, or show only project-maintained" />
<Shot src="/shots/clients.jpg" class="shot" />
</div>

- 17 clients and 24 integrations, imported from valkey-io.github.io

---

# Project sites as sections

<div class="grid2">
<Clip src="/clips/projects.mp4" caption="Projects hub: GLIDE, Admin, Spring, Planet" />
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
<Shot src="/shots/glide.jpg" class="shot" />
<Shot src="/shots/admin.jpg" class="shot" />
<Shot src="/shots/spring.jpg" class="shot" />
<Shot src="/shots/planet.jpg" class="shot" />
</div>
</div>

- Mockups for now: the full GLIDE, Admin and Spring docs are not imported yet

---

# Try it and see it

<div class="grid2" style="grid-template-columns:repeat(4,1fr);gap:12px">
<div><Shot src="/shots/try-valkey.jpg" class="shot" /><p style="font-size:.8rem;margin:4px 0 0">Try Valkey, workshop</p></div>
<div><Shot src="/shots/performance.jpg" class="shot" /><p style="font-size:.8rem;margin:4px 0 0">Performance dashboards</p></div>
<div><Shot src="/shots/events.jpg" class="shot" /><p style="font-size:.8rem;margin:4px 0 0">Events calendar</p></div>
<div><Shot src="/shots/how-it-works.jpg" class="shot" /><p style="font-size:.8rem;margin:4px 0 0">How it works</p></div>
</div>

- **Try Valkey** runs a Valkey and CLI in the browser. **Performance** charts throughput across versions. **Events** has a calendar and a page per event. **How it works** names the repo and commit behind each page

---

# Still to design

<div class="eyebrow">Not in the mockup yet</div>

- **Understand the names**: Valkey, Redis OSS and managed services, in one box. Needs maintainer sign-off on the wording
- **Run on Kubernetes**: Helm, then an operator, then day-2 tasks
- **Docs version picker**: needs release tags from valkey-doc
- **Full translations**: five languages exist as drafts

---

# Brand, accessibility and agents

<div class="grid2">
<div>

- Brand page with logos, colours, fonts and icon set
- Mobile layout checked at 360, 390 and 768 px
- `llms.txt`, a Markdown copy of each doc page, JSON API and JSON-LD
- Closed to crawlers until launch

</div>
<Shot src="/shots/brand.jpg" class="shot" />
</div>

---
clicks: 6
---

# Old URLs keep working

<RedirectMap :step="$clicks" />

<p style="font-size:.85rem">The last two redirects already run in the mockup's CloudFront function. Subdomain redirects are a proposal.</p>

---

# What changes for whom

<div class="grid3">
<div class="card good"><h3>Users</h3><p>One search, one theme, one language choice. A Java question and a command lookup happen on the same site.</p></div>
<div class="card good"><h3>Project teams</h3><p>Docs stay in your repo. The site imports them and checks links, so a section never goes stale in a second place.</p></div>
<div class="card good"><h3>Website maintainers</h3><p>One build, one deploy, one brand file. Content imports are scripts with tests, not copy and paste.</p></div>
</div>

---

# Quality gates already in place

<div class="grid2">

- 154 unit tests: search ranking, importers, diagrams, meetup coordinates
- Tutorial and use-case transcripts replayed against a real Valkey in CI
- Phone layout checked at 360, 390 and 768 px
- No SVG over 500 KB, checked in CI

<div class="card good"><h3>Walkthrough</h3><p>A scripted tour records the whole site with rrweb and fails when a feature breaks. This deck's clips come from it.</p></div>
</div>

---
class: dark-slide
---

# Proposed roadmap

<div class="eyebrow">Draft, dates to be agreed with the website maintainers</div>

1. **Align**: review the mockup with the website and docs maintainers
2. **Import**: pull GLIDE, Spring and Admin docs from their repos, as `valkey-doc` already is
3. **Search**: one index across all sections
4. **Redirects**: map every old subdomain URL to its new path, test them
5. **Parallel run**: new site at a preview host, old sites unchanged
6. **Switch**: DNS cutover, keep redirects permanently

---

# Open questions

- Which framework does the live site use: Astro (mockup) or stay on Zola?
- Do project teams want docs inside their repo (imported) or in the website repo?
- Versioned docs: how many Valkey and client versions are shown?
- Who reviews translations?
- Planet: embed as a section or keep it separate, linked?
- Hosting and CDN under the Linux Foundation

---
class: dark-slide
layout: center
---

<img src="/brand/valkey-horizontal-white.svg" style="height:46px;margin:0 auto 24px" />

# Feedback welcome

<span class="lav">Review the mockup and tell me what is missing</span>
