// Atom feed at the same URL as the Zola site (/atom.xml), with full HTML content.
import type { APIRoute } from 'astro';
import { getPosts, authorOf } from '../lib/blog';

const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = site!.href.replace(/\/$/, '');
  const posts = (await getPosts()).filter((p) => p.data.source); // imported posts only, not mockups
  const entries = posts.map((p) => {
    const url = `${base}/blog/${p.id}/`;
    const date = p.data.date.toISOString();
    const authors = (p.data.authors.length ? p.data.authors : ['valkey']).map((a) => `<author><name>${x(authorOf(a).name)}</name></author>`).join('');
    const html = p.rendered?.html ?? `<p>${x(p.data.description)}</p>`;
    return `<entry><title>${x(p.data.title)}</title><published>${date}</published><updated>${date}</updated>${authors}<link rel="alternate" type="text/html" href="${url}"/><id>${url}</id><content type="html" xml:base="${url}">${x(html)}</content></entry>`;
  });
  const updated = posts[0]?.data.date.toISOString() ?? new Date(0).toISOString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en"><title>Valkey - Blog</title><subtitle>Valkey: an open source, in-memory data store</subtitle><link rel="self" type="application/atom+xml" href="${base}/atom.xml"/><link rel="alternate" type="text/html" href="${base}/blog/"/><updated>${updated}</updated><id>${base}/atom.xml</id>
${entries.join('\n')}
</feed>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
