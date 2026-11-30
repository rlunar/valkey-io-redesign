// Index of blog posts as Markdown, newest first: /blog.md
import type { APIRoute } from 'astro';
import { markdownResponse, postList } from '../lib/agent';

export const GET: APIRoute = async () => {
  const posts = await postList();
  const lines = ['# Valkey blog', '', '> Release notes, technical deep dives and community news, newest first. Each link is a Markdown copy of the post.', '', 'Canonical: https://valkey.io/blog/', 'Feed: /atom.xml', ''];
  for (const p of posts) lines.push(`- [${p.title}](${p.markdown}): ${p.date}, ${p.authors.join(', ') || 'Valkey'}. ${p.description}`.trimEnd());
  return markdownResponse(lines.join('\n') + '\n');
};
