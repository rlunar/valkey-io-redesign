# valkey.io redesign plan

Status: draft for review. No site code has been changed yet.
Date: 2026-12-12

## 1. Goal

Redesign the valkey.io mockup (Astro + Starlight, this directory) so it:

1. Follows the Valkey brand (hard constraints, never overridden).
2. Borrows layout, depth, component and interaction patterns from `awesome-design-md` (soft inspiration, translated into brand tokens).
3. Keeps all existing content, routes, i18n, tests and agent surfaces (`llms.txt`, `.md` copies, JSON-LD) working.

## 2. Inputs

| Input | Path | Role |
|---|---|---|
| Mockup | `/home/ec2-user/workplace/code/GitHub/rlunar/valkey-sandbox/valkey.io/` | Code to change |
| Design references | `/home/ec2-user/workplace/code/GitHub/oss/genai/awesome-design-md/design-md/<site>/DESIGN.md` | Patterns to borrow |
| Brand | `/home/ec2-user/workplace/code/GitHub/rlunar/valkey-shareable-content/valkey-brand/` | Rules to obey |

Brand sources, in priority order:

1. `valkey_brand_guidelines.md` (v2.0). Authoritative.
2. `ValkeyDesignSystem/` (`tokens/*.css`, `guidelines/*.card.html`, `components/`, `ui_kits/website/`, `readme.md`). Ready-made tokens and a website recreation.
3. `valkey-gradients.css` (ten canonical gradients), `Valkey-Branding.md` (palette, code themes).
4. `logo-svgs/`, `Valkey-Fonts/`, `valkey-icons/`, `valkey-diagrams/`.
5. `valkey-io-capture/` (screenshots of the live site, useful as a "before" baseline).

Already in the mockup: `src/data/brand.ts`, `src/styles/brand.css`, `public/brand/` (the `/brand/` page). The brand assets are copied in, so no new asset import is expected, only checking for gaps.

## 3. Brand constraints (non-negotiable)

- Palette: ValkeyBlueAura `#6983FF`, BlackDenim `#1A2026`, BestWhite `#FFFDFA`, PurpleIndigo `#30176E`, PalaceBurgundy `#642637`, Candy `#E0A2AF`, SummerLavender `#BCB5E7`, ColdCream3 `#F7FBFE`, MistyIce `#D3DDE7`. No new hues. Status colors (green, red, amber) only as functional signals, never decoration, never color alone.
- Proportions: mostly BestWhite, ColdCream3 or BlackDenim. PurpleIndigo for depth. BlueAura is the accent. Candy, Lavender, Burgundy are rare.
- Gradients: only the ten named tokens, angles and stops unchanged. Midnight Aura (dark hero), Ice Aura (light technical). Body text never sits directly on a multi-stop gradient.
- Type (brand owner, 2026-12-14; overrides the guideline's "Play for titles"): Open Sans for all website content, headings included; Inter for the logo and banners; Cascadia Code (monospace) for code, ligatures off. Play is for some demos only, never on the website. Desktop scale: 70 / 60 / 40 / 32 / 24 / 18 / 16 / 14.
- Contrast: 4.5:1 for normal text. BlueAura on light and white on BlueAura (about 3.3:1) are large text and controls only. Candy and Lavender never carry text on light.
- Shape: 18-20px large panels, 8-10px inner cards and code, 4-8px controls, pills 999px. Square where tables, terminals or diagrams need it.
- Spacing: 10px rhythm, max width 1400px, prose 800-890px, breakpoints 768 / 1024 / 1400.
- Logo: clear space, minimum size and approved variants per section 1 of the guidelines. No recolor, stretch or effects.
- Voice: direct, technical, no hype, no emoji, "Valkey" not "VALKEY" (except display caps), "open source" unhyphenated.
- Code themes: Carbon dark and light mappings from `Valkey-Branding.md`.

## 4. What to borrow from awesome-design-md

All 134 designs were screened; the full tiered shortlist is in `docs/design-references.md`. The references are other companies' brands, so take structure and behavior, never color, type or logos.

Selection rule: valkey.io is mostly text, so photography-led designs (`apple`, `tesla`, car and fashion sites) are demoted and only used for non-image ideas.

Primary references (Tier 1, text-first): `github`, `tailwindcss`, `mixpanel`, `planetscale`, `gitbook`, `docker`, `vercel`, `linear.app`, `stripe`, `raycast`, `svelte`, `ollama`.
Narrower use (Tier 2): `mongodb`, `clickhouse`, `supabase`, `hashicorp`, `docker`, `gitbook`, `mintlify`, `ollama`, `ibm`, `anthropic` and others, each tied to one page type.

Main patterns:

- Alternating flat light and dark bands as section dividers, no photography (`docker`, `vercel`).
- One accent for every interactive element: BlueAura (`linear.app`, `vercel`).
- Hairline borders over shadows (`linear.app`, `github`, `tailwindcss`).
- Gradient band with product UI floating above it (`stripe`): Ice Aura or Midnight Aura plus the hero terminal.
- Command-palette search (`raycast`).
- Monospace manual-page feel for command and CLI pages (`planetscale`).

Phase 0 deliverable: read the Tier 1 and 2 files in full and record, for each borrowed idea, the source file and section.

## 5. Current state (to audit in Phase 0)

- Layout: `src/layouts/Page.astro`; header and footer in `src/components/SiteHeader.astro` and `SiteFooter.astro`; theme toggle exists (`data-theme`).
- Styles: `src/styles/brand.css` (brand page only) plus site tokens (`--paper`, `--ink`, `--line`, `--purple`, `--card`) defined elsewhere in the layout. The README says the visual language was taken from `../valkey.tv`, not from the brand system.
- Home: `src/pages/index.astro` (4 lines, delegates to a component or `landing.astro`), `HeroTerminal.astro`, `MonitorTerminal.astro`, `Topology.astro`, `DeepDive.astro`.
- Starlight pages for commands, topics and blog use `StarPageFrame`, `StarTwoColumn`, `StarPageTitle`.
- Locales: `en`, `es`, `zh-cn`, `pt-br`, `de`. Longer German strings are the stress test for any header or card.

Known risk: the site tokens may not match the brand tokens. Phase 0 diffs them.

## 5b. Where designs live and how to preview them

Decision: one branch (`valkey-io/awesome-design-md`), a designs folder, an env switch.

| Piece | Where |
|---|---|
| Shared brand tokens | `src/styles/tokens/` |
| One folder per design option | `src/designs/<name>/` (CSS, layout parts, a short `README.md`) |
| Active design | env var `DESIGN=<name>`, read at build time; default is the current look |
| Index of options | `/designs/` page, built only when `DESIGN_INDEX=true`, with screenshots |
| Plans and notes | `docs/` |

Preview:

- `DESIGN=docker pnpm dev` runs one design.
- Use `--port` to run two at once and compare.
- `scripts/test_mockup.sh --shots` captures screenshots per design into `docs/after/<name>/`.

Keep the code clean:

- Page files stay the same. Designs change tokens and shared layout parts only.
- A design may not edit files outside `src/designs/<name>/` and the one switch point in the layout.
- The production build ignores `DESIGN_INDEX` and unused design folders.
- When a design wins, move it into the main styles and delete the rest.
- Undo: delete `src/designs/` and the switch.

## 6. Phases

Each phase ends in a green `pnpm test`, `pnpm build`, `scripts/test_mockup.sh`, and one commit.

### Phase 0. Audit and baseline (no visual change)

- Capture "before" screenshots with `scripts/test_mockup.sh --shots` for home, get-started, commands, a command page, topics, a topic page, blog, a post, community, download, events, `/brand/`, in light and dark, at 360 / 768 / 1400. Store in `docs/baseline/` (check size; keep out of git if large).
- Token diff: list every color, font, radius and spacing in site CSS against `ValkeyDesignSystem/tokens/*.css`. Output `docs/token-audit.md` with: matches, off-brand values, missing tokens.
- Contrast audit of current pairings against the 4.5:1 rule.
- Deepen `docs/design-references.md` (draft exists): read the Tier 1 and 2 files in full, record source section per idea.

### Phase 1. Tokens

- Import brand tokens as the single source: `colors.css`, `typography.css`, `spacing.css`, `shape.css`, `gradients.css`, `fonts.css`, `code-theme.css` into `src/styles/tokens/` (or reference `public/brand/`).
- Define semantic tokens from guideline section 8.1 (surface, text, border, accent, focus) for light and dark.
- Map existing site variables (`--paper`, `--ink`, `--line`, `--purple`, `--card`) onto the new tokens so nothing breaks, then migrate usages.
- Self-host Open Sans, Inter and Cascadia Code (WOFF2, `font-display: swap`). No Play on the website.
- Map Starlight's variables (`--sl-color-*`, `--sl-font`) to the tokens so docs pages follow.
- Gate: no raw hex outside the tokens file (add a lint script, in the spirit of the existing `check:svg`).

### Phase 2. Global chrome

- Header: 80px min height, horizontal logo 130x46, sentence-case nav, search as a command-palette trigger, language picker, theme toggle. Check German and Chinese widths.
- Footer: BlackDenim surface, hairline columns, trademark and attribution text kept visible (guideline section 10).
- Focus rings in BlueAura, skip link, visible keyboard states.
- Motion: tokens from `motion-states.card.html`; all motion off under `prefers-reduced-motion`.

### Phase 3. Home page

- Hero: Midnight Aura (dark) or Ice Aura (light) band; Open Sans headline and subtitle (one sentence of substance, one of governance, per the readme voice notes); primary pill CTA plus a secondary link; `HeroTerminal` floating over the band on a solid surface.
- Stat strip: releases, commands (457), meetup groups, participants. Real numbers only, read from generated data, not typed.
- Use-case cards with the caching diagram and `MonitorTerminal`.
- One polarity-flipped dark band (for example "How Valkey works" with the topology diagram).
- Community and participants bands (Lavender Sky, Candy Bloom).
- Keep the no-JS first-scene behavior and reduced-motion handling.

### Phase 4. Docs surfaces

- Commands index and command pages, topics, tutorials, CLI reference, glossary: two-column layout with the brand aside, tables per guideline section 4.5, code blocks on the Carbon themes, the "Feature state" badge restyled in brand colors.
- Callouts: Burgundy for notices, BlueAura for tips; never color alone (icon plus label).

### Phase 5. Content and community pages

- Blog index and post, authors, events, community, meetup map, participants, leadership, download and releases, clients and integrations catalog, performance, try-valkey, projects hub and sub-project mockups.
- Apply the page-title gradient and card patterns from Phase 3. No page-specific color.

### Phase 6. Quality gates

- Accessibility: automated axe pass on 15+ pages in both themes; manual keyboard walk; contrast check script on token pairings.
- Responsive: extend `scripts/check-mobile.mjs`, run at 360 / 390 / 768 for all five locales.
- Performance: Lighthouse on home and a command page; budget LCP under 2.5 s (the hero is text and a terminal, so no hero image).
- Regression: `pnpm test`, `pnpm test:tutorials`, SVG size rule (500 KB), agent surfaces unchanged (`llms.txt`, `.md` copies, JSON-LD), crawler blocking unchanged (`noindex` stays).
- "After" screenshots in `docs/after/`, side by side with baseline.

## 7. Decisions needed from you

1. Default theme: light by default (the brand guideline default), with dark as an opt-in toggle. Earlier decision was dark by default; reversed after review. Both stay fully on-brand.
2. Hero imagery: decided, text-first. Gradient plus terminal, no full-bleed photo. Photos only where content needs them (events, people).
3. Scope of first pass: Phases 0-3 only (tokens, chrome, home), or all pages? Plan assumes 0-3 first, then review.
4. Starlight: keep as the docs engine (plan assumes yes).
5. Is the `../valkey.tv` visual language still wanted anywhere, or does the brand system fully replace it?

## 8. Risks

| Risk | Mitigation |
|---|---|
| Reference sites pull the design off-brand | Borrow structure only; every color and font comes from tokens; token lint in Phase 1 |
| Guideline vs live site conflict (headings, code font) | Follow the guideline for new work, record each deviation in `docs/token-audit.md` |
| BlueAura/white contrast (3.3:1) | Use BlackDenim text on BlueAura, or large text only |
| 457 command pages and 5 locales regress | Change tokens and shared components, not page files; run mobile and route checks every phase |
| Long translated strings break the header | Test de and zh-cn at 768 px in Phase 2 |
| Rollback | One commit per phase; work on a branch `redesign/brand-tokens` |

## 9. Output of each phase

| Phase | Files |
|---|---|
| 0 | `docs/baseline/`, `docs/token-audit.md`, `docs/design-references.md` |
| 1 | `src/styles/tokens/*`, lint script, Starlight variable map |
| 2 | `SiteHeader`, `SiteFooter`, `Page.astro`, `ThemeToggle`, `LanguagePicker`, `SiteSearch` |
| 3 | `landing.astro` / home components, stat strip component |
| 4-5 | Shared page frames, then per-page tweaks |
| 6 | `docs/after/`, `docs/qa-report.md` |
