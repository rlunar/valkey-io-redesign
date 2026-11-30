// Markdown copy of each blog post for agents: /blog/<slug>.md
import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, type Post } from '../../lib/blog';
import { markdownResponse, postMarkdown } from '../../lib/agent';

export const getStaticPaths = (async () => (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => markdownResponse(postMarkdown((props as { post: Post }).post));
