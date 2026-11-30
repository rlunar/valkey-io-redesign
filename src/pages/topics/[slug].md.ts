// Markdown copy of each topic page for agents: /topics/<slug>.md
import type { APIRoute, GetStaticPaths } from 'astro';
import { docMarkdown, docsUnder, markdownResponse, type DocEntry } from '../../lib/agent';

export const getStaticPaths = (async () =>
  (await docsUnder('topics')).map(({ slug, entry }) => ({ params: { slug }, props: { entry } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params, props }) => markdownResponse(docMarkdown('topics', params.slug!, (props as { entry: DocEntry }).entry));
