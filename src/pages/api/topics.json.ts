// Documentation topics by group: /api/topics.json
import type { APIRoute } from 'astro';
import { jsonResponse, topicGroups } from '../../lib/agent';

export const GET: APIRoute = () => jsonResponse({ groups: topicGroups() });
