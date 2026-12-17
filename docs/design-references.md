# Design references

Source: `/home/ec2-user/workplace/code/GitHub/oss/genai/awesome-design-md/design-md/<site>/DESIGN.md` (134 designs).
Rule: borrow structure and behavior. Colors, fonts, logos and imagery always come from the Valkey brand.
Method: I read the Overview paragraph of every design. Pages for the Tier 1 and 2 designs still need a full read in Phase 0 (sections Layout, Components, Do's and Don'ts). Entries marked "empty" had no readable overview in the first pass and need a direct read.

## Selection rule

valkey.io is mostly text: docs, commands, blog, tables, code. Reference designs must work with little or no photography. Photo-led designs are demoted. Use them only for a single non-image idea, and only if it works without photos.

## Tier 1: primary references (text-first)

| Design | Pattern to borrow | Valkey use |
|---|---|---|
| `github` | Hairline grid: full-height verticals, section-closing rules, fixed column width | Docs and blog framing, "engineering paper" feel |
| `tailwindcss` | Faint baseline hairlines that content sits on | Light-theme grid texture without images |
| `mixpanel` | Page as a ruled grid of cells, spec-sheet feel | Stats strip, command and release tables |
| `planetscale` | Database site set as a manual page, monospace | Command reference and CLI pages |
| `gitbook` | Calm paper canvas, warm neutrals, generous vertical air for docs | Docs and topics pages |
| `docker` | Warm off-white paper, terminal-as-print, alternating paper/oat/dark bands | Home and get-started rhythm |
| `vercel` | Sentence-case tight headlines, mono captions, soft stacked shadows, one dark band | Headings, captions, band rhythm |
| `linear.app` | Surface ladder, hairline borders, one accent | Dark track |
| `stripe` | Gradient band above the page, UI floating over it, tabular numerals | Hero: brand gradient plus terminal (no photo) |
| `raycast` | Command palette as chrome | Search UI |
| `svelte` | Technical-book typography: serif display, long-form reading measure | Blog posts and long topics |
| `ollama` | README-like page, install snippet in the hero | `/download/`, first-run command |

## Tier 2: strong, narrower use

| Design | Borrow | Valkey use |
|---|---|---|
| `mongodb` | Dark hero bands then white doc and pricing surfaces; pill CTA | Dual-mode: marketing dark, docs light |
| `clickhouse` | Near-black canvas, code and stats in dark cards, one voltage color | Stat call-outs |
| `supabase` | Product UI in 12px hairline containers, 2-up and stacked panes | Terminal, MONITOR and topology composition |
| `hashicorp` | Multi-product portfolio on one dark system, charcoal cards, translucent hairlines | `/projects/` hub: Glide, Valkey Admin, Spring, Planet |
| `nuxt`, `composio`, `langchain` | Dark-native dev pages separated by single rules | Dark mode details |
| `docker`, `gitbook`, `mintlify` | Warm paper canvas, terminal-as-print, docs-first layout, cinematic sky gradient hero | Docs landing, `/get-started/`, tutorials |
| `posthog`, `sentry`, `storybook` | Personality in illustration and glows on dev-tool pages | Community and events (Candy Bloom, Lavender Sky), used sparingly |
| `sanity`, `resend`, `ghost`, `cursor`, `replit` | Editorial developer pages, tight large headlines (some overviews empty or short) | Blog index and post pages, read in Phase 0 |
| `ollama`, `opencode.ai`, `v0` | Under-designed, README-like, install snippet in the hero | `/download/` and the first-run command |
| `ibm`, `nvidia`, `oracle`, `sap` | Dense enterprise documentation systems (Carbon, cascades of facts) | Command reference density, participants and leadership pages |
| `anthropic`, `openai`, `basecamp`, `cohere` | Research-library and memo calm, text-led, sentence-case, color reserved for imagery | `/performance/`, blog long reads |
| `mercury`, `ramp`, `coinbase` | Quiet precise tone for a trust story | Governance, leadership, Linux Foundation sections |

## Demoted: photography-led (not primary)

| Design | Why demoted | Idea kept, if any |
|---|---|---|
| `apple` | Tiles exist to frame product renders | Single-accent discipline, one soft shadow, frosted two-row nav. Alternating light/dark bands only as flat color fields |
| `tesla` | Full-viewport photography | Sparse nav only |

## Tier 3: single ideas only

| Design | Idea |
|---|---|
| `spacex`, `bugatti`, `ferrari`, `bmw-m` | Full-bleed cinematic hero with minimal text (only if we use the photo hero) |
| `airbnb`, `pinterest`, `dji`, `meta` | Photography-led grids; only for events and meetup photos |
| `figma`, `framer`, `notion`, `miro`, `monday` | Playful illustration; mostly off-brand, skim for the community page |
| `snowflake`, `databricks`, `algolia`, `circleci`, `gitlab`, `bitbucket`, `netlify`, `prisma`, `expo`, `huggingface`, `retool`, `together.ai` | Dev and data platform marketing patterns; read only when a gap appears |
| `1win`, `binance`, `nike`, `paypal`, `playstation`, `nintendo-2001`, `dell-1996`, `jenkins` | Not a fit (brand mood, density or era); excluded |
| `kraken`, `lamborghini`, `lovable`, `mastercard`, `runwayml`, `spotify`, `starbucks`, `theverge`, `renault`, `replicate`, `revolut` | Overview empty in first pass; check before ruling out |

## Cross-cutting findings

1. The strongest shared idea is a single accent used for every interactive element (`apple`, `linear.app`, `vercel`). This matches the brand rule that BlueAura is the accent.
2. Alternating light and dark bands as section dividers (`apple`, `vercel`, `mongodb`) fit the brand pair BestWhite and BlackDenim, with PurpleIndigo for depth.
3. Hairline borders instead of heavy shadows (`linear.app`, `github`, `tailwindcss`, `raycast`) fit the brand's flat shape rules. Use MistyIce on light and a translucent Lavender on dark.
4. Reference typefaces are all proprietary or off-brand. Keep Open Sans (all content), Inter (logo and banners) and Cascadia Code (code), and copy only scale, tracking and weight rhythm.
5. Several references use color for status or stars. Valkey needs a status palette decision (see the plan, section 7).

## Synthesis from the full read (Tier 1, 2026-12-14)

All 12 Tier 1 files were read in full. Raw per-file tables with source sections and values are in `docs/reference-notes.md`. Values below are from those files and are translated to Valkey tokens. Items marked "derived" are our own suggestions and need a visual check.

### Dark theme foundation

| Decision | From | Value for Valkey |
|---|---|---|
| Surfaces as a ladder, not shadows | `linear.app` (Elevation & Depth), `raycast` | Canvas `#1A2026`, then 4 lifted steps about 2 lightness points apart (derived from BlackDenim) |
| Hover and selected state | `linear.app` | One step up the ladder |
| Hairlines, 3 strengths | `linear.app`, `raycast`, `vercel` | MistyIce at about 8 / 14 / 20% alpha on dark (derived), MistyIce solid on light |
| Focus ring | `linear.app` | 2px BlueAura at 50% |
| No drop shadows on dark | `linear.app`, `raycast` | Shadows only in light theme, soft and stacked (`vercel`) |

### Type

| Decision | From | Value for Valkey |
|---|---|---|
| Negative tracking on display | `linear.app`, `vercel`, `gitbook` | About -2% to -3% at 40px and up, 0 at body (check with Play) |
| Absolute line heights | `vercel` | 16/24, 14/20; prose 18/27 (`svelte`) |
| Heading steps per breakpoint | `stripe`, `gitbook` | 60 → 48 → 32 → 26 → 22, inside the brand scale |
| Mono for the technical layer only | `vercel`, `docker`, `tailwindcss`, `github` | Cascadia Code for eyebrows, table headers, code, keycaps; 11-13px uppercase, +0.4 to +1.2px tracking |
| Tabular numbers in tables and stats | `stripe` | `font-variant-numeric: tabular-nums` |
| Reading measure | `svelte` | Prose column about 760-832px, body 18/27 |

### Layout and rhythm

| Decision | From | Value for Valkey |
|---|---|---|
| Max width and gutters | `vercel` | 1400px, gutters 24px desktop, 16px mobile (matches brand) |
| Section spacing that steps down | `raycast`, `ollama`, `svelte`, `linear.app` | 100 / 60 / 50px on the 10px rhythm |
| Hairline page grid | `github`, `tailwindcss`, `mixpanel` | Full-height vertical hairlines and section-closing rules on home and docs index |
| Card grid | `linear.app`, `gitbook` | 3-up → 2-up → 1-up at 1024 and 768; 24px padding; 1px hairline; no shadow |
| Breakpoints | `docker`, `gitbook` | Keep brand 768 / 1024 / 1400; add 600 for phones |
| Bands | `docker` | Flat alternating bands; rounded tops at 18-20px (brand radius) |

### Components

| Component | From | Anatomy |
|---|---|---|
| Header | `linear.app`, `gitbook` | 56-80px; brand says min 80px with logo 130x46, so keep 80 |
| Search | `raycast`, `github`, `tailwindcss` | Command palette, 36px trigger with "/" keycap, 6px-radius result rows |
| Code block | `svelte`, `tailwindcss`, `planetscale` | 36px header bar (filename, language tabs, copy), 1px hairline, 8-10px radius, 64px right padding to clear the copy button |
| Install snippet | `ollama`, `docker` | 42-48px one-line command chip with copy icon, wraps instead of cutting; OS tabs (36px group, 28px segments) on `/download/` |
| Terminal card | `ollama` | 16px padding, 1px hairline, muted comments |
| Docs sidebar | `vercel`, `svelte` | Rows with a 2px left active bar in BlueAura; links 16/24 |
| Data tables | `vercel`, `github`, `docker`, `mixpanel` | Mono header, cell padding 8x12 (dense) to 12x28 (compare), 1px row rules, tnum; scroll at 768, stack to cards on mobile (`raycast`) |
| Filter chips | `tailwindcss`, `raycast` | 28px, filled when active: commands index groups |
| Command index rows | `tailwindcss` | About 65px rows with tags |
| Buttons | `github`, `mixpanel`, `linear.app` | 32px compact, 40px main; BlueAura filled with BlackDenim text (contrast 4.92), secondary translucent with hairline; radius 4-8, not pills |
| Eyebrow label | `docker`, `github` | Mono uppercase with arrow link, optional outlined tag (1px at 32%) |
| Callouts | `planetscale` | Left bar or 1px frame; Burgundy = notice, BlueAura = tip, with icon and label |
| FAQ | `mixpanel`, `ollama` | Hairline rows; expanded by default |
| Footer | `vercel`, `planetscale` | 4-5 columns, hairline dividers, BlackDenim |
| CTA rule | `raycast`, `stripe` | One primary CTA per band |

### Rejected across all 12

Pill radii everywhere, gradient meshes, glass effects, product screenshots, logo strips, avatars, pricing cards, 3D or particle art, oversized wordmarks, thin display weights, and every reference color, font and cream canvas.

### Open checks for Phase 1

1. Dark ladder steps and hairline alpha are derived. Check them on screen.
2. Tracking values come from other fonts. Test them with Open Sans.
3. `ollama` has no docs pages captured, so it informs the home and download pages only.
