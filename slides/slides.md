---
theme: default
title: One Valkey website
info: Plan to consolidate the Valkey websites into one unified valkey.io. Mockup status and roadmap.
class: dark-slide
transition: slide-left
mdc: true
routerMode: hash
favicon: /favicon/favicon-32x32.png
---

<img src="/brand/valkey-horizontal-white.svg" class="logo" />

<div class="eyebrow" style="margin-top:130px">Proposal · design mockup</div>

# One Valkey website

Docs, clients and tools in one place

<span class="lav">Roberto Luna-Rojas · Valkey OSS @ AWS</span>

<!-- Draft. Mockup content marked "mockup" on the site is not real. -->

---
class: dark-slide
---

# Where is the answer?

<div class="grid3" style="margin-top:30px;color:#1A2026">

<div class="card"><h3>valkey.io</h3><p>Blog, download, community. Docs from a separate repo.</p></div>
<div class="card"><h3>glide.valkey.io</h3><p>Client docs, own theme and search.</p></div>
<div class="card"><h3>valkey-admin.valkey.io</h3><p>Admin UI docs.</p></div>
<div class="card"><h3>spring.valkey.io</h3><p>Spring Data Valkey docs.</p></div>
<div class="card"><h3>planet.valkey.io</h3><p>Community feed.</p></div>
<div class="card"><h3>GitHub READMEs</h3><p>Operator, Helm, bundle, modules.</p></div>
</div>

<p class="lav" style="margin-top:28px">"How do I connect from Java?" crosses three sites.</p>

---

# What it costs today

<div class="grid2" style="margin-top:20px">
<div class="card bad"><h3>Users</h3><p>No single search, mixed branding, versions scattered.</p></div>
<div class="card bad"><h3>Maintainers</h3><p>Several pipelines and themes. Content drifts.</p></div>
<div class="card bad"><h3>Discovery</h3><p>Search engines and agents see fragments.</p></div>
<div class="card bad"><h3>Contributors</h3><p>Unclear where a doc change belongs.</p></div>
</div>

---
clicks: 3
---

# Six sites become one

<MergeSites :step="$clicks" />

<!-- Click through: today, one shell, content moves in, redirects. -->

---

# One site, one shell

<div class="grid2">
<div>

- One header, search, theme and brand
- Content stays **in its home repo**, imported at build
- Projects keep their section and maintainers
- Old subdomains redirect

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

<p style="font-size:.85rem;margin-top:4px">Solid: imported today. Dashed: next.</p>

---
class: dark-slide
---

# What the mockup already shows

<Demo :to="['/tldr/', '/landing/']" />

<div class="eyebrow">Astro + Starlight, built from the real repos</div>

<div class="grid3" style="margin-top:26px">
<div><div class="big">498</div>commands</div>
<div><div class="big">85</div>topics</div>
<div><div class="big">80</div>blog posts</div>
<div><div class="big">61</div>release pages</div>
<div><div class="big">5</div>languages (draft)</div>
<div><div class="big">154</div>unit tests</div>
</div>

<p class="lav" style="margin-top:26px">Import of 2026-11-27.</p>

---

# Home and navigation

<Demo to="/" />

<div class="grid2">
<Clip src="/clips/home-caching.mp4" caption="Caching diagram with a live MONITOR window" />
<Clip src="/clips/navigation.mp4" caption="Six menus with dropdowns" />
</div>

---

# Search, theme, languages

<Demo :to="['/', '/commands/set/', '/es/']" />

<div class="grid3">
<Clip src="/clips/search.mp4" caption="One search: / or Ctrl+K" />
<Clip src="/clips/theme.mp4" caption="Light and dark, follows the OS" />
<Clip src="/clips/languages.mp4" caption="Five languages (draft)" />
</div>

---

# Get started in four steps

<Demo :to="['/get-started/', '/get-started/run-valkey/', '/get-started/connect/']" />

<div class="grid2">
<Clip src="/clips/get-started.mp4" caption="Each step has a check and a fix" />
<Clip src="/clips/get-started-steps.mp4" caption="Run, connect, next steps" />
</div>

- Docker, macOS, Linux, source, Kubernetes and in-browser tabs

---

# Code samples in seven languages

<Demo :to="['/blog/connect-to-valkey-with-glide/', '/get-started/connect/']" />

<div class="grid2">
<Clip src="/clips/blog-languages.mp4" caption="Pick a language once; every block follows" />
<div>

<p style="margin-top:0">
<span class="tag">Python</span> <span class="tag">Java</span> <span class="tag">TypeScript</span> <span class="tag">PHP</span> <span class="tag">C#</span> <span class="tag">Ruby</span> <span class="tag">Go</span>
</p>

- Same tabs in blog posts and guides
- Works without JavaScript

</div>
</div>

---

# New look for the blog

<Demo :to="['/blog/', '/blog/connect-to-valkey-with-glide/']" />

<div class="grid2">
<Clip src="/clips/blog.mp4" caption="Categories, posts, authors" />
<Shot src="/shots/blog-post.jpg" class="shot" />
</div>

- 80 posts imported, each with a Markdown copy

---

# Meetup groups on a world map

<Demo to="/community/meetup-groups/" />

<div class="grid2">
<Clip src="/clips/meetup-map.mp4" caption="One dot per group, sized by members" />
<Shot src="/shots/meetup-map.jpg" class="shot" />
</div>

- Drawn at build time, no map service

---

# Commands

<Demo :to="['/commands/', '/commands/set/']" />

<div class="grid2">
<Clip src="/clips/commands.mp4" caption="All 498 commands, filter by name" />
<Clip src="/clips/command-page.mp4" caption="Syntax, since-version, complexity, ACL" />
</div>

---

# Docs that help you decide

<Demo :to="['/topics/', '/topics/replication/', '/cli/', '/glossary/']" />

<div class="grid3">
<Clip src="/clips/topics.mp4" caption="Task shortcuts and Available since badges" />
<Clip src="/clips/cli.mp4" caption="valkey-cli by task, tested in CI" />
<Clip src="/clips/glossary.mp4" caption="Glossary with hover definitions" />
</div>

---

# Know which version to run

<Demo :to="['/download/', '/download/releases/#support']" />

<div class="grid2">
<Clip src="/clips/releases.mp4" caption="Download and support status" />
<Shot src="/shots/support.jpg" class="shot" />
</div>

- Supported, ending soon or end of life, from the published policy

---

# Use cases and tutorials

<Demo :to="['/use-cases/', '/tutorials/']" />

<div class="grid2">
<Clip src="/clips/use-cases.mp4" caption="Seven use cases with diagrams" />
<Clip src="/clips/tutorials.mp4" caption="Filter by goal and level" />
</div>

- Every transcript is replayed in CI

---

# Deep dives and diagrams

<Demo :to="['/learn/deep-dives/how-valkey-works/', '/topics/sentinel/', '/topics/cluster-tutorial/']" />

<div class="grid2">
<Clip src="/clips/deep-dive.mp4" caption="How Valkey works, step by step" />
<Clip src="/clips/topology.mp4" caption="Replication, Sentinel, cluster" />
</div>

---

# Clients and integrations

<Demo :to="['/clients/', '/integrations/']" />

<div class="grid2">
<Clip src="/clips/clients.mp4" caption="Filter by language or maintainer" />
<Shot src="/shots/clients.jpg" class="shot" />
</div>

- 17 clients, 24 integrations

---

# Project sites as sections

<Demo :to="['/projects/', '/glide/', '/valkey-admin/', '/spring/', '/planet/']" />

<div class="grid2">
<Clip src="/clips/projects.mp4" caption="GLIDE, Admin, Spring, Planet" />
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
<Shot src="/shots/glide.jpg" class="shot" />
<Shot src="/shots/admin.jpg" class="shot" />
<Shot src="/shots/spring.jpg" class="shot" />
<Shot src="/shots/planet.jpg" class="shot" />
</div>
</div>

- Placeholders until their docs are imported

---

# Try it and see it

<Demo :to="['/try-valkey/', '/performance/', '/events/']" />

<div class="grid3">
<div><Shot src="/shots/try-valkey.jpg" class="shot" /><p style="font-size:.8rem;margin:4px 0 0">Valkey in the browser</p></div>
<div><Shot src="/shots/performance.jpg" class="shot" /><p style="font-size:.8rem;margin:4px 0 0">Throughput by version</p></div>
<Clip src="/clips/events.mp4" caption="Events calendar" />
</div>

---

# Brand and agents

<Demo :to="['/brand/', '/llms.txt', '/commands/set.md', '/api/index.json']" />

<div class="grid2">
<Clip src="/clips/brand.mp4" caption="Logos, colours, fonts, icons" />
<Clip src="/clips/agents.mp4" caption="llms.txt, Markdown copies, JSON API" />
</div>

- Closed to crawlers until launch

---

# Still to design

- **Understand the names**: Valkey, Redis OSS, managed services
- **Run on Kubernetes**: Helm, operator, day-2
- **Docs version picker**
- **Full translations**

---
clicks: 6
---

# Old URLs keep working

<Demo :to="['/docs/topics/replication/', '/commands/SET/']" />

<RedirectMap :step="$clicks" />

<p style="font-size:.85rem">Last two run in the mockup today. Subdomains are proposed.</p>

---

# What changes for whom

<div class="grid3">
<div class="card good"><h3>Users</h3><p>One search, theme and language.</p></div>
<div class="card good"><h3>Project teams</h3><p>Docs stay in your repo.</p></div>
<div class="card good"><h3>Maintainers</h3><p>One build, one deploy, one brand.</p></div>
</div>

---

# Quality gates

<Demo :to="['/how-it-works/', '/tldr/']" />

<div class="grid2">

- 154 unit tests
- Tutorials replayed against real Valkey
- Phone layouts at 360, 390, 768 px
- Scripted walkthrough fails when a feature breaks

<Clip src="/clips/about-site.mp4" caption="Every page names its repo and commit" />
</div>

---
class: dark-slide
---

# Proposed roadmap

<div class="eyebrow">Draft, dates to be agreed</div>

1. **Align** with website and docs maintainers
2. **Import** GLIDE, Spring and Admin docs
3. **Search** across all sections
4. **Redirects** for every old URL
5. **Parallel run** on a preview host
6. **Switch** DNS, keep redirects

---

# Open questions

- Astro (mockup) or stay on Zola?
- Docs in project repos or the website repo?
- How many versions to show?
- Who reviews translations?
- Planet: section or separate?
- Hosting under the Linux Foundation

---
class: dark-slide
layout: center
---

<img src="/brand/valkey-horizontal-white.svg" style="height:46px;margin:0 auto 24px" />

# Feedback welcome

<span class="lav">What is missing?</span>
