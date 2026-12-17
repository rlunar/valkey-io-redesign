# QA report (Phase 6)

Date: 2026-12-16. Build: branch `valkey-io/awesome-design-md`, Phase 5 commit `9e5ac054` plus the Phase 6 fixes below.
Baseline for comparisons: commit `f1b7ddf0` (before the redesign), built from a separate worktree.

## Results

| Check | Tool | Before redesign | After Phase 6 |
|---|---|---|---|
| Accessibility, 33 pages x dark/light | axe-core 4.14, WCAG 2.0/2.1/2.2 A + AA | 4 rule groups failing, 1,323 contrast issues | 0 failing |
| Keyboard focus, first 40 Tab stops on 5 pages | Playwright | 1 stop with no visible focus | 0 |
| Lighthouse accessibility (4 pages, mobile + desktop) | Lighthouse 13.8 | 90 to 96 | 100 on all 8 runs |
| Phone layout, 43 pages + 8 localized pages at 360/390/768 | `scripts/check-mobile.mjs` | OK | OK |
| Header fit, 5 languages at 1200/1339/1340/1440 | Playwright | n/a | no overflow, no wrapped labels |
| Unit tests | `pnpm test` | 154/154 | 154/154 |
| SVG size rule | `pnpm check:svg` | OK | OK |
| Raw hex outside tokens | `pnpm check:tokens` | n/a | 24 (baseline) |
| Agent surfaces | byte compare of every `.md`, `.txt`, `.json`, `.xml` in `dist/` | 684 files | identical, except `atom.xml` (code colors inside post HTML) and the new `fonts/OpenSans-OFL.txt` |
| Page metadata on 907 pages | compare `robots`, JSON-LD, `alternate`, `canonical`, `title`, `lang` | | identical; `noindex` still on every page |
| `pnpm test:tutorials` | needs Docker | | not run (no Docker on this host) |

## Lighthouse (performance, mobile / desktop)

| Page | Perf before | Perf after | LCP after (mobile) | CLS before | CLS after | Weight before | Weight after |
|---|---|---|---|---|---|---|---|
| `/` | 100 / 100 | 100 / 100 | 1.35 s | 0.000 | 0.000 | 160 KB | 440 KB |
| `/commands/set/` | 86 / 100 | 98 / 100 | 1.95 s | 0.241 | 0.000 | 236 KB | 523 KB |
| `/topics/acl/` | 80 / 100 | 96 / 100 | 2.25 s | 0.258 | 0.000 | 318 KB | 605 KB |
| `/blog/1-billion-rps/` | 77 / 98 | 76 / 99 | 6.90 s | 0.000 | 0.000 | 2,490 KB | 2,768 KB |

SEO is 69 everywhere, before and after: the mockup is deliberately `noindex`.
Extra weight is the brand fonts: the old site named Open Sans but never loaded it.
The blog post's slow mobile LCP comes from its large diagram images (2.4 MB), unchanged from before.

## Fixes made in Phase 6

| Problem found | Fix | File |
|---|---|---|
| Past events used `opacity: .6`: text and badges dropped to 2.2:1 to 3.9:1 | No opacity; past badges outlined and muted | `src/styles/site.css` |
| BlueAura small text on light/dark surfaces (topic group labels, diagram caption link) | accent-ink and link tokens | `site.css`, `Topology.astro` |
| Community kicker on the light logo strip in dark mode (1.8:1) | PurpleIndigo inside that strip | `community-dark.scss` |
| Client language badges: white text on GitHub colors (2.6:1 to 4.0:1) | Text color and background picked to reach 4.5:1 | `src/lib/contrast.ts`, `LibraryCatalog.astro` |
| Deep dive Play button white on BlueAura (3.3:1) | BlackDenim text | `DeepDive.astro` |
| Language picker, meetup "View group", deep dive Back: accessible name did not contain the visible text | Names start with the visible text | `LanguagePicker.astro`, `MeetupGroups.astro`, `DeepDive.astro` |
| Search button on phones had no accessible name (label `display: none`) | Label kept for screen readers | `SiteSearch.astro` |
| Home search field: no visible focus | Focus ring on the field box | `SiteSearch.astro` |
| Scrollable code blocks, tables and chip rows not reachable by keyboard | `tabindex="0"` added when they overflow (ResizeObserver) | `src/components/ScrollFocus.astro` |
| Glossary links 18 px tall (target size 2.5.8) | 24 px minimum | `site.css` |
| Footer `h4` after page `h2` (heading order) | Footer column titles are `h2` | `SiteFooter.astro` |
| Layout shift 0.26 to 0.30 on docs pages | Docs index closed on phones before first paint; font preloads; metric-matched `Open Sans Fallback` | `StarPageFrame.astro`, `Page.astro`, `astro.config.mjs`, `tokens/fonts.css` |
| Open Sans 273 KB | Latin subset, 52 KB (wdth 100, wght 400 to 800); other scripts fall back to the full file | `public/fonts/OpenSans-Latin.woff2`, `tokens/fonts.css` |
| Bug found while testing: the subset never loaded, because the two Open Sans faces had different weight ranges | Same descriptors (400 800) on both faces | `tokens/fonts.css` |

How the Open Sans subset was made (fonttools 4.69):

```sh
fonttools varLib.instancer -o os-inst.ttf public/brand/fonts/open-sans/OpenSans-Variable.woff2 wdth=100 wght=400:800
pyftsubset os-inst.ttf --output-file=public/fonts/OpenSans-Latin.woff2 --flavor=woff2 --layout-features='*' \
  --unicodes="U+0000-00FF,U+0100-017F,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD"
```

Cascadia Code (210 KB) is not subset: its OFL licence reserves the name "Cascadia Code" for unmodified versions.

## Still open

1. ~~`src/styles/community.scss` off-brand colors~~ Fixed: recolored to brand tokens, `check:tokens` baseline lowered from 73 to 24.
2. `pnpm test:tutorials` was not run: it needs Docker.
3. Cascadia Code is 210 KB on every page (mono labels are used site-wide). A lighter path would need a renamed subset, which the licence allows only under another name.
4. The fallback metrics assume Arial; on Linux without Arial the browser uses its default, so a small shift is possible there before Open Sans arrives. Preloading keeps it at 0 in these runs.

## Screenshots

`docs/after/final/` (git-ignored): 13 pages x dark/light x 390/768/1400, plus side-by-side `cmp-*.png` against `docs/baseline/`.
