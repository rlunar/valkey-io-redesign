// Index of every documentation topic as Markdown, grouped like /topics/: /topics.md
import type { APIRoute } from 'astro';
import { markdownResponse, topicGroups } from '../lib/agent';

export const GET: APIRoute = () => {
  const lines = ['# Valkey documentation topics', '', '> Valkey documentation by topic. Each link is a Markdown copy of the topic page.', '', 'Canonical: https://valkey.io/topics/', ''];
  for (const g of topicGroups()) {
    lines.push(`## ${g.title}`, '');
    for (const s of g.sections) {
      if (s.title) lines.push(`### ${s.title}`, '');
      for (const t of s.topics) lines.push(`- [${t.title}](${t.markdown})${t.description ? `: ${t.description}` : ''}`);
      lines.push('');
    }
  }
  return markdownResponse(lines.join('\n'));
};
