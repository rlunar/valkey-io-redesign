# Token audit (Phase 0)

Date: 2026-12-14. Scope: `src/styles/*.css`, `.astro` and `.ts` files under `src/`.
Brand source: `valkey-brand/ValkeyDesignSystem/tokens/*.css` and `valkey_brand_guidelines.md`.

## Summary

- The site has its own token set in `src/styles/tokens.css` ("Derived from valkey.tv"). It is not wired to the brand tokens.
- 93 distinct 6-digit hex values appear in 14 files under `src/`. Only about 6 are brand colors.
- Fonts: `/brand/` page loads the brand faces (`VK Play`, `VK Open Sans`, `VK Cascadia`). Site pages use `Open Sans` by name with no `@font-face`, and `ui-monospace` for code. Play is not used on the main site.
- Default theme follows the OS preference (`Page.astro` inline script). Decision: dark by default. Change: fall back to `dark` when no saved choice, instead of reading the OS.

## Color map: site token to brand token

| Site token | Light | Dark | Brand match | Action |
|---|---|---|---|---|
| `--purple` | `#6983ff` | same | ValkeyBlueAura | Keep, alias to `--valkey-blue-aura` |
| `--purple-deep` | `#30186e` | same | PurpleIndigo is `#30176E` (1 digit off) | Replace with brand value |
| `--footer` | `#1a2026` | same | ValkeyBlackDenim | Alias |
| `--navy` | `#002a3a` | same | none | Remove or map to BlackDenim |
| `--ink` | `#10131b` | `#e7eaf3` | BlackDenim `#1A2026` / ColdCream3 `#F7FBFE` | Replace |
| `--ink-2` | `#2d3748` | `#c9cfdc` | none (website legacy `--valkey-ink-soft` is `#2D3748`) | Keep as legacy alias or use BlackDenim at 80% |
| `--muted` | `#647782` | `#9aa6b8` | none | Needs a brand-derived muted (see contrast) |
| `--paper` | `#f7f8fb` | `#0e1117` | BestWhite `#FFFDFA` / ColdCream3 / BlackDenim | Replace: light `#FFFDFA`, dark `#1A2026` |
| `--paper-2` | `#edf2ff` | `#121726` | none | Map to ColdCream3 (light) and a BlackDenim-to-Indigo mix (dark) |
| `--card` | `#ffffff` | `#161b24` | Pure White (allowed for UI surfaces) | Light keep. Dark: derive from BlackDenim |
| `--line` | `#dfe3eb` | `#273041` | MistyIce `#D3DDE7` | Light: MistyIce. Dark: translucent Lavender |
| `--tag-bg` | `#e9edff` | `#252052` | none | Derive from Lavender/Indigo |
| `--accent-ink` | `#30186e` | `#c9d2ff` | PurpleIndigo / SummerLavender `#BCB5E7` | Replace |
| `--code-bg`, `--hover-bg` | various | various | Carbon themes in `Valkey-Branding.md` | Use brand code theme surface (BlackDenim dark, ColdCream3 light) |
| `--link` | `#4258c7` | `#9fb0ff` | legacy site link `#2054B2` | Light: use `--valkey-link-blue` or PurpleIndigo. Dark: BlueAura or Lavender |

Off-brand literals seen in CSS (count in `site.css`, `catalog.css`, `tokens.css`): `#16a34a`, `#dc2626`, `#f59e0b`, `#d97706` (status colors), `#dfe4ff`, `#c9d2ff`, `#d7defc`, `#6f87ff`, `#0094ff`, `#3a424a`, `#24105a`, `#8b96a0`, `#fef9c3` and similar tints. 39 uses of `#fff`.

Rule for the redesign: status colors (green, amber, red) stay, defined once as functional tokens, always with an icon or label.

## Contrast (WCAG ratio, computed)

| Pair | Ratio | Rule (4.5 normal text) |
|---|---|---|
| Light: `--ink` on `--paper` | 17.5 | pass |
| Light: `--muted` on `--paper` | 4.39 | fails by 0.1 |
| Light: `--muted` on white card | 4.66 | pass |
| Light: link `#4258c7` on paper | 5.73 | pass |
| Light: BlueAura on paper | 3.14 | large text and controls only |
| White on BlueAura | 3.34 | large text and controls only |
| Dark: ink on paper | 15.7 | pass |
| Dark: muted on paper / card | 7.7 / 7.0 | pass |
| Brand dark: ColdCream3 on BlackDenim | 15.8 | pass |
| Brand dark: BlueAura on BlackDenim | 4.92 | pass (body size OK) |
| Brand dark: SummerLavender on BlackDenim | 8.5 | pass |
| Brand dark: MistyIce on BlackDenim | 11.9 | pass |
| BlackDenim text on BlueAura | 4.92 | pass: use this on blue buttons, not white |

Findings:

1. Light `--muted` text on `--paper` is 4.39:1. Fix by darkening the muted color.
2. Any white label on a BlueAura button fails (3.34). Use BlackDenim text, or large text only.
3. BlueAura on BlackDenim passes, so dark mode can use BlueAura for links and focus rings. This supports dark by default.

## Fonts

| Role | Brand | Site today | Action |
|---|---|---|---|
| Titles | Play 400/700 | Not used on main pages | Add `@font-face`, use for `h1`-`h3` and display |
| Body | Open Sans | `Open Sans` by name, no font file loaded in the stylesheet audit | Self-host the variable WOFF2 |
| Code | Cascadia Code, ligatures off | `ui-monospace` stack | Switch to Cascadia Code, `font-variant-ligatures: none` |
| Logo only | Inter | `VK Inter` on `/brand/` | Keep on `/brand/` only |

Font files already exist in `public/brand/fonts/`. Phase 1 can point the shared `@font-face` rules there instead of copying.

## Other differences

| Item | Brand | Site |
|---|---|---|
| Max width | 1400px | `min(1180px, 100vw - 48px)` |
| Large radius | 18-20px | `--radius: 14px` |
| Spacing | 10px rhythm | not tokenized |
| Gradients | 10 named tokens | not present in `tokens.css` |
| `theme-color` meta | n/a | `#30186e` (off by one digit from `#30176E`) |

## Phase 1 inputs

1. Add `src/styles/tokens/` from the brand token files, then alias the site variables (`--paper`, `--ink`, ...) to semantic brand tokens so pages keep working.
2. Dark theme first: base `#1A2026`, text `#F7FBFE`, accent `#6983FF`, lines from translucent Lavender.
3. Fix the three contrast findings above.
4. Add a token lint: no raw hex outside `src/styles/tokens/` except an allowlist.

## Not done yet in Phase 0

- Baseline screenshots: done, 78 PNGs in `docs/baseline/` (git-ignored, 104 MB), from `scripts/baseline-shots.mjs`.
- Full read of Tier 1 and 2 reference files, and per-idea source sections in `design-references.md`.

## Phase 1 result (2026-12-14)

| Change | Where |
|---|---|
| Brand tokens as the single source | `src/styles/tokens/` (`palette`, `fonts`, `typography`, `spacing`, `shape`, `gradients`, `code-theme`, `themes`, `starlight-map`) |
| Site variables aliased to tokens | `src/styles/tokens.css` (`--paper`, `--ink`, `--line`, ... keep working) |
| Dark by default | `src/layouts/Page.astro`, `src/components/StarThemeProvider.astro`; Starlight's ThemeSelect removed (`StarThemeSelect.astro`) because it re-applied the OS preference |
| Fonts | Play on `h1`-`h4`, Open Sans body, Cascadia Code with ligatures off |
| Contrast fixes | light muted 4.39 to 6.2; dark link 7.7; focus ring BlueAura; skip link BlackDenim on BlueAura |
| Token lint | `pnpm check:tokens` (ratchet, baseline 162 raw hex outside tokens) |

Checks: `astro build` OK (905 pages), `pnpm test` 154/154, `check:svg` OK, screenshots 78/78 in `docs/after/phase1/` with side-by-side `cmp-*.png`.

Still hard-coded (Phase 2-3): hero gradient and grid, header GitHub button (white on BlueAura, 3.3:1), terminal colors, footer, the 162 raw hex values (114 in `site.css`).

## Phase 2 result: header and footer (2026-12-14)

| Change | Detail |
|---|---|
| Page width | `--page` is now the brand max 1400px (was 1180px); 16px gutters at 900px and below, defined in `tokens.css` so Starlight's second copy cannot undo it |
| Header | 80px (`--header-height`), canvas at 92% with blur, hairline bottom; nav 15px; active item = accent-ink text plus 2px BlueAura underline |
| Menu breakpoint | below 1200px, or below 1340px for de, es and pt-br (`.long-nav`); measured needs: en 1187, es 1238, de 1277, pt-br 1320, zh-cn 1005 px of viewport |
| Dropdowns, search dialog | surface-3, strong hairline, 10px radius, menu shadow |
| Buttons | 40px min height, 8px radius, 16px text; `.btn-solid` is BlackDenim on BlueAura (4.9:1, was white at 3.3:1) |
| Footer | BlackDenim with hairline top, Cascadia Code column labels, fixed on-dark tokens; trademark notice, policy link and logo credit (guideline section 10) in all 5 languages |
| LF banner | aligned to `--page`; focus ring token |
| Focus and motion | one focus-visible rule for links, buttons, inputs, selects, summaries; reduced motion turns off smooth scroll, transitions and animations |

Why 15px nav and not the brand's 16px: at 16px the pt-br labels need about 1370px, so the nav would hide on most laptops in three languages. 15px keeps it visible from 1200px (en, zh-cn) and 1340px (de, es, pt-br).

Checks: build OK, `pnpm test` 154/154, `check:tokens` 153 (baseline lowered from 162), `scripts/check-mobile.mjs` OK on 43 pages at 360/390/768, header fit checked in 5 languages at 1200/1339/1340/1440 (no overflow, no wrapped labels), screenshots in `docs/after/phase2/`.

## Phase 3 result: home page (2026-12-14)

| Change | Detail |
|---|---|
| Hero | brand Midnight Aura gradient, fading 40px hairline grid, Play 70px headline (clamped), Lavender second line, Cascadia eyebrow, BlueAura primary button; text-first, no photo |
| Terminals | BlackDenim surface, hairline, brand dark code theme (`HeroTerminal`, `MonitorTerminal`, `.codeblock`) |
| Stat strip (new) | ruled row of 5 cells under the hero, counted at build time: commands (unique slugs), topics, releases, client libraries, meetup groups; labels in 5 languages |
| Sections | 100 / 60 / 50px rhythm; `.alt` bands use `--color-band` (indigo-tinted in dark, ColdCream3 in light); Cascadia kickers in accent-ink |
| Cards | hairline, no lift; hover one step up the surface ladder; mono tags; brand duotone icons replace the emoji on "Why Valkey" |
| Buttons | `.btn-primary` is the BlueAura accent everywhere (was a white-to-lavender gradient) |
| Install tabs | 36px segmented tabs, selected = raised surface plus BlueAura underline |
| CTA band | brand Indigo Pulse gradient, short text only |

Shared classes (`.hero`, `.card`, `.section-head`, `.btn-*`, `.codeblock`, `.tabs`, `.cta-band`) changed, so every page that uses them follows.

Note: the strip shows 498 commands (unique slugs in `commands.json`); the README still says 457.

Checks: build OK, `pnpm test` 154/154, `check:tokens` 121 (baseline lowered from 153), `check-mobile` OK on 43 pages, screenshots in `docs/after/phase3/`.

## Font correction (2026-12-14, brand owner)

Open Sans for all website content, headings included. Inter for the logo and banners. Cascadia Code (monospace) for code. Play is for some demos only and is not used on the website. This replaces the Phase 1 to 3 rows above that say "Play".

| Change | Where |
|---|---|
| Play `@font-face` removed; Inter added (used only where a banner or logo needs it) | `src/styles/tokens/fonts.css` |
| `--font-title` removed; `--font-banner` (Inter) added | `src/styles/tokens.css` |
| Headings, hero, stat numbers back to Open Sans | `src/styles/site.css`, `src/styles/starlight.css` |
| `/brand/` page: font roles, type scale faces, setup CSS, gradient sample labels (Inter) | `src/data/brand.ts`, `src/pages/brand/index.astro`, `src/styles/brand.css` |

The Play specimen card stays on `/brand/` (labelled "Demos only") so the files can still be downloaded. The brand source files in valkey-shareable-content still say "Play for titles" and were not changed.

## Phase 4 result: docs pages (2026-12-15)

| Change | Detail |
|---|---|
| Code themes | `src/lib/code-themes.mjs`: `valkey-dark` and `valkey-light` for Expressive Code, so every code block (commands, topics, tutorials, CLI reference, CodeTabs) uses the brand code colors; 10px radius, hairline, no shadow, Cascadia Code, ligatures off. Light comments use muted `#56616D` (6.1:1), not Burgundy, so comments never look like strings |
| Reading | docs body 17px / 1.7, paragraphs capped at 76ch; h2 with a hairline rule; underlined links |
| Inline code | surface-3, hairline, 4px radius |
| Tables | mono uppercase header, 1px row rules, tabular numbers, row hover, scroll on narrow screens |
| Callouts | left bar plus tinted surface, mono uppercase title with icon: note BlueAura, tip SummerLavender, caution PalaceBurgundy/Candy, danger status red |
| Sidebar | canvas panel, active row = surface-3 plus 2px BlueAura bar; group counts as quiet mono badges |
| On this page | mono uppercase label, active item marked in BlueAura |
| Meta strip, Feature state badge | Cascadia Code chips, 4px radius; "New" badge BlackDenim on BlueAura |
| Filter chips, command rows | 32px chips, 8px radius, BlueAura when active; rows hairline, hover one surface step; group/version line in muted mono |
| Tutorials | level shown as text plus dots (●○○ / ●●○ / ●●●), not green/amber/red; "Hands-on · tested" tag in status green with a check mark |

Contrast checked (WCAG): callout titles 6.1 to 9.9, caution text 10.2, hands-on tag 4.6 (light) and 7.6 (dark), code comments 6.1 (light) and 8.5 (dark), chips on BlueAura 4.9.

Build note: after changing Expressive Code themes, delete `node_modules/.astro` once. Astro's content cache otherwise keeps code blocks rendered with the old theme, which then show without a frame.

Checks: build OK, `pnpm test` 154/154, `check:tokens` 112 (was 121), `check:svg` OK, `check-mobile` OK on 43 pages. `pnpm test:tutorials` not run (needs Docker). Screenshots in `docs/after/phase4/` (before: `docs/after/phase4-before/`), close-ups `e-*.png`.

## Phase 5 result: content and community pages (2026-12-15)

`src/styles/site.css` now has no raw hex colors (was 71). Every content page uses the shared tokens.

| Area | Change |
|---|---|
| Blog post | featured image under a BlackDenim-to-PurpleIndigo scrim; mono uppercase breadcrumbs; on-dark tokens for meta and author avatars; aside labels in muted mono |
| Events | event kinds in brand colors (Valkey event BlueAura, third party SummerLavender, meetup/hackathon Candy) with BlackDenim label text, always with a text label; cards carry a 3px kind bar; today's date in accent |
| Releases | support badges as outlined mono labels in status colors (supported / security / end of life), "ending soon" dashed |
| Get started | step meta and code on on-dark tokens; current step = surface-3 plus BlueAura underline; done step outlined with a check mark |
| Callouts (custom pages) | match docs callouts: left bar, tinted surface, mono title; verify = status green, trouble = status amber |
| Project pages | hero badges mono 4px; product mock screen on BlackDenim with hairlines |
| Participants, performance | partner logos and the performance iframe keep a white plate (third-party artwork made for light backgrounds) |
| Catalog (clients, integrations) | active filter BlueAura with BlackDenim text; copy states outlined in status colors; submit button 40px |
| Meetup map | dots in BlueAura with a canvas-colored ring |
| Expressive Code on custom pages | old fixed `--sl-color-*` block removed; it now uses `starlight-map.css` like the docs pages |

`check-tokens.mjs` now skips numeric HTML entities (`&#123;`). Baseline 112 -> 25; the 25 left are on `/landing/` (internal page index), deep dives, `BrandMark` (logo artwork colors) and `Page.astro` (`theme-color` meta).

Checks: build OK, `pnpm test` 154/154, `check:svg` OK, `check-mobile` OK on 43 pages. Screenshots in `docs/after/phase5/` (before: `docs/after/phase5-before/`).
