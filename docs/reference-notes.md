# Reference notes: Tier 1 full read

Raw notes from a full read of the 12 Tier 1 DESIGN.md files (2026-12-14). Each row names the source section. Values are quoted from the files; rows marked (?) or "derived" are suggestions. The synthesis is in `design-references.md`, section "Synthesis from the full read".

## Group 1 design references: GitHub, Tailwind CSS, Mixpanel

Structure and behavior only. All values come from the DESIGN.md files. Brand tokens: BlueAura #6983FF, BlackDenim #1A2026, BestWhite #FFFDFA, ColdCream3 #F7FBFE, MistyIce #D3DDE7, Lavender #BCB5E7, PurpleIndigo #30176E. Fonts: Play (titles), Open Sans (body), Cascadia Code (code). Dark is the default theme.

### 1. GitHub (`github/DESIGN.md`)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Hairline grid frame: cells share 1px borders instead of floating cards; every section ends in a full-width rule | Overview; Components > Signature Components > `grid-frame`; Do's "Frame content in `grid-frame` cells" | 1,184px column (1,280px on pricing/dark pages); 1px verticals `hairline-soft`; cell padding 64px (`xxl`) | Home feature grid, topics index, community, download | Column to 1400 max. Line colour: MistyIce at low alpha on dark, MistyIce on light. |
| Space lives inside cells, not between them | Layout > Whitespace Philosophy | cell padding 64px; spacing scale 4/8/12/16/24/32/64/96 | Home, topics, community | Round to the 10px rhythm (10/20/30/40/60/90); text-heavy cells 30-40px (uncertain: 64px is a marketing value) |
| Section rhythm: hero, band, feature grid, banner, footer | Overview > Key Characteristics ("Page rhythm") | 96px `section` spacing; dark CTA banner padding 96px 64px | Home page order | Alternate BlackDenim and a slightly raised BlackDenim band. |
| Dark-theme depth with no shadow: flat cells, hairline, translucent overlay fill | Elevation & Depth (levels 0-2); Don't "drop shadows" | level 1 = translucent fill (6% black on light, 12% white on dark); level 2 = 2px top rule | Cards, secondary buttons, command page callouts | Secondary button = BestWhite at ~10% over BlackDenim, 1px MistyIce hairline. |
| One accent for every primary action; secondary is a grey slab with 1px border | Do's; Components > Buttons (`button-primary`, `button-secondary`) | primary 43px high, padding 6px 20px, radius 6px; small variant 32px, padding 0 12px | Download CTA, header CTA, hero | BlueAura fill, BlackDenim or BestWhite label (check contrast); radius 4-8 |
| Eyebrow label: uppercase mono, 14px, 0.21px tracking, plus block cursor in accent | Components > `eyebrow-label`; Typography `eyebrow-mono` | 14px/21px, tracking 0.21px; cursor 9x14px | Section labels on home, topics, blog | Cascadia Code uppercase, BlueAura cursor. The cursor suits a database CLI brand. |
| Mono for stats and machine-like text; headlines stay at 400-480 weight | Typography > Principles; `stat-md` / `stat-lg` | stat 28px/37.8 and 34px/44.2; headings never above 480; body tracking 0.18-0.24px | Home stats (stars, contributors, releases), command syntax, legal row | Stats in Cascadia Code and BlueAura. Titles in Play (weight cap uncertain: Play has fewer weights). |
| Type scale | Typography > Hierarchy | 56/40/34/28/22/20/18/16/14/12px; line height ~1.1 on display, 1.5 on body | All pages | Reuse ratios. Hero 56, h2 40, h3 28, h4 22, body 16/24, small 14/21. |
| Header: 68px, 1px bottom rule, search with "/" key chip, one filled CTA | Components > Navigation (`top-nav`), Inputs (`input-search`) | header 68px; nav link 14px; search 36px high, radius 6px, padding 1px 4px 1px 12px; "/" chip radius 4px; menu triggers 28px high; header collapses below 1012px | Header, search | Hairline MistyIce; "/" chip in Cascadia Code. |
| Footer: 2px accent top rule, link columns, mono small legal row | Components > `footer`; Typography `caption-mono` | 2px top rule; 4 link columns; legal row 12px/18px | Footer | BlueAura 2px rule on BlackDenim. |
| Comparison table: group header rows, 12px 28px cell padding, hairline row rules, 320px label column | Components > `compare-table`, `compare-group-row` | cell 12px 28px; group row padding 48px 28px 4px, 20px/26 weight 500; 3 equal columns beside 320px label column | Docs tables, "compare with Redis" | Muted text MistyIce at ~70%, group labels BestWhite. |
| Collapse rules: grids stack and keep hairlines | Responsive Strategy | breakpoints 1280 / 1012 / 768 / 544 | All | Same four steps. |
| Arrow-circle as the only CTA on cards (no "Read more") | Components > `button-arrow-circle` | 32px circle, 1px border | Blog cards, topic cards | Border MistyIce, chevron BlueAura. Optional; hurts text discoverability. |

#### Reject (GitHub)
- Green primary, blue links, `primary-wash` tiles: their palette (Valkey uses BlueAura only).
- Mona Sans / Mona Sans Mono: their fonts.
- Octocat pixel mosaic, segmented multi-colour rule, graph-paper `screenshot-tray`: decorative and image-dependent.
- Customer story photos, logo marquee, testimonial with 48px avatar: photography and logos.
- Pricing tiers, RECOMMENDED strip, "Sign up" email form: no Valkey equivalent.
- Square (0px) cells: Valkey has 18-20 and 8-10 radii for cards. Use hairline-shared cells only on dense grids, or accept the conflict (uncertain).

### 2. Tailwind CSS (`tailwindcss/DESIGN.md`)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Docs-site "drafting grid": 1px rules at about 5% ink, text sits on the rules, full-width horizontals | Components > Signature Components > `drafting-grid`; Don't "darker than 5% ink" | 1px; 5 or 6 horizontal lines per section; column rules at edges | Home, topics, docs landing | On BlackDenim use BestWhite at ~5-8% alpha. |
| Hatched gutters beside the column | `gutter-hatch`; Layout > Grid & Container | 40px strips, 315-degree hatch, only beside hero (and login) | Home hero only (optional) | Lavender at ~8% alpha. Pure CSS; keep decorative. |
| Display type: extreme size contrast, small weight contrast, tight tracking | Typography > Principles, `display`, `statement`, `heading` | 96px/1.0, -4.8px (-5%); 56px -1.4px (-2.5%); 40px weight 500 -2px (-5%); nothing between 24 and 40px | Home hero, section headings | Play. Hero ~64-96px at -3 to -5% tracking (their values are for Inter; check Play metrics). |
| 4px baseline step: small text with tall lines | Typography > Principles | 14px on 28px (line-height 2); 16px on 28 (1.75); 13px code on 24 (1.846) | Docs body, command pages | Use ~1.75 line height for Open Sans docs body. Aligns to the 10px rhythm only approximately (uncertain). |
| Mono eyebrow with wide tracking (10%) above each heading, between two rules | `eyebrow-sky`; Typography `eyebrow`, `mono-label`, `chip-mono` | 12px 600, tracking 1.2px; 14px mono label 1.4px; eyebrow 16px above heading | Section labels, command group names, blog categories | Cascadia Code uppercase; one accent only (BlueAura), not their sky/pink/fuchsia. |
| "Ghost class" caption: the source of the demo in faint mono between lines | `ghost-class` | 12px/24px, ink-ghost #cccccc (about 20% black), one line, no wrap | Command pages: show the command syntax or key under headings (adaptation) | Cascadia Code at ~25% BestWhite. Adaptation, not literal. |
| Code window: 3 dots, tab strip, raised pane, bleed past stage | `code-window`, `code-pane`, `code-tab`, `code-tab-active`; Image Behavior | window radius 12px; strip 32px with dots; tab strip 37px; tabs 28px high radius 4px, padding 4px 8px, 12px; active tab 10% white + 1px ring; pane radius 8px padding 12px; code 13px/24 (1.846); inner ring white 5-10% | Code blocks, terminal samples, install tabs (Valkey CLI / Docker / Package) | Window BlackDenim-raised, 10px radius; tab radius 4; code in Cascadia Code. Syntax colours from brand (BlueAura, Lavender, Candy). |
| 8px frame around heavy objects; 8px gaps replace borders between cards | `code-frame`, `feature-sheet`; Elevation > Frame | 8px frame; 8px card gaps; feature rows 1/2/2/2/3/2 | Home feature sheet; code block framing | Frame colour: MistyIce at ~8% alpha. Cards radius 18-20 inside (theirs 16). |
| Search pill with key hint; compact version in bar | `button-search`, `button-search-nav` | 320x40 pill; nav version 54x24; "⌘K" 12px; 24px version chip | Header search, docs search | Valkey search with "/" and "Ctrl K" chips; radius 4-8 (their pills are full-radius; follow Valkey). |
| Version selector chip next to logo | `button-version` | 24px high, 12px 500, radius 16, padding 2px 6px 2px 10px | Header / docs version switcher (8.x, 9.x) | MistyIce 10% fill; Cascadia Code. |
| Filter chips with filled active state | `button-filter`, `button-filter-active` | 28px high, radius 6px, 12px/500, padding 4px 12px; wraps 3 rows | Command group filter (457 commands), blog tags | Active = BlueAura fill or BestWhite fill on dark. |
| Directory rows | `directory-row`, `tag-*` | 65px rows, padding 20px 8px 20px 16px, 5% ink divider, tag 18px high, 11px, padding 2px 10px; collapse drops category before tag | Command index list, release list, community members/maintainers | Row = name, group tag, short summary; tags in Lavender/Candy tints (not their sky/pink). |
| Footer + theme switch (screen / sun / moon) | `footer`, `theme-switch` | 3 columns; 40px channels; theme switch 28px circles; legal row 14px | Footer, theme toggle (dark default) | Valkey default dark; same 3-way switch. |
| Breakpoints | Responsive Strategy | 1024 / 768 / 640 / below 640 | All | Alternative to GitHub's set. |
| Section headings end with a full stop; text blocks left-aligned, never centred; measure 512-768px | Do's; Layout > Whitespace Philosophy | lead max 768px | Home, topics, docs lead paragraphs | Voice rule, optional. |

#### Reject (Tailwind)
- Black 40px pill button and fully rounded search/tags: Valkey controls are 4-8px radius.
- Sky/pink/fuchsia eyebrows and tags: their palette; use one accent (BlueAura).
- Isometric line icons at 2:1, wall of sites, showcase tiles, sponsor logo cells, benefit quotes with logos: image/photo dependent.
- White page with 0px grid cells and no section colour change: conflicts with the dark default and 18-20px card radius.
- 96px/-4.8px display values verbatim: tuned for Inter; verify with Play.
- Object shadow (0 20px 25px -5px): only inside demos; Valkey is flat on dark.
- Plus (paid) dashed-sky nav item, login card: not applicable.

### 3. Mixpanel (`mixpanel/DESIGN.md`)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Ruled grid frame with visible margins | Overview; Layout > Grid & Container | 1440px frame, 48px margins drawn as hairlines; benefits 2x2 ruled, resources 3-up ruled | Home benefit grid, resources/community cells | Max width 1400; hairline MistyIce alpha. |
| Space held in ruled cells; empty cells as breathing room | Layout > Whitespace Philosophy; Spacing System | section pad 80px top, 48px sides; scale 4/8/12/16/24/32/48/80 | Home sections, topics | Map to 10px rhythm: 40/80 and 30/50. |
| Tracking rule: negative on large, positive on small | Typography > Principles | 48px -0.96px (-2%); 36px -0.72px (-2%); 28px -0.28px (-1%); body 16px +0.32px (+2%); 14px +0.28px (+2%); 12px +0.24px; 10px +0.2px; button line-height 1:1 | All type | Apply to Play headings (-1 to -2%) and Open Sans small text (+1 to +2%). |
| Type scale (compact, medium cap) | Typography > Hierarchy | 48/42/36/28/22/16/14/12/10px; display 1.2 line height; body 25.6/16 = 1.6 | Docs/blog | Body line height 1.6 for long docs reading. |
| Pill pair: primary then secondary, trailing chevron | Components > Buttons; Overview | primary 40px, padding 8px 8px 8px 14px (room for chevron); small 28px, 12px; label line height 1:1 | Hero CTAs (Download / Docs), header CTA | BlueAura primary + BlackDenim-raised secondary; radius 4-8 not full pill. Chevron kept. |
| Header: 64px, wordmark, 4 menus, globe, 28px CTA pills, white when scrolled | Components > Navigation > `nav-bar` | height 64px; header pills 28px | Header | Dark by default; transitions to a solid BlackDenim on scroll. |
| Tab strip: hairline-split cells, active cell highlighted with accent | `showcase-tab`, `showcase-tab-active`, `rail-tab`; Collapsing Strategy | 88px icon rail, 69px cells; tabs become horizontal scrollers below 500px | Install tabs, "Valkey vs" tabs, docs section switcher | Active = BlueAura text/icon; tab cells hairline-split. |
| Sticky feature section: rail + text + media panel | Layout > Grid & Container | 88px rail, text column, 604px panel; panels stack below text at 808-991px | Home feature explainer (code/CLI sample in panel instead of image) | Panel holds a code block / terminal, not a screenshot. |
| Compare panel: collapsible groups, 70px rows, alternating rows, check/cross chips | `compare-panel`, `compare-row`, `check-chip`; Touch Targets | panel radius 24px; rows 70px; group titles 22px 500 with chevron; alternating white/transparent; circle behind check, grey circle with cross | Docs tables, feature/version comparison | Check = Lavender/BlueAura circle, cross = MistyIce circle. Row height ~40-50px on text tables (70px is a marketing value). |
| FAQ rows with plus icon | `faq-row`, `button-icon-plus` | 60px row, 16px radius, hairline ~20% white, 28px circle plus | Topics FAQ, download FAQ | Radius 8-10; plus in Lavender circle. |
| Form fields: 48px height, 8px radius, 1px border, asterisked placeholder | Inputs & Forms | 48px; radius 8px; textarea 112px | Community / contact forms, docs feedback | MistyIce 1px border on dark. |
| Elevation tiers: flat with hairline, 1px inset ring, glass, tinted shadow | Elevation & Depth | levels 0-3; glass 20% white, 30px glow; shadow 40px blur 30% | Dark default: level 0-1 for content; glass only for sticky header and search overlay | Level 3 shadow tinted PurpleIndigo. |
| Dark chapters in one hue per band | Overview; Don't "mix wine, pine and indigo in one chapter" | full-width bands, pastel title, tinted pills | Home alternating bands | Bands in PurpleIndigo and Burgundy, titles in Candy/Lavender; one hue per band. |
| Responsive set | Breakpoints | 1440 / 1200 / 992 / 808 / 500 | All | Tabs and rails scroll horizontally on small screens. |
| Footer: uppercase tracked column labels | Typography `eyebrow`; `footer` | 12px, 500, tracking 2.4px (20%), line height 21.6px | Footer | Open Sans/Cascadia Code uppercase, MistyIce muted. |

#### Reject (Mixpanel)
- Prismatic violet-to-coral gradients, blurred columns, dot-matrix texture: decorative; clash with the flat dark brand.
- Orchid-to-coral AI outline: not applicable to Valkey.
- Full pill (9999px) buttons: Valkey controls are 4-8px radius.
- Italic serif quote, duotone portraits, customer logo switcher, Forrester report cover: fonts and photography.
- Frosted glass plan shells, estimator, price slider, billing toggle: no pricing in Valkey.
- 24-40px frame radii: conflict with 18-20 large radius.
- Pure off-white canvas: Valkey defaults to dark; the light theme uses BestWhite/ColdCream3.
- Violet-never-on-buttons rule: Valkey uses BlueAura on buttons, so this does not carry over.

### Cross-file consensus

All three use a hairline-ruled grid with no card shadows, mono small caps eyebrows, restrained weights (≤500-600), a 28-40px "control" height step (28/32 compact, 40-43 main), and left-aligned reading blocks.

## Group 2 design references: structure and behavior only

Source: awesome-design-md/design-md/{planetscale,gitbook,docker}/DESIGN.md (all lines read). Only structure is borrowed. Their colors, fonts, logos and imagery are not used. Valkey dark theme is the default, so "light surface" patterns need a dark mapping (marked "uncertain" where that mapping is mine).

Tokens: accent BlueAura #6983FF, bg BlackDenim #1A2026, text BestWhite #FFFDFA, PurpleIndigo #30176E, Burgundy #642637, Candy #E0A2AF, Lavender #BCB5E7, ColdCream3 #F7FBFE, MistyIce #D3DDE7. Fonts: Play (titles), Open Sans (body), Cascadia Code (code).

---

### PlanetScale (plain-text manual look)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| One type size, hierarchy by weight and color only | Typography > Principles | All 8 roles 16px / 24px line; weights 400 body, 500 values, 600 named things, 700 titles; no uppercase, italic or tracking | Docs and command pages: keep body at one size, make hierarchy from weight and tone (uncertain: Valkey still needs Play titles at larger sizes; borrow the restraint for in-article subheads only) | Open Sans body, Play for h1/h2, BestWhite on BlackDenim |
| Section head = bold word + short hairline underline | Typography > Principles; Components > section-heading | Title weight 700, 1px underline as long as the word | Command page section labels (Syntax, Arguments, Return, Examples) | Play title, underline in MistyIce at low alpha |
| Dotted rule between sections instead of gaps | Components > dotted-rule | Full-width line of periods, 48px above and below | Blog index and topics lists as a light divider between entries | Dots in MistyIce at ~30% alpha (alpha is my choice) |
| Boxes share 1px edges (table-of-cells) | Overview; Components > logo-grid, feature-table | 1px rule, shared edges, 1088px grid, 5 cols x 219px; feature cells 2 x 545px, padding 24px | Community/ecosystem client-library grid; home feature cells | Hairline MistyIce low alpha, BlackDenim fill, radius 8-10 (their radius is 0; Valkey keeps its radii) |
| Margin title bar | Components > page-title | 2px bar, 16px left of title, 24px tall | Page h1 on docs/topics/blog | 2px BlueAura bar |
| Code block with copy button | Components > code-block, button-copy | Padding 16px 64px 16px 16px (right space reserves the button); copy button 34px, padding 8px; 80px block | All code/terminal blocks and the download install commands | Cascadia Code, block fill slightly lighter than BlackDenim (uncertain exact hex), radius 8 |
| Quote block with left bar | Components > quote-block | 2px grey bar, 12px gap, attribution below prefixed by a dash | Blog quotes, community testimonials, doc notes | Bar BlueAura or Lavender, attribution in MistyIce |
| Callout/note panel with 1px colored frame | Components > callout-blue, note-panel | 1px frame, padding 24px, no fill (callout) or pale fill (note) | Doc notes/warnings and "using agents/tools" asides | 1px BlueAura frame (note), 1px Candy frame (warning), dark fill |
| Footer as dashed-frame table in five columns | Components > footer-grid | 1px dashed frame, dash 12px, 5 columns, padding 24px | Footer link columns | Dashed MistyIce at low alpha |
| Tables keep their lines on mobile and lose columns; wide diagrams scroll sideways | Responsive Strategy > Collapsing Strategy | Phone breakpoint <= 640px; laptop 1024-1279px | Command tables, arguments tables, wide code | Same rule, overflow-x on code and tables |
| Tabs joined to panel with no line between | Components > product-tab, tab-panel | Tab 362 x 56px, panel padding 24px, active tab reversed | Download page OS/package tabs; client-language tabs in examples | Active tab BlueAura fill or BestWhite-on-dark (uncertain) |

#### Reject (PlanetScale)
- Monospace-for-everything and 16px-only type: conflicts with Play/Open Sans and the need for display titles on home.
- Radius 0 everywhere: Valkey radii are fixed at 4-20.
- Yellow announcement strip and highlight marker: new accent hue outside the palette.
- Blue-for-links with no underline: poor accessibility for body links; Valkey uses its own link treatment.
- Orange "contact" button semantics and green price text: color roles do not exist in Valkey.
- ASCII/box-drawing diagrams and character icons: a stylistic gimmick that would not fit 457 command pages (uncertain for architecture diagrams).
- Full-width long lines (measure not limited): hurts reading on docs.
- 85-cell logo wall: image/logo dependent.

---

### GitBook (docs-software marketing)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Headline scale with tightening tracking | Typography > Hierarchy | 45/38/32/24/20/18/16/14/12px; tracking -0.9/-0.76/-0.64/-0.48/-0.4/-0.18/0 px, i.e. about -2% on headings; line-height 1 for 45 and 38, 1.2 for 32 and 24, 1.5-1.6 for body | Home and section headings, blog titles | Play titles; keep tracking ~-2% (uncertain whether Play tolerates it; test) |
| Never bold headlines; one weight | Typography > Principles; Do's | Headlines at 500, display line-height 1, body 1.5-1.6 | All heading levels | Play at one medium/regular weight (uncertain: Play ships Regular/Bold only; check available weights) |
| Mono uppercase eyebrow above sections | Components > eyebrow-label; Typography eyebrow | 12px / 600 / +0.24px (section), 14px / 600 / -0.28px (page) | Section labels on home, topics, download, community | Cascadia Code uppercase in BlueAura |
| Floating nav bar | Components > nav-bar; Layout > Grid & Container | 48px tall, 1176px wide, radius 8, padding 8px 16px, white at 90% opacity, links 14px weight 460, padding 3px 8px 4px, radius 4 | Site header (search + links + download CTA) | BlackDenim at ~90%, BestWhite links, radius 8 |
| Hairline-bordered shadowless cards | Components > feature-card; Elevation level 0 | Radius 16, padding 24px, 1px hairline, no shadow; icon tile, 20px title, 16px body, tag chip at foot | Home feature cards, topic cards, blog cards | Radius 18 (Valkey large), hairline MistyIce low alpha, padding 24 |
| Four-up grid collapsing 4 > 2 > 1 | Layout > Grid; Responsive > Collapsing | Breakpoints 1600 / 1200-1599 / 810-1199 / <=809; 4-up cards and logos | Home cards, topics grid, blog grid | Same breakpoints adapted to 1400 max |
| Section separation by whitespace only | Layout > Whitespace Philosophy | 120px between sections; closing band 200px vertical padding; footer padding 64px 40px 32px; content column ~1160px, 40px gutters | Home vertical rhythm; closing CTA band | Use 10px rhythm multiples (120 = 12 units); max width 1400 |
| Closing CTA band + footer in a second surface | Components > cta-band, footer | Alt surface band, display headline, primary + secondary button pair | Home end-of-page and download CTA | Surface one step lighter than BlackDenim (uncertain exact hex) |
| Primary/secondary button pair | Components > button-primary, button-secondary | 38px tall, padding 10px 14px 12px, label 16px; nav pills 32px | Hero, download, header CTA | Primary BlueAura fill, secondary translucent surface; radius 4-8 per Valkey (their pill 99px is rejected) |
| Framed window around product screenshot | Components > product-mockup | Radius 16, 1px hairline, traffic-light dots, shadow `0 4px 12px rgba(0,0,0,.15)` | Terminal/CLI demo block on home (terminal frame with dots, as code, not image) | Radius 18, Cascadia Code, BlackDenim variant |
| Two-column form card | Components > form-card, text-input | Card radius 20, input 40px tall, radius 10, padding 10px, label 16px above field | Community/contact forms if any | Radius 18-20 card, 10 input |
| Stat figure row with thin dividers | Components > stat-figure | 20px figure, 14px caption, thin vertical hairlines | Home "by the numbers" (uncertain whether Valkey has stats) | Figure in BlueAura |
| Inline text link underline | Components > text-link | Ink-colored, 1px accent underline | Body links in blog and docs | BlueAura underline on BestWhite text |

#### Reject (GitBook)
- Pill buttons (99px radius): Valkey controls use radius 4-8.
- Orange accent applied to headline phrases, badges, eyebrows: accent is BlueAura; use sparingly if at all.
- Orange 3D ribbon artwork and pricing gradient wash: image/decor dependent.
- General Sans/Geist Mono pairing: replaced by Play/Cascadia Code.
- Pricing cards, credits chip, calculator, "Most popular" badges: no pricing on valkey.io.
- Light paper-white canvas as default: Valkey defaults to dark.
- Customer logo tiles and testimonial avatars: image dependent.
- Shadows `0 3px 97px` illustration panels: decorative.

---

### Docker (banded sections)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Alternating bands with rounded top corners | Overview; Components > band-section | Band top radius 48px, padding 96px 0 (64-128px in practice), each band overlaps the previous | Home sections; footer | Radius 18-20 instead of 48 (their value exceeds Valkey radii); bands alternate BlackDenim and a slightly lifted dark |
| Container and gutters | Layout > Grid & Container | 1344px container, 48px gutters at 1440px; 3-up pillars, 4-up feature cells; headline-left / lead-right split | Home grid, topics | Max 1400, 3-up and 4-up |
| Breakpoints | Responsive Strategy > Breakpoints | 1439 / 1280 / 1024 / 768 / 600 (nav collapses at 768, single column at 600) | Whole site | Adopt same ladder under 1400 max |
| Mono uppercase labels and arrow links | Typography; Components > link-mono, form-label, date-chip | 12px, +0.72px tracking, uppercase, trailing arrow (links); 11px, +0.66px (labels, dates, tabs); eyebrow tag 11px, 500, +0.44px | Card footers ("READ MORE ->"), blog dates, command-page metadata labels | Cascadia Code uppercase; arrow in BlueAura |
| Outlined eyebrow tag | Components > eyebrow-tag | 1px border at 32% opacity, radius 6, padding 1px 5px, 21px tall, 11px text | Section openers; command group tags (e.g., category) | Border BestWhite at 32% |
| Seamless joined card rows | Components > pillar-card, feature-cell | Shared 1px hairlines, padding 32px 24px, outer corners rounded only | Home pillars, topics rows | Hairline MistyIce low alpha, outer radius 18 |
| Compact button pair, filled + outlined | Components > button-primary, button-outline | 36px tall, padding 10px 12px, 14px label, radius 3; large 40px / 15px; small 31px / 13px | Header CTA, hero, download | Primary BlueAura, outline BestWhite 1px; radius 4 (their 3 is below Valkey's 4-8 floor) |
| OS/platform tab switcher | Components > os-tab-group, os-tab-active | Group 36px, padding 3px, radius 3; segment 28px, radius 2, padding 0 12px, 11px mono uppercase | Download page (Linux/macOS/Docker/Source), client-language switch | Cascadia Code, active segment BlackDenim with 1px shadow on lifted surface |
| Install command chip | Components > command-chip, code-block | Chip 42px tall, padding 4px 4px 4px 12px, copy icon at end; code block padding 16px 20px, 13px / 22.1px, OS label bold, "Copy" at right | Download page, home quick start | Cascadia Code 13px/22px |
| Comparison table | Components > compare-table | Cell padding 20px 16px 20px 8px, 1px rule per row, 14px / 21px cells, mono group headings | Command tables, version/feature compare, docs tables | Open Sans 14px; headings in Cascadia Code |
| Blog card | Components > blog-card, date-chip, Image Behavior | 24px title, "Read post" beside title, author line, date chip 22px tall mono; covers 2:1 at radius 8 | Blog index (text-only variant: skip the cover) | Radius 8-10; date chip in Cascadia Code |
| Footer in five columns with legal row | Components > footer | Padding 40px 48px 48px, column titles 14px/600, links 13px/21.45px, band top radius | Footer | Valkey footer on BlackDenim; radius 18 top |
| Nav bar | Components > nav-bar-dark | 56px tall, radius 8, padding 0 8px, search icon plus two buttons, collapses to logo + "Contact" + menu on tablet | Header with search and Download | BlackDenim glass, BestWhite links |
| Labels beside fields | Components > form-label | Label column 191px, input 39px tall, 445px wide | Forms (uncertain use) | Cascadia Code label |

#### Reject (Docker)
- 48px band radius and 3px control radius: outside Valkey radius system (use 18-20 and 4).
- 172.8px marquee wordmark and 108px stat numbers: too large for a text-heavy site.
- Particle field, hairline square grid, 3D renders: image/decor dependent.
- Blue proof band with stat/quote cards and raised blue: BlueAura is the accent, not a section fill.
- Pricing cards, compare-featured column gradient, add-on cards: no pricing.
- Weight 300 leads and soft gray display line: Play/Open Sans weights are fixed (uncertain: check availability).
- Square (0px) inputs: Valkey controls are 4-8 radius.
- "Human / Machine" footer toggle: product-specific gimmick.
- Warm off-white canvas as default: Valkey defaults to dark.

## Group 3 design references: Vercel, Linear, Stripe

All values are quoted from the DESIGN.md files (read in full). Their colors, fonts, logos and imagery are excluded. "Brand translation" names the Valkey token that replaces them. Uncertain items are marked (?).

Valkey token shorthand: Accent=#6983FF BlueAura, Canvas=#1A2026 BlackDenim, Ink=#FFFDFA BestWhite, Deep=#30176E PurpleIndigo, Burg=#642637, Candy=#E0A2AF, Lav=#BCB5E7, Cream=#F7FBFE ColdCream3, Mist=#D3DDE7 MistyIce.

---

### Linear (linear.app) (priority for dark theme)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Surface ladder instead of shadows (canvas then 4 lifted steps) | Colors > Surface; Elevation & Depth | canvas #010102, surface-1 #0f1011, -2 #141516, -3 #18191a, -4 #191a1b. Steps are about 1-2 lightness points each. "Avoid skipping levels." Drop shadows avoided "almost entirely" on dark. | Whole dark theme: page, cards, sidebar, table header, code block, dropdown | Build ladder from Canvas #1A2026, nudging lightness up about 2 pts per step (derived, tint toward the BlackDenim hue). Do not use their hexes. Keep the faint-tint idea. |
| Elevation levels 0-4 mapped to surface + hairline | Elevation & Depth | L0 flat; L1 surface-1 + 1px hairline (cards); L2 surface-2 + 1px hairline-strong (hover/featured); L3 surface-3 (sub-nav, dropdowns); L4 focus ring 2px at 50% opacity | Cards on home/topics, hover on command-list rows, dropdowns, search results panel | Hairlines as low-alpha Mist (#D3DDE7) on Canvas. Focus ring = Accent #6983FF at 50%. |
| Three-tier hairline | Colors > Surface | hairline #23252a (cards, dividers), hairline-strong #34343a (input focus, lifted cards), hairline-tertiary #3e3e44 (nested surfaces); all 1px | Table row rules, doc sidebar dividers, code block border, nested callouts | Mist at 8% / 14% / 20% alpha (alpha values are my suggestion, not from file). |
| Text ink ladder, 4 steps | Colors > Text | ink #f7f8f8, muted #d0d6e0, subtle #8a8f98, tertiary #62666d. Uses: headlines, meta, deselected tabs and footer, disabled and footnotes | Headings, body, command arguments meta, footer, disabled | Ink #FFFDFA at full, then Mist (#D3DDE7) for muted; subtle/tertiary as alpha-reduced Mist. Check contrast against Canvas (?). |
| Type scale and tracking | Typography > Hierarchy | 80/56/40/28/22/20 display-to-subhead, weights 600/600/600/600/500/400; line-height 1.05/1.10/1.15/1.20/1.25/1.40; tracking -3.0/-1.8/-1.0/-0.6/-0.4/-0.2px (about -3.75% to -1%). Body 18/16/14/12 at LH 1.5/1.5/1.5/1.4, tracking -0.1/-0.05/0/0. Eyebrow 13px/500/+0.4px. Button 14px/500. Mono 13px/400/LH 1.5. | Home hero (80 or scaled), page titles, command page H1 (40), H2 (28), body 16, tables 14, meta 12 | Play for display, Open Sans for body, Cascadia Code for mono. Note Play is wider than their sans, so scale tracking down (?). Ratio of about 1.4 between display steps carries over. |
| Eyebrow as taxonomy | Typography > Principles | 13px, weight 500, +0.4px positive tracking against negative display | Command group labels (e.g. "Strings"), blog categories, doc section labels | Open Sans 500 at 13px, color Lav #BCB5E7 or muted ink. |
| Dense, compact controls | Layout > Spacing System; Components > Buttons, Inputs | Buttons padding 8px 14px, radius 8px, label 14px/500; input padding 8px 12px, radius 8px; tap target at least 40px (CTA), 44px (inputs on touch), 36px pills (44 on touch). Top nav height 56px. | Header (56px), search input, filter chips on command index, download buttons | Radii map to Valkey 4-8 controls. Primary = Accent fill; secondary = surface-1 + hairline. Spacing base 4px mapped onto Valkey 10px rhythm (round 8/12 to 10). |
| Primary button hover/pressed states | Components > Buttons; Colors > Brand & Accent | Hover lighter, pressed/focus tint close to base; secondary = surface-1 + 1px hairline; tertiary = plain on canvas; inverse = white on dark (rare, section openers) | All buttons, download CTA | Accent #6983FF base; hover lighten (derived); inverse variant = Ink #FFFDFA on Canvas text. |
| Pill tab toggle selected = surface lift | Components > Pricing Tabs | Default: canvas bg, subtle text, radius pill, padding 6px 14px. Selected: surface-2 bg, ink text. No accent fill. | Install-method tabs (brew/apt/docker) on download, language tabs on code blocks, docs version switch | Pill radius conflicts with 4-8 control radius, so use 8px radius instead (see Reject). Selected = one ladder step up. |
| Changelog row | Components > Status & Build Page | Row padding 24px 0, 1px hairline bottom rule, no card chrome; status badge pill bg surface-2, muted text, 12px, padding 2px 8px, radius pill | Blog index, release notes, command "since version" badge, deprecated/complexity badges | Badge radius 4 (their xs) in place of pill to stay on Valkey control radii. |
| Cards: 24px padding, 12px radius, 3-up grid | Components > Cards & Containers; Layout > Grid & Container | Feature card padding 24, radius 12; testimonial padding 32; CTA banner padding 48, radius 12 (24 rare); grid 3-up desktop, 2-up tablet (1024), 1-up mobile (768) | Home feature cards, topics grid, community cards | Radius to Valkey 18-20 for large cards, 8-10 for inner. Padding 24 becomes 20 or 30 (10px rhythm). |
| Section rhythm | Layout > Whitespace Philosophy | 96px between sections; 24px between blocks inside a panel; 64px 32px footer padding; "dark canvas IS the whitespace", sections separate by lifting onto surface-1 panels, not gaps | Home, topic pages, footer | 96 becomes 100 (10px rhythm). |
| Responsive collapse | Responsive Behavior | Breakpoints 1440/1280/1024/768/480; nav hamburger below 768; grid 3 to 2 at 1024 to 1 below 768; display 80px to about 36px at 480 (to 40 per Collapsing Strategy; the file gives both, uncertain); touch targets 40/36/44 | All pages | Valkey max 1400 (Linear says about 1280, so 1400 is a Valkey override). |
| Subtle top-edge highlight on lifted panels | Elevation & Depth > Decorative Depth | "Subtle white edge highlight" on top edge of lifted panels; no value given (?) | Cards, code blocks | Inset 1px top line in Ink at low alpha (value is my suggestion). |

Linear Do/Don't worth keeping: accent only for mark, primary CTA, focus ring, link emphasis; never as section background or card fill; no second chromatic accent; weight 600 display with 400 body, avoid 700+; no true black canvas (use tinted near-black, Valkey #1A2026 already satisfies).

### Linear Reject
- Product UI screenshot as the protagonist of every section ("Lead every section with a product UI screenshot"): image-dependent, Valkey is text-first.
- Customer logo marquee / logo tiles (24px logos, 6-up to 3-up): logo-dependent.
- Avatar circles in testimonial cards: photo-dependent.
- "Don't ship a light-mode marketing page": Valkey must offer a light theme as well as the dark default.
- Pill radius for tabs/badges (9999px): conflicts with Valkey 4-8 control radii.
- "Don't use lavender as a section background": Valkey brand uses PurpleIndigo/Lavender as supporting colors, so the "one accent only" rule is too strict; keep scarcity for Accent only.
- Pricing cards, pricing comparison accordion, testimonial card: no Valkey equivalent.
- Display-xl 80px / -3.0px tracking applied as-is: Play at that tracking is unverified (?); test before adopting.

---

### Vercel

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Hairline + stacked soft shadow card chrome | Elevation & Depth | L1: `0 0 0 1px #00000014` inset ring (universal card cue). L2: `0 1px 1px #00000005, 0 2px 2px #0000000a`. L3: `0 2px 2px #0000000a, 0 8px 8px -8px #0000000a`. L4: `0 2px 2px #0000000a, 0 8px 16px -4px #0000000a`. L5 modal: three layers up to `0 24px 32px -8px #0000000f`. Rule: stacked small offsets plus an inset hairline, never one heavy drop. | Light theme cards; modals and search overlay in both themes | Black-alpha shadows only work on light; in dark theme use Linear's surface ladder and keep the inset ring as `0 0 0 1px` in Mist at low alpha. Light theme: ring tint from Canvas #1A2026 at about 8% (derived). |
| Mono for the technical layer only | Typography > Principles; Do's and Don'ts | Mono for eyebrows, code blocks, filename captions; caption-mono 12px/LH 16; code 13px/LH 20; body paragraphs never mono; sentence-case headlines, never all-caps outside mono labels | Command syntax lines, code blocks, section eyebrows, table headers | Cascadia Code 12px eyebrows, 13px code, LH 20. |
| Type scale with absolute line-heights | Typography > Hierarchy | 48/48 (-2.4px), 32/40 (-1.28px), 24/32 (-0.96px), 20/28 (-0.6px); body 18/28, 16/24, 14/20 (-0.28px), 12/16. Tracking = -5%, -4%, -4%, -3% of size; display ceiling weight 600; weights 400/500/600 only. | Docs headings H1 to H4, body, nav, caption | Tracking as a percent of size is portable across fonts; apply to Play. Body 16/24 and 14/20 are a good baseline for Open Sans; the 24px body line gives the docs-friendly 1.5 ratio. |
| Max width and gutters | Layout > Grid & Container | Page width about 1400px (`--ds-page-width`); gutters 24px desktop, 16px mobile; bands stretch edge-to-edge in color, content held at max width | Page shell, header, footer | Matches Valkey 1400 directly; gutters 20/10 on 10px rhythm. |
| Data table chrome | Examples (illustrative) > ex-data-table-cell | Header on soft surface, header type caption-mono (12px, mono uppercase effect); body 14px; cell padding 8px 12px; row border 1px hairline | Command reference tables, argument tables, compatibility tables | Header bg = one ladder step above Canvas; header text Cascadia Code 12px; cell padding 10px 10px / 10px 20px (on 10 rhythm); rows 1px Mist-alpha rule. |
| Sidebar nav row with left-edge active indicator | Examples (illustrative) > ex-app-shell-row | Active state = brand primary as a left-edge indicator bar; radius 6px; padding 8px 12px | Docs sidebar and 457-command tree | Accent #6983FF 2px left bar; radius 6 (within 4-8); padding 10px. |
| Form heights scale | Components > Inputs & Forms | form-input 40px, small 32px, large 48px; radius 6px; 1px hairline; font 14px (16px at large) | Search box (header 40px; hero or search page 48px), filters 32px | Radius 6-8. Focus border = Accent. |
| Nav bar anatomy | Components > Navigation | Sticky; height 64px; padding 12px 24px; logo left, links center, actions right; nav-link is a ghost pill visible on hover/active; small nav buttons 28px high, radius 6px; collapse below 600px to logo + hamburger with full-overlay menu | Header | 64px vs Linear's 56; pick 60 (10px rhythm) (?). Ghost hover pill becomes 8px radius rounded rect. |
| Footer 4-column | Components > Navigation (footer); Layout | 4 columns; padding 64px 24px; column labels in caption-mono, links body-sm 14px; text in body color | Footer | Column labels Cascadia Code 12px, muted ink. |
| Responsive breakpoints | Layout > Responsive Strategy | <600 mobile (hamburger, 3-up to 1-up, tab row scrolls horizontally); 600-959 (3-up to 2-up); 960-1199 full; 1200-1399; >=1400 centered | All | Tab row horizontal scroll fits install tabs and language tabs. |
| Polarity-flipped band | Elevation & Depth > Decorative Depth; Components > showcase-band-dark | Section surface alternates canvas-soft, canvas, ink band; padding 96px top/bottom (`spacing.5xl`); code-editor-mockup inside band: padding 24px, radius 8px, 13px mono | Home install/quick-start band, code samples | In dark default, alternate Canvas and one ladder step up; in light theme use inverse band of BlackDenim with Ink text. |
| Small badges | Components > Signature Components > badge-secondary | Caption 12px, padding 0 8px, soft surface, body color; radius full | "New", "Beta", "Since 8.0" labels | Radius 4 not full (see Reject). |
| Sentence-case, period-terminated headlines | Typography > Principles | e.g. "Build and deploy on the AI Cloud." (voice, not layout) | Home hero, topic headings | Optional editorial choice (?); not required. |

### Vercel Reject
- Multi-color mesh gradient as the only decoration: image/gradient heavy and conflicts with fixed brand palette.
- 100px / pill CTAs and 64px pill tabs: conflict with Valkey 4-8 control radii.
- Black ink (#171717) as the only primary CTA and polarity-flip pricing card: Valkey primary is Accent #6983FF.
- Template thumbnail grid (16:9, 5-up) and customer logo strip: image-dependent.
- Code-editor mockup as a hero image: treated as an image in the layout; Valkey needs live text code.
- Hero 192px section padding (`spacing.section`): too airy for a docs-heavy text site.
- Link blue #0070f3 and the semantic red/amber/violet palettes: Valkey colors fixed (use Accent for links; Burgundy/Candy for error states (?)).
- Pricing cards (Pro tier, 3-up) and "Ask AI" nav button: no equivalent.
- "Don't pair 100px pill with 6px nav radius on the same screen": irrelevant after rejecting pills.

---

### Stripe (file names it "Stripi")

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Tabular figures for numeric cells | Typography > Principles; Signature Components > Tabular-Figure Money Type | `font-feature-settings: "tnum"`, 14px body-tabular LH 1.4, tracking -0.42px; caption 13px with -0.39px tnum | Command tables: time complexity, version numbers, counts, benchmarks, download sizes | Open Sans supports tnum (?); verify. Apply to numeric cells; Cascadia Code is already tabular. |
| Table / helper text style | Colors > Text; Typography > Hierarchy | Helper and table labels use ink-mute at 13px caption, 1.4 LH; hairline 1px for cards and tables; table chrome radius 4px | Table headers, captions, figure notes | Muted ink = Mist at reduced alpha. |
| Compact type scale with sub-16 body | Typography > Hierarchy | Body 15px (UI default), 16px lead; display 56/48/32/26/22/20/18; tracking -1.4/-0.96/-0.64/-0.26/-0.22/-0.2/0 (about -2.5% to -1% to 0); micro 11px, micro-cap 10px eyebrow at +0.1px | Dense docs (arguments, option lists) | 15px body option for dense docs (Open Sans reads larger than their font (?)). Display 56/48/32 gives a hierarchy ratio of about 1.17-1.5. |
| Stair-step type on resize | Responsive Behavior > Collapsing Strategy | Display steps 56 to 48 to 32 to 26 to 22px through breakpoints; mobile display about 36px | All headings | Valkey H1 to scale at each breakpoint. Reuse the step list as a clamp() design. |
| Card anatomy with hairline and light shadow | Components > Cards & Containers; Elevation & Depth | Feature card padding 32px, radius 12px, 1px hairline; L1 `rgba(0,55,112,0.08) 0 1px 3px`; L2 `rgba(0,55,112,0.08) 0 8px 24px, rgba(0,55,112,0.04) 0 2px 6px` for floating panels | Light-theme cards, floating search results and dropdowns | Replace blue-tinted shadow rgba with Canvas #1A2026 at 8% / 4% alpha. Padding 32 becomes 30 (10 rhythm). |
| Input focus swaps border to accent | Components > Inputs & Forms | 40px min height; padding 8px 12px; radius 6px; 1px border (cooler hairline); focus: border to primary | Search input, filters | Focus border = Accent #6983FF. |
| Single filled CTA per band | Do's and Don'ts; Brand & Accent | "One filled pill per band"; secondary = outlined with 1px primary border; accent never as body-text color; accent also for inline links, no underline by default | Home sections, download page | Same rule with Accent #6983FF; keep radius 8 not pill. Link underline decision (?). |
| Soft tag | Components > Pills, Tags, and Chips | Padding 4px 8px; micro-cap 10px, +0.1px; subdued primary tint fill with deeper primary text | Version tags, command group tags | Tag fill = Accent at 15% alpha, text Lav or Accent; radius 4. |
| Footer | Components > Signature Components > footer-light | Padding 64px 24px; 4-6 link columns; social icons; small legal row; caption text | Footer | Same. |
| Breakpoints | Responsive Behavior > Breakpoints | 1440 wide, 1024-1440 desktop, 768-1023 tablet, <768 mobile; 4-up to 2-up to 1-up grids; hamburger nav | Grids of topic or command cards | 4-up at desktop for dense command-category grid. |
| Section padding vs product padding | Layout > Spacing System | Marketing 64-96px; product/dashboard 32-48px; card 32px (24px for mockups) | Home (96-100) vs docs/command pages (30-50) | Docs pages use the tighter product spacing. |
| Dark panel for code on a light page | Overview; Cards (card-pricing-featured); Signature Components | Deep navy panels hold code and dashboards on a white canvas; featured card inverted | Code blocks in light theme | Code block in light theme = BlackDenim #1A2026 panel with Ink text, radius 8-10. |

### Stripe Reject
- Gradient mesh backdrop on every hero ("non-negotiable"): image/gradient heavy, conflicts with brand.
- Composited dashboard mockups: image-dependent.
- Weight-300 display type: Play and Open Sans weight ranges are different; thin display does not suit Valkey (?).
- Pill buttons (9999px) with 8px 16px padding: conflicts with 4-8 control radii.
- Cream band card (#f5e9d4) and ruby/magenta/lemon accents: palette conflicts; Valkey has fixed supporting colors.
- Sohne `ss01` global stylistic set: font-specific.
- Photography (case-study cards, 4:3 inset, customer logos): image-dependent.
- Pricing cards 4-up: no equivalent.
- Container about 1200px: Valkey max is 1400.

## Group 4 design refs: Raycast, Svelte, Ollama

Structure and behavior only. Colors, fonts, logos, imagery are never borrowed. All values quoted from the DESIGN.md files. Paths:
/home/ec2-user/workplace/code/GitHub/oss/genai/awesome-design-md/design-md/{raycast,svelte,ollama}/DESIGN.md

### Raycast (dark-first, product-as-hero)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Surface ladder instead of shadows | Elevation & Depth ("Surface ladder elevation") | 4 steps canvas→surface→surface-elevated→surface-card; no drop shadows; 1px hairline on every card | Dark theme default: cards, tables, code blocks, sidebars | Step ladder built from BlackDenim #1A2026 lifted by small lightness steps (derive; not from Raycast hex); hairline from MistyIce #D3DDE7 at low alpha (Raycast uses rgba(255,255,255,0.08) soft / 0.16 strong) |
| Hairline 1px cards, two strengths | Colors > Surface (Hairline / Hairline Strong); Elevation level 1-2 | 1px solid; strong used for table-row separators on comparison table | Command-page tables, topics cards, community | MistyIce alpha 8% / 16% |
| Radius scale clustered 4-16 | Shapes > Border Radius Scale | 4 keycap/badge, 6 palette row, 8 buttons/inputs, 10 feature cards, 16 hero mockup container | Maps cleanly to Valkey 4-8 controls, 8-10 inner, 18-20 large | Use Valkey tokens (4-8 / 8-10 / 18-20) in same roles |
| Command-palette search | Components > command-palette-card / -row / -row-active | row padding 6px 10px, row radius 6px, active row = one ladder step lighter, header strip with search input, keycap hints bottom-right | Site search overlay (Cmd/Ctrl+K), command-name lookup | Active row = ladder step; focus/selection accent BlueAura #6983FF |
| Keycap glyph | Components > keycap | height ~20px, padding 1px 6px, radius 4px, caption 13px | Search hint "Ctrl K", shortcut hints in docs, command-page key syntax | Cascadia Code for glyph; ladder fill |
| Store-like search field + filter chips | store-search-bar; pill-tab / pill-tab-active | search height ~44px, padding 10px 16px, radius 8px; chip padding 4px 10px, radius full, active chip = one surface step lighter | Commands index filter (group chips: string, hash, list...), blog tag filter | Active chip lifts one step + BlueAura text/underline |
| Section rhythm and collapse | Layout > Whitespace; Responsive > Collapsing Strategy | section 96px → 64px tablet → 48px mobile; no decorative dividers between sections; card gutters 16px, in-card padding 24px (feature) / 16px (list card) | Home, topics; use 10px rhythm multiples (e.g. 90/60/50) | Valkey 10px spacing rhythm replaces 8px base |
| Comparison table collapse | Responsive > Collapsing Strategy; Grid & Container | 5-col full-width on desktop → horizontal scroll at tablet (768) → card stack per column on mobile; hairline-strong row separators | Command tables (args/reply), download matrix, feature comparison | Table header in body-sm-strong (14px/500, 0.2px tracking), Open Sans |
| Type tracking and line-height ladder | Typography > Hierarchy / Principles | body 16px lh 1.6; headings lh 1.1-1.4; letter-spacing +0.1 to +0.4px on small/medium weights, 0 on body and display | Docs body, captions, buttons | Apply to Open Sans body, Play titles; tracking values are suggestions |
| Primary nav + footer | Components > primary-nav, footer-section | nav 56px with 1px bottom hairline, mobile hamburger drawer at 768, CTA stays visible at all widths; footer 6 columns → 3 (tablet) → 2 → 1, padding 64px 48px, 1px top hairline, newsletter row at bottom | Header, footer, download CTA | CTA = BlueAura filled; footer columns Docs / Commands / Community / Download / Blog / About |
| One-primary-CTA-per-fold rule | Iteration Guide #6; Do's | at most one solid primary pill per fold | Home hero, download page | Single BlueAura button per viewport |
| Dark-only continuity | Do's / Don'ts | whole page continuous dark, no tonal band breaks | Valkey default dark; also supply a light variant (Raycast has none, so no light guidance from it) | BlackDenim canvas; BestWhite text |

### Svelte (docs/reading structure)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Three-column docs reader | Layout > Grid & Container | sidebar 280px, text column 624px, TOC rail 292px; 1104px home column in 48px gutters | Docs, command pages (457), topics | Valkey max 1400 outer; keep 280 / ~624-680 / ~290 inner split |
| Reading measure and prose size | Typography > Hierarchy (body-lg, body) | prose 18px/27px (1.5); sidebar list 16px/24px; line length from 624px column | Docs, blog articles, topics | Open Sans (not Georgia) at 18/27 for long form; Play for headings |
| Responsive docs breakpoints | Responsive Strategy > Breakpoints | 480 sm; 768 top bar switches; 832 sidebar visible (below it sidebar stacks); 1200 "On this page" rail appears; 1400 wide layout | Docs shell | Adopt 768 / 832 / 1200 / 1400 (Valkey max 1400 matches xxl) |
| Docs sidebar anatomy | Components > docs-sidebar, sidebar-link, sidebar-link-active | group titles 24px/28.8 heading-sm; links 24px tall, 16px; padding 80px 0 32px 32px; active = accent color + underline + small notch toward text | Docs nav, commands group list | Active = BlueAura text + notch; group titles Play |
| Code block with header bar | Components > code-block, code-block-bar | block radius 4px, padding 7px 10px, 1px hairline border; bar 36px tall, filename 13px, copy button 26px square at right; code 14px/23.8px | All code and terminal blocks, command examples | Cascadia Code 14/23.8; bar = ladder step; radius per Valkey 4-8 |
| Language toggle in code bar | Components > ts-toggle | 26px tall, 13px labels, active label underlined | Client-library tabs (Python/Node/Go/redis-cli) on command pages | Underline in BlueAura |
| Top nav active underline | Components > nav-link-active; top-nav | bar 60px tall, hit area full bar height, active = 2px inset bottom bar | Header | 2px BlueAura underline |
| Docs footer meta and pager | Components > docs-meta-link, docs-pager, breadcrumb | breadcrumb 13px uppercase with bullet separators; "Edit this page on GitHub" link 20px tall; PREVIOUS / NEXT under 1px hairline rule | Docs, command pages (prev/next command), blog | BlueAura links; muted label = MistyIce alpha |
| Search field with kbd hint | Components > search-input, kbd-hint | 34px tall, 190px wide, radius 56px pill, icon left padding 28px, kbd hint "⌘K" at right 12px | Header search | Radius: use Valkey 4-8 control radius or pill only here (flag: pill conflicts with Valkey control radii; decide) |
| Raised chip edge (1px/2px) | Elevation level 2; Components > button-raised | 1px lighter top-left, 2px darker bottom-right border, radius 4px, 32px icon chips | Theme toggle, copy buttons | Optional; uses hairline tokens only |
| Blog index | Components > blog-lead-post, blog-post-entry, blog-dek, byline, month-list | lead title 54px/64.8; entries 30px/36; dek 16px muted; byline 13px uppercase with name accent; 760px column plus narrow month rail; 40px padding after lead | Blog index and article | Play for titles; BlueAura author link; archive rail by month/year |
| Whitespace-only section separation | Layout > Whitespace Philosophy | home bands 100px vertical; no rules or tinted bands | Home, topics | 100px band (matches 10px rhythm) |

Note: Svelte sets serif display type; Valkey keeps Play. Take only the 624px measure, 18/27 prose, and heading line-height ~1.2 (54/64.8, 30/36, 24/28.8).

### Ollama (README-minimal home)

| Pattern | Source section | Concrete values | Valkey use | Brand translation |
|---|---|---|---|---|
| Install snippet as hero element | Components > install-snippet | height 48px, padding 12px 20px, code 16px/1.5, copy icon at right edge, wraps (does not truncate) on narrow screens | Home hero (`valkey-server` / docker run), download page | Cascadia Code; ladder fill; radius from Valkey control scale (do not use full pill); copy icon BlueAura on focus |
| Terminal card | Components > terminal-card | padding 16px, radius 12px, 1px hairline, code 14px/1.43; comments in muted gray, commands in ink; header dots 12px with 4px gap | Terminal/CLI demos (valkey-cli) | Radius 8-10; drop macOS red/yellow/green dots or use Valkey tokens (Candy, Lavender) |
| Single reading column | Layout > Grid & Container | ~720px content column; 50/50 split text/terminal stacks vertically below tablet | Topics, community, download | Use within Valkey 1400 container; 720 for text-only pages |
| Section spacing steps | Responsive > Collapsing Strategy | section 88px → 64px tablet → 48px mobile | Home vertical rhythm | Use 90 / 60 / 50 (10px rhythm) |
| Always-expanded FAQ rows | Components > faq-row | padding 16px 0, 1px bottom hairline, question 18px/500/1.56, answer 16px/1.5, gap 4px, no accordion | FAQ, download notes, topics glossary | Questions in Play; answers Open Sans |
| Flat two-treatment cards | Elevation & Depth; Do's | level 0 flat, level 1 1px hairline, level 2 inverted dark fill; no shadows; one inverted card per page | Download tiers/releases card, community | Inverted card = PurpleIndigo #30176E fill (dark theme) used once per page |
| Compact type scale | Typography > Hierarchy; Principles | 36 / 30 / 24 / 20 / 16 headings with line-heights 1.11 / 1.2 / 1.33 / 1.4 / 1.5; all letter-spacing 0 | Docs/topic pages with modest hierarchy | Play for 36-24; Open Sans below |
| Nav and search collapse | Components > primary-nav; Responsive > Collapsing Strategy | nav 56px; hamburger at 768; CTA never collapses into menu; search 360px → 240px → icon-only with full-width overlay on tap | Header, mobile search | Download CTA stays visible in BlueAura |
| Footer as one text row | Components > footer-section | 1px top hairline, padding 32px 24px, 12px caption, single row wrapping to two on narrow | Minimal footer variant | Pair with a fuller footer on docs |
| Pressed state and focus ring | Components > button-primary-active; Colors > Focus | pressed = one notch darker; focus ring is 50% alpha translucent ring | All buttons and inputs | Pressed: darker BlueAura; focus ring BlueAura at 50% alpha |

#### Reject

- Raycast red diagonal-stripe hero and footer stripe echo: brand-specific, color-driven, not Valkey brand.
- Raycast command-palette screenshots / app-icon tiles as hero imagery: image/product-screenshot dependent.
- Raycast ss03 Inter font feature flag and category accent colors (yellow, red, green, blue): font/color not borrowable; Valkey fonts are fixed.
- Raycast dark-only rule ("no light mode"): Valkey needs a light variant too.
- Raycast white CTA pill: Valkey primary is BlueAura #6983FF.
- Raycast "no padding 32px+ on cards": Valkey spacing rhythm and 18-20 large radii allow larger padding; low value.
- Svelte DM Serif Display, Georgia, Fira families: Valkey must keep Play / Open Sans / Cascadia Code.
- Svelte hero mist radial gradient, conveyor illustration, video frame, community photo collage, supporter avatar grid, logo strip: image/photo/gradient dependent.
- Svelte "no filled primary button; actions as colored text": too weak for a download CTA; Valkey needs a filled BlueAura button.
- Svelte uppercase 13px for bylines/tabs/breadcrumb everywhere: heavy for scanning 457 command pages; use sparingly.
- Svelte 56px search pill: conflicts with Valkey 4-8 control radius (flagged in table).
- Ollama pill radius (9999px) on all buttons and inputs: conflicts with Valkey 4-8 control radius.
- Ollama llama mascot, lock icon, macOS traffic-light colors: logo/illustration/off-brand colors.
- Ollama paper-white-only canvas and black CTA: Valkey is dark default with BlueAura CTA.
- Ollama pricing cards: Valkey has no pricing; reuse only the card anatomy for downloads.
- Ollama 720px-only page width: too narrow for tables and docs; reading column only.

### Uncertainties

- Raycast hairline alpha-to-Valkey mapping and ladder step lightness are my derivations; Raycast hexes must not be copied.
- Raycast hero strip padding "96px 48px" and ultrawide gutters (80px) not used.
- Svelte search pill radius and raised-chip edge: optional, need design decision.
- Ollama notes it did not capture docs pages ("Models / Docs pages not in the captured set"), so no docs guidance from it.
- Tracking values (0.1-0.4px) from Raycast are for Inter; confirm visually with Open Sans/Play before adopting.

