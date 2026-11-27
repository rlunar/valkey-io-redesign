# valkey.io mockup (Astro + Starlight)

Design mockup for the new valkey.io. The visual language comes from `../valkey.tv`. Content marked "mockup" or "placeholder" is not real.

## Pages

- `/` landing.
- `/commands/`: all 457 commands (core + Search, JSON, Bloom, Large Object), one Starlight page each. Filter with `?group=` and `?q=`.
- `/topics/`: 85 valkey-doc topics, grouped like `topics/index.md`.
- `/community/`: port of the live valkey.io community page (data in `src/data/legacy/`).
- `/blog/`, `/blog/category/<slug>/`, `/blog/<slug>/`: 68 posts imported from valkey-io.github.io, plus a mock MDX post with multi-language `<CodeTabs>`.
- `/projects/` hub and sub-project mockups: `/glide/`, `/valkey-admin/`, `/spring/`, `/planet/` (latest 100 entries from the Planet Valkey Atom feed).

## Run

Needs Node 22.23.4+ (`.nvmrc` pins 24).

```sh
nvm use
pnpm install
pnpm dev            # or: pnpm build && pnpm preview
```

## Scripts

- `scripts/test_mockup.sh [--shots]`: build, serve on 127.0.0.1, check routes and basics, optional screenshots in `shots/`.
- `node scripts/import-content.mjs [--repos ../..] [--only commands,topics,blog,planet] [--offline]`: re-import content from the sibling checkouts and the Planet feed. Output (`src/content/`, `src/data/generated/`, `public/`) is committed so deploys don't need the checkouts. `src/data/generated/manifest.json` records the source commits.
- `infrastructure/scripts/publish_website.sh`: deploy or update the S3 + CloudFront stack. See `infrastructure/README.md`.

## Not built yet

Rust/Valkey Search API, `llms.txt`, `index.json`, `.md` twins, Atom feed, clients pages, downloads, events, GLIDE/Admin docs ingestion.
