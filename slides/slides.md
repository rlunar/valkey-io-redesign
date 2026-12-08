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
<div>

- Six top-level items with dropdowns
- Search over commands, topics, posts and pages (`/` or Ctrl+K)
- Light and dark theme that follows the OS
- Hero terminal replayed against a real Valkey in CI

</div>
<img src="/shots/home.jpg" class="shot" />
</div>

---

# Docs: commands and topics

<div class="grid2">
<img src="/shots/commands.jpg" class="shot" />
<img src="/shots/command-set.jpg" class="shot" />
</div>

- One page per command with syntax, since-version, complexity, ACL categories
- "Feature state" badges for features added in a given version
- Glossary terms link on first mention

---

# Use cases and tutorials

<div class="grid2">
<img src="/shots/usecases.jpg" class="shot" />
<img src="/shots/tutorials.jpg" class="shot" />
</div>

- Caching, sessions, queues, rate limiting, leaderboards, messaging, vector search
- Every transcript and program is replayed in CI (`pnpm test:tutorials`)
- Animated topology diagrams and deep dives explain internals

---

# One section per project

<div class="grid2">
<img src="/shots/projects.jpg" class="shot" />
<div>

| Today | Mockup path |
|---|---|
| glide.valkey.io | `/glide/` |
| spring.valkey.io | `/spring/` |
| valkey-admin.valkey.io | `/valkey-admin/` |
| planet.valkey.io | `/planet/` |
| Client list | `/clients/` |

<p style="font-size:.85rem">GLIDE, Admin and Spring pages are still landing-page mockups. Their full docs are not yet imported.</p>

</div>
</div>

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
