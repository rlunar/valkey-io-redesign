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
<div><div class="big">153</div>unit tests passing</div>
</div>

<p class="lav" style="margin-top:26px">Counts from the last content import (2026-11-27) and the test run on the current checkout.</p>

---

# Home and navigation

<div class="grid2">
<Clip src="/clips/home-caching.mp4" caption="Home: caching diagram with a live MONITOR window" />
<img src="/shots/home.jpg" class="shot" />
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

# Docs: commands and topics

<div class="grid3">
<Clip src="/clips/commands.mp4" caption="All 498 commands, filter by name or summary" />
<img src="/shots/command-set.jpg" class="shot" />
<img src="/shots/topics.jpg" class="shot" />
</div>

- Syntax, since-version, complexity and ACL categories on every command page
- "Feature state" badges for features added in a given version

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
<img src="/shots/clients.jpg" class="shot" />
</div>

- 17 clients and 24 integrations, imported from valkey-io.github.io

---

# Project sites as sections

<div class="grid2">
<Clip src="/clips/projects.mp4" caption="Projects hub: GLIDE, Admin, Spring, Planet" />
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
<img src="/shots/glide.jpg" class="shot" />
<img src="/shots/admin.jpg" class="shot" />
<img src="/shots/spring.jpg" class="shot" />
<img src="/shots/planet.jpg" class="shot" />
</div>
</div>

- Mockups for now: the full GLIDE, Admin and Spring docs are not imported yet

---

# Brand, accessibility and agents

<div class="grid2">
<div>

- Brand page with logos, colours, fonts and icon set
- Mobile layout checked at 360, 390 and 768 px
- `llms.txt`, a Markdown copy of each doc page, JSON API and JSON-LD
- Closed to crawlers until launch

</div>
<img src="/shots/brand.jpg" class="shot" />
</div>

---
clicks: 6
---

# Old URLs keep working

<RedirectMap :step="$clicks" />

<p style="font-size:.85rem">The last two redirects already run in the mockup's CloudFront function. Subdomain redirects are a proposal.</p>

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
