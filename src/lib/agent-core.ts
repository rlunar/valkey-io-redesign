// Pure helpers for crawler- and agent-facing output: robots.txt, llms.txt,
// Markdown copies of pages (/commands/set.md, ...) and JSON-LD. No Astro
// imports, so scripts/agent-core.test.ts can run them under plain Node.

/** Crawler switch. The mockup stays closed unless ALLOW_CRAWLERS=true at build time. */
export const crawlersAllowed = (env: Record<string, string | undefined> = process.env) => env.ALLOW_CRAWLERS === 'true';

export function robotsTxt(allow: boolean, site: string): string {
  if (!allow) {
    return [
      '# Design mockup of valkey.io: closed to crawlers and AI training.',
      '# The real site is https://valkey.io/. Agents: see /llms.txt.',
      'User-agent: *',
      'Disallow: /',
      '',
    ].join('\n');
  }
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap-index.xml', site).href}`, ''].join('\n');
}

/** Value for <meta name="robots"> and X-Robots-Tag when crawlers are not allowed. */
export const NOINDEX = 'noindex, nofollow';

const ENTITIES: Record<string, string> = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
const decode = (s: string) => s.replace(/&(lt|gt|amp|quot|#39|nbsp);/g, (m) => ENTITIES[m]);
const stripTags = (s: string) => decode(s.replace(/<[^>]+>/g, ''));
const links = (s: string) => s.replace(/<a\s[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gs, (_, href, text) => `[${stripTags(text)}](${href})`);

/** Apply `fn` to the text outside fenced code blocks only. */
function outsideFences(md: string, fn: (chunk: string) => string): string {
  const parts = md.split(/^(```[^\n]*\n[\s\S]*?^```[ \t]*$)/m);
  return parts.map((p, i) => (i % 2 === 1 ? p : fn(p))).join('');
}

/**
 * Turn an imported page body into plain Markdown: the importer's HTML pieces
 * (meta strip, syntax box, source/licence note, anchor spans) become Markdown,
 * and MDX imports and <CodeTabs> wrappers are dropped (the code blocks stay).
 */
export function cleanBody(body: string): string {
  // <CodeTabs labels={['Python', 'Go']} title="Install"> wraps one code block per
  // label: keep the blocks and put each label above its block.
  body = body.replace(/<CodeTabs\b([^>]*)>([\s\S]*?)<\/CodeTabs>/g, (_, attrs: string, inner: string) => {
    const labels = [...(/labels=\{\[([^\]]*)\]\}/.exec(attrs)?.[1] ?? '').matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
    const title = /\btitle="([^"]*)"/.exec(attrs)?.[1];
    let i = 0;
    const blocks = inner.replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, (block) => (labels[i] ? `${labels[i++]}:\n\n${block}` : block));
    return (title ? `**${title}**\n\n` : '') + blocks.trim();
  });
  const out = outsideFences(body, (s) => s
    .replace(/^import\s.+?from\s+['"][^'"]+['"];?[ \t]*$/gm, '')
    .replace(/<CodeTabs\b[^>]*?\btitle="([^"]*)"[^>]*>/g, '**$1**')
    .replace(/<\/?CodeTabs\b[^>]*>/g, '')
    .replace(/<ul class="meta-strip">([\s\S]*?)<\/ul>/g, (_, items: string) =>
      [...items.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => `- ${stripTags(links(m[1]))}`).join('\n'))
    .replace(/<div class="syntax">([\s\S]*?)<\/div>/g, (_, s: string) => '```\n' + stripTags(s.replace(/<br\s*\/?>/g, '\n')).trim() + '\n```')
    .replace(/<p class="doc-source">([\s\S]*?)<\/p>/g, (_, s: string) => `---\n\n${links(s).replace(/<[^>]+>/g, '')}`)
    .replace(/<span id="[^"]*"><\/span>/g, ''));
  return out.replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

export type AgentPage = { title: string; description?: string; canonical: string; body: string; meta?: string[] };

/** A Markdown copy of a page: title, summary, canonical URL, then the cleaned body. */
export function toAgentMarkdown(p: AgentPage): string {
  const head = [`# ${p.title}`, ''];
  if (p.description) head.push(`> ${p.description.replace(/\s+/g, ' ').trim()}`, '');
  head.push(`Canonical: ${p.canonical}`, ...(p.meta ?? []).map((m) => m), '');
  return head.join('\n') + '\n' + cleanBody(p.body);
}

export type LlmsLink = { title: string; href: string; note?: string };
export type LlmsSection = { title: string; links: LlmsLink[] };

/** llms.txt (https://llmstxt.org/): H1, blockquote summary, notes, then H2 link lists. */
export function llmsTxt(o: { title: string; summary: string; notes: string[]; sections: LlmsSection[] }): string {
  const lines = [`# ${o.title}`, '', `> ${o.summary}`, '', ...o.notes, ''];
  for (const s of o.sections) {
    lines.push(`## ${s.title}`, '');
    for (const l of s.links) lines.push(`- [${l.title}](${l.href})${l.note ? `: ${l.note.replace(/\s+/g, ' ').trim()}` : ''}`);
    lines.push('');
  }
  return lines.join('\n');
}

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export const DOCS_LICENSE = 'https://creativecommons.org/licenses/by-sa/4.0/';

const publisher = (site: string) => ({ '@type': 'Organization', name: 'Valkey', url: new URL('/', site).href, logo: new URL('/img/valkey-logo-og.png', site).href });

/** schema.org WebSite for the home page. */
export const websiteLd = (site: string) => ({
  '@context': 'https://schema.org', '@type': 'WebSite', name: 'Valkey', url: new URL('/', site).href,
  description: 'Valkey: open source, high-performance key/value datastore. A Linux Foundation project.', publisher: publisher(site),
});

/** schema.org TechArticle for a command or topic page (valkey-doc text, CC BY-SA 4.0). */
export const techArticleLd = (o: { site: string; path: string; title: string; description?: string; section: string }) => ({
  '@context': 'https://schema.org', '@type': 'TechArticle', headline: o.title, ...(o.description ? { description: o.description } : {}),
  url: new URL(o.path, o.site).href, articleSection: o.section, inLanguage: 'en', license: DOCS_LICENSE,
  isPartOf: { '@type': 'WebSite', name: 'Valkey', url: new URL('/', o.site).href }, publisher: publisher(o.site),
});

/** schema.org BlogPosting for a blog post. */
export const blogPostingLd = (o: { site: string; path: string; title: string; description?: string; date: Date; authors: { name: string; url?: string }[]; image?: string; section?: string }) => ({
  '@context': 'https://schema.org', '@type': 'BlogPosting', headline: o.title, ...(o.description ? { description: o.description } : {}),
  url: new URL(o.path, o.site).href, mainEntityOfPage: new URL(o.path, o.site).href, datePublished: o.date.toISOString().slice(0, 10), inLanguage: 'en',
  ...(o.section ? { articleSection: o.section } : {}),
  ...(o.image ? { image: new URL(o.image, o.site).href } : {}),
  author: o.authors.length ? o.authors.map((a) => ({ '@type': 'Person', name: a.name, ...(a.url ? { url: a.url } : {}) })) : [publisher(o.site)],
  publisher: publisher(o.site),
});
