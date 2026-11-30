// Index of every command as Markdown, grouped like /commands/: /commands.md
import type { APIRoute } from 'astro';
import { commandData, commandList, markdownResponse } from '../lib/agent';

export const GET: APIRoute = () => {
  const cmds = commandList();
  const lines = ['# Valkey commands', '', `> All ${cmds.length} Valkey commands by group. Each link is a Markdown copy of the command page.`, '', 'Canonical: https://valkey.io/commands/', ''];
  for (const g of commandData.groups) {
    lines.push(`## ${g.name}`, '');
    if (g.description) lines.push(g.description, '');
    for (const c of cmds.filter((c) => c.group === g.name)) lines.push(`- [${c.name}](${c.markdown}): ${c.summary ?? ''}`.trimEnd());
    lines.push('');
  }
  return markdownResponse(lines.join('\n'));
};
