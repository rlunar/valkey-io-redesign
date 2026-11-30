// Markdown copy of each command page for agents: /commands/<slug>.md
import type { APIRoute, GetStaticPaths } from 'astro';
import { docMarkdown, docsUnder, markdownResponse, type DocEntry } from '../../lib/agent';

export const getStaticPaths = (async () =>
  (await docsUnder('commands')).map(({ slug, entry }) => ({ params: { slug }, props: { entry } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params, props }) => markdownResponse(docMarkdown('commands', params.slug!, (props as { entry: DocEntry }).entry));
