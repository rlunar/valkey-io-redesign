// robots.txt. The mockup is closed to crawlers and AI training unless the build
// runs with ALLOW_CRAWLERS=true (see src/lib/agent-core.ts).
import type { APIRoute } from 'astro';
import { crawlersAllowed, robotsTxt } from '../lib/agent-core';

export const GET: APIRoute = ({ site }) =>
  new Response(robotsTxt(crawlersAllowed(), String(site ?? 'https://valkey.io')), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
