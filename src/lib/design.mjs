// Which design the site is built with. `DESIGN=<name> pnpm build` selects src/designs/<name>/design.css;
// the default "valkey" is the main redesign (no extra CSS). Every design is a stylesheet scoped to
// :root[data-design='<name>'] that restyles the brand tokens and page structure. It never changes
// content, routes or i18n, and uses only brand colors and fonts (no raw hex, no new typefaces).
export const design = process.env.DESIGN || 'valkey';
