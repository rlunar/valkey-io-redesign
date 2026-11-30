// Blog posts, newest first: /api/blog.json
import type { APIRoute } from 'astro';
import { jsonResponse, postList } from '../../lib/agent';

export const GET: APIRoute = async () => jsonResponse({ posts: await postList() });
