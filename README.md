# valkey.io mockup (Astro + Starlight)

Design mockup for the new valkey.io. The visual language comes from the valkey.tv mockup. Content marked "mockup" or "placeholder" is not real.

## Pages

- `/` landing.
- Languages (mock): English (default, no prefix), `/es/`, `/zh-cn/`, `/pt-br/`, `/de/`. The home page and the get-started overview are translated (`src/i18n/<code>.ts`, draft translations to be reviewed by native speakers), as are the header, footer and search labels. Every other page is English-only; the language picker on it goes to that language's home page with a notice. `hreflang` alternates and `<html lang>` are set. Add a page to every language by listing it in `TRANSLATED` (`src/i18n/locales.ts`) and adding its strings.
- `/get-started/`: four guided steps (run, first commands, connect, next steps).
- `/use-cases/`: caching, sessions, queues, rate limiting, leaderboards, messaging, vector search (`src/data/use-cases.ts`). Each page links existing tutorials, guides, commands, integrations, posts and glossary terms (missing ids fail the build) and shows a transcript from `examples/use-cases/` that `pnpm test:tutorials` replays.
- Topic sections that valkey-doc opens with "*Available since Valkey X.Y.*" or "Starting with Valkey X.Y, …" get a kubernetes.io-style "Feature state" badge (`src/lib/since-badges.mjs`); the same list feeds "New in recent releases" on `/topics/` and each release page.
- Topology diagrams (`src/components/Topology.astro`): standalone, replication, Sentinel failover and a 3-shard cluster, drawn as static SVG from `src/lib/topology-core.ts` (layouts, CRC16 hash slots checked against `CLUSTER KEYSLOT`) and animated with d3 (`src/lib/topology-anim.ts`, d3-selection/transition/ease) while on screen; still with `prefers-reduced-motion`. Nodes are the brand `persistence` cylinder with the Valkey icon. Shown on `/topics/replication/`, `/topics/sentinel/`, `/topics/cluster-tutorial/` (`TOPIC_TOPOLOGY`, via `StarTwoColumn.astro`) and all four on `/use-cases/`.
- Home hero terminal (`src/components/HeroTerminal.astro`, `src/lib/terminal-core.ts`): types the scenes in `examples/home/*.cli` (one file per scene), which `pnpm test:tutorials` replays against Valkey; the first scene is static text without JavaScript or with reduced motion, and the terminal reserves the height of the longest scene. The home page also shows the caching diagram above the use-case cards, with a `valkey-cli MONITOR` window beside it (`src/components/MonitorTerminal.astro`) that prints each command the diagram sends in MONITOR's format (`monitorLine`, tested against output captured from Valkey 9.2.1).
- `/learn/deep-dives/` (Learn menu): step-by-step animated walkthroughs of Valkey internals, after a lesson style with Play/Back/Next/slider and every step written out (works without JavaScript). Scenes are data in `src/lib/deepdive-core.ts` (facts checked against the valkey source, see its header), rendered by `src/components/DeepDive.astro` with d3; pages listed in `src/data/deep-dives.ts`; "Try it" transcripts in `examples/deep-dives/` run in CI. First: `/learn/deep-dives/how-valkey-works/`.
- `/community/meetup-groups/`: the 10 existing meetup groups by region (member counts, founded month, link to each group on Open Community Groups), then the charter. The list is imported by `node scripts/import-meetup-groups.mjs` (`pnpm import:groups`) from ocgroups.dev/valkey into `src/data/generated/meetup-groups.json`; the import fails if it finds fewer groups than ocgroups reports (its community page itself lists only 8 of 10). Re-run it to refresh the numbers.
- `/glossary/`: Valkey terms from `src/data/glossary.mjs`; `src/lib/rehype-glossary.mjs` links the first mention of each term on topic and tutorial pages, with a hover/focus definition (`GlossaryTips.astro`).
- `/cli/`: valkey-cli quick reference by task (kubectl Quick Reference style), rendered from `examples/cli-reference/*.sh`; `pnpm test:tutorials` runs every line and checks options against `valkey-cli --help`.
- `/tutorials/`: hands-on tutorials (`src/content/tutorials/*.mdx`) filterable by goal, level and hands-on, plus existing valkey-doc topics listed as guides (`src/data/tutorial-guides.ts`). Code shown on each page is imported from `examples/tutorials/<slug>/`, the same files CI runs.
- `/commands/`: all 457 commands (core + Search, JSON, Bloom, Large Object), one Starlight page each. Filter with `?group=` and `?q=`.
- `/topics/`: 85 valkey-doc topics, grouped like `topics/index.md`.
- `/community/`: port of the live valkey.io community page (data in `src/data/legacy/`).
- `/blog/`, `/blog/category/<slug>/`, `/blog/<slug>/`: 68 posts imported from valkey-io.github.io, plus a mock MDX post with multi-language `<CodeTabs>`.
- Site pages from valkey-io.github.io: `/download/` (+ `/download/releases/<slug>/`, 47 releases), `/events/` (calendar + 36 event pages), `/clients/` and `/integrations/` (catalog from `_data/libraries/`, filtered by upstream `libraries.js`), `/participants/`, `/leadership/` (TSC), `/performance/`, `/try-valkey/` (V86 emulator), `/connect/`, `/code_of_conduct/`, `/community/meetup-groups/`, `/community/<conference>/`, `/authors/`, `/atom.xml`, `/slack/` (redirect).
- `/presentation/`: Slidev deck on consolidating the Valkey sites (`slides/`, a pnpm workspace package). `pnpm build` writes it to `dist/presentation/`. Run it alone with `pnpm --filter valkey-io-one-site-deck dev`.
- `/video/`: the 96 s guided demo film (`video/`, HyperFrames) with a chapter list that seeks. The MP4 is not in git: `video/make.sh` renders it, and `pnpm build` copies it into `public/media/` (`scripts/copy-film.mjs`). Without a render the page shows a note.
- `/projects/` hub and sub-project mockups: `/glide/`, `/valkey-admin/`, `/spring/`, `/planet/` (latest 100 entries from the Planet Valkey Atom feed).

## Crawlers and agents

Closed to crawlers and AI training for now: `robots.txt` disallows everything, every page has `<meta name="robots" content="noindex, nofollow">`, and CloudFront adds `X-Robots-Tag: noindex, nofollow` to every response (including the `.md`, `.json` and `.txt` files). To open it, build with `ALLOW_CRAWLERS=true` and deploy the stack with `-c allow_crawlers=true`; both are needed.

For agents (logic in `src/lib/agent-core.ts`, tests in `scripts/agent-core.test.ts`):

- `/llms.txt` ([llmstxt.org](https://llmstxt.org/) layout): summary, licence note and links to the Markdown copies.
- Markdown copy of every command, topic and blog post: the page path plus `.md` (`/commands/set.md`, `/topics/persistence.md`, `/blog/<slug>.md`), with indexes `/commands.md`, `/topics.md`, `/blog.md`. Importer HTML (meta strip, syntax box, licence note) becomes Markdown; MDX `<CodeTabs>` become one labelled code block per language. Pages link their copy with `<link rel="alternate" type="text/markdown">`.
- `/api/index.json` lists the data files: `/api/commands.json`, `/api/topics.json`, `/api/blog.json`, plus `/search-index.json`, `/atom.xml` and the sitemap.
- JSON-LD: `WebSite` on the home page, `TechArticle` (CC BY-SA 4.0) on command and topic pages, `BlogPosting` on posts.
- Sitemap `<lastmod>` for blog posts and release pages. Docs pages have none until the importer records per-file commit dates.

## Run

Needs Node 22.23.4+ (`.nvmrc` pins 24).

```sh
nvm use
pnpm install
pnpm dev            # or: pnpm build && pnpm preview
```

## Rules

- No SVG may be larger than 500 KB (checked by `pnpm check:svg`, `scripts/test_mockup.sh` and CI). A big SVG is almost always a base64 JPEG/PNG inside an SVG wrapper: downscale and recompress the raster, or use a WebP/AVIF. `node scripts/import-content.mjs` warns when an upstream SVG breaks the rule, because a re-import copies it back.

## Scripts

- `pnpm test`: unit tests for search ranking (`scripts/search.test.ts`) and the command page generator (`scripts/import-content.test.mjs`, fixtures in `scripts/fixtures/`).
- `pnpm test:tutorials`: starts `valkey/valkey` in Docker, replays each tutorial's `session.cli` and runs its Python and Node.js programs, diffing output with `expected.txt`. First run `npm install --prefix examples/tutorials` and `pip install -r examples/tutorials/requirements.txt` (or set `PYTHON=` to a venv's python).
- `node scripts/check-mobile.mjs http://127.0.0.1:4399`: loads 34 pages at 360/390/768 px in headless Chrome; fails on horizontal overflow or a missing menu button (also run by `test_mockup.sh`).
- `scripts/test_mockup.sh [--shots]`: build, serve on 127.0.0.1, check routes and basics, optional screenshots in `shots/`.
- `node scripts/import-content.mjs [--repos ../..] [--only commands,topics,blog,planet] [--offline]`: re-import content from the sibling checkouts and the Planet feed. Output (`src/content/`, `src/data/generated/`, `public/`) is committed so deploys don't need the checkouts. `src/data/generated/manifest.json` records the source commits.
- `node scripts/export-diagrams.mjs <base-url> <out-dir>`: export the diagrams as standalone light and dark SVGs plus the Valkey node glyph, for `valkey-shareable-content/valkey-brand/valkey-diagrams/` (needs `pnpm preview` running and Chrome).
- `walkthrough/run.sh`: a scripted, reproducible tour of the whole mockup (Playwright drives it, rrweb records it, ffmpeg makes the video): an rrweb replay page, desktop and phone MP4s, a chapter list and a coverage report. It fails when a feature breaks. See `walkthrough/README.md`.
- `infrastructure/scripts/publish_website.sh`: deploy or update the S3 + CloudFront stack from your machine.
- `infrastructure/scripts/enable_github_deploy.sh`: one-time setup so GitHub Actions can deploy.

## CI/CD

`.github/workflows/valkey-io-mockup.yml`: pull requests build, test and synth, and re-generate the command pages from the source commits in `manifest.json` to check the committed pages still match (`commands-drift`), and run the tutorial code against a Valkey container (`tutorials`); pushes to `main` also deploy. Details in `infrastructure/README.md`.

## Not built yet

Rust/Valkey Search API, `llms-full.txt`, Markdown copies of get-started and tutorial pages, GLIDE/Admin docs ingestion.
