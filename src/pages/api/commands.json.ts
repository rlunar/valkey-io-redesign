// Command metadata for agents and tools: /api/commands.json
import type { APIRoute } from 'astro';
import { commandData, commandList, jsonResponse } from '../../lib/agent';

export const GET: APIRoute = () => jsonResponse({ groups: commandData.groups, commands: commandList() });
