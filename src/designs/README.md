# Designs

One folder per design, each with a `design.css`. Select one at build time:

```sh
DESIGN=github pnpm build                 # writes dist/
node scripts/build-design.mjs github     # writes dist-designs/github/ (isolated, parallel-safe)
node scripts/build-design.mjs --all
```

Rules for a design:

- Scope every rule to `:root[data-design='<name>']`. Both themes must work (`[data-theme='dark']`).
- Only brand colors: use the `--valkey-*` and `--color-*` tokens, `color-mix()` of them, and `var()`. No raw hex (`pnpm check:tokens`).
- Only brand fonts: Open Sans for content, Inter for logo and banners, Cascadia Code for code. No Play.
- Borrow structure and behavior from the reference design (`awesome-design-md/design-md/<name>/DESIGN.md`), never its colors, fonts or imagery.
- No content, route or i18n changes. No photography.
- WCAG AA contrast (axe clean) in light and dark.
