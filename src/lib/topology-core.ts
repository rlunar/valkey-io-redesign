// Layouts for the topology diagrams (src/components/Topology.astro) and the
// cluster key -> hash slot mapping they animate. Pure code: tested by
// scripts/topology-core.test.ts.

export type DeploymentKind = 'standalone' | 'replication' | 'sentinel' | 'cluster';
/** One diagram per use case (src/data/use-cases.ts slugs). */
export const USE_CASE_KINDS = ['caching', 'sessions', 'queues', 'rate-limiting', 'leaderboards', 'messaging', 'vector-search'] as const;
export type UseCaseKind = (typeof USE_CASE_KINDS)[number];
export type TopologyKind = DeploymentKind | UseCaseKind;
/** client: any app process (box icon). primary/replica: Valkey. database: another datastore. model: an ML model. */
export type NodeRole = 'client' | 'primary' | 'replica' | 'sentinel' | 'database' | 'model';
export type TopoNode = { id: string; role: NodeRole; x: number; y: number; label: string; sub?: string };
export type TopoLink = { id: string; from: string; to: string; hidden?: boolean; kind?: 'data' | 'watch' };
/**
 * A small text box showing the data Valkey holds. `lines` is the state drawn
 * without animation (no JavaScript, reduced motion, static exports); the
 * animation starts from `start` and rewrites the lines as it goes.
 */
export type TopoPanel = { x: number; y: number; title: string; lines: string[]; start?: string[] };
export type Layout = { kind: TopologyKind; width: number; height: number; nodes: TopoNode[]; links: TopoLink[]; title: string; panel?: TopoPanel };

/** Drawn size (px in viewBox units) of a node icon by role. */
export const NODE_SIZE: Record<NodeRole, number> = { client: 40, primary: 56, replica: 56, sentinel: 34, database: 56, model: 44 };

export const isUseCaseKind = (s: string): s is UseCaseKind => (USE_CASE_KINDS as readonly string[]).includes(s);

/** Which topic page shows which diagram (Starlight entry id -> kind). */
export const TOPIC_TOPOLOGY: Record<string, TopologyKind> = {
  'topics/replication': 'replication',
  'topics/sentinel': 'sentinel',
  'topics/cluster-tutorial': 'cluster',
};

// ---- Cluster hash slots ------------------------------------------------------------

export const SLOTS = 16384;

/** CRC16-CCITT (XMODEM): polynomial 0x1021, initial value 0, as in Valkey's crc16.c. */
export function crc16(s: string): number {
  let crc = 0;
  for (const byte of new TextEncoder().encode(s)) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc;
}

/** Hash slot of a key, honouring {hash tags} like CLUSTER KEYSLOT. */
export function keySlot(key: string): number {
  const open = key.indexOf('{');
  if (open !== -1) {
    const close = key.indexOf('}', open + 1);
    if (close > open + 1) key = key.slice(open + 1, close);
  }
  return crc16(key) % SLOTS;
}

/** Slot ranges when `shards` primaries split the slots evenly, as valkey-cli --cluster create does. */
export function slotRanges(shards: number): [number, number][] {
  const per = SLOTS / shards;
  return Array.from({ length: shards }, (_, i) => [Math.round(i * per), Math.round((i + 1) * per) - 1] as [number, number]);
}

export const shardOf = (slot: number, ranges: [number, number][]) => ranges.findIndex(([a, b]) => slot >= a && slot <= b);

/** Leaderboard diagram: the scores from examples/use-cases/leaderboards.cli, highest first. */
export function ranking(scores: Record<string, number>): { name: string; score: number }[] {
  return Object.entries(scores).map(([name, score]) => ({ name, score })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

// ---- MONITOR output (home page terminal beside the caching diagram) -------------------

/**
 * Quote one argument the way MONITOR prints it (sdscatrepr in sds.c): byte by
 * byte, escaping \\ " \n \r \t \a \b, and any byte outside printable ASCII as \xNN.
 */
export function reprArg(arg: string): string {
  const named: Record<number, string> = { 0x5c: '\\\\', 0x22: '\\"', 0x0a: '\\n', 0x0d: '\\r', 0x09: '\\t', 0x07: '\\a', 0x08: '\\b' };
  let out = '"';
  for (const b of new TextEncoder().encode(arg)) {
    if (named[b]) out += named[b];
    else if (b >= 0x20 && b <= 0x7e) out += String.fromCharCode(b);
    else out += '\\x' + b.toString(16).padStart(2, '0');
  }
  return out + '"';
}

/** One MONITOR line: `<unix seconds.micros> [<db> <client>] "CMD" "arg" ...`. */
export function monitorLine(args: string[], unixMs: number, client = '127.0.0.1:51798', db = 0): string {
  const secs = Math.floor(unixMs / 1000);
  const micros = String(Math.round((unixMs % 1000) * 1000)).padStart(6, '0');
  return `${secs}.${micros} [${db} ${client}] ${args.map(reprArg).join(' ')}`;
}

/** Valkey commands the caching diagram sends, in order (the database read is not a Valkey command). */
export const CACHING_COMMANDS: string[][] = [
  ['GET', 'product:42'],
  ['SET', 'product:42', '{"name":"Lamp","price":30}', 'EX', '300'],
  ['GET', 'product:42'],
  ['GET', 'product:42'],
];

/** Keys the cluster diagram routes, in order (slots 1649, 8184, 15749, 3134: shards 1, 2, 3, 1). */
export const CLUSTER_KEYS = ['user:1000', 'product:17', 'cart:42', 'session:ab12'];

// ---- Layouts -------------------------------------------------------------------------

export function layout(kind: TopologyKind): Layout {
  switch (kind) {
    case 'standalone':
      return {
        kind, width: 640, height: 220, title: 'One Valkey server answering a client',
        nodes: [
          { id: 'client', role: 'client', x: 150, y: 110, label: 'Client' },
          { id: 'p', role: 'primary', x: 470, y: 110, label: 'Valkey' },
        ],
        links: [{ id: 'client-p', from: 'client', to: 'p' }],
      };
    case 'replication':
      return {
        kind, width: 640, height: 250, title: 'A primary copying writes to two replicas',
        nodes: [
          { id: 'client', role: 'client', x: 80, y: 125, label: 'Client' },
          { id: 'p', role: 'primary', x: 300, y: 125, label: 'Primary' },
          { id: 'r1', role: 'replica', x: 540, y: 62, label: 'Replica' },
          { id: 'r2', role: 'replica', x: 540, y: 188, label: 'Replica' },
        ],
        links: [
          { id: 'client-p', from: 'client', to: 'p' },
          { id: 'p-r1', from: 'p', to: 'r1' },
          { id: 'p-r2', from: 'p', to: 'r2' },
        ],
      };
    case 'sentinel':
      return {
        kind, width: 640, height: 290, title: 'Sentinels promoting a replica when the primary fails',
        nodes: [
          { id: 'p', role: 'primary', x: 170, y: 90, label: 'Primary' },
          { id: 'r1', role: 'replica', x: 470, y: 60, label: 'Replica' },
          { id: 'r2', role: 'replica', x: 470, y: 160, label: 'Replica' },
          { id: 's1', role: 'sentinel', x: 130, y: 236, label: 'Sentinel' },
          { id: 's2', role: 'sentinel', x: 320, y: 236, label: 'Sentinel' },
          { id: 's3', role: 'sentinel', x: 510, y: 236, label: 'Sentinel' },
        ],
        links: [
          { id: 'p-r1', from: 'p', to: 'r1' },
          { id: 'p-r2', from: 'p', to: 'r2' },
          { id: 'r1-r2', from: 'r1', to: 'r2', hidden: true },
          { id: 's1-p', from: 's1', to: 'p', kind: 'watch' },
          { id: 's2-p', from: 's2', to: 'p', kind: 'watch' },
          { id: 's3-p', from: 's3', to: 'p', kind: 'watch' },
        ],
      };
    case 'caching':
      return {
        kind, width: 640, height: 290, title: 'Cache-aside: read from Valkey, fall back to the database on a miss',
        nodes: [
          { id: 'app', role: 'client', x: 90, y: 150, label: 'App' },
          { id: 'vk', role: 'primary', x: 360, y: 80, label: 'Valkey' },
          { id: 'db', role: 'database', x: 360, y: 215, label: 'Database' },
        ],
        links: [{ id: 'app-vk', from: 'app', to: 'vk' }, { id: 'app-db', from: 'app', to: 'db' }],
        panel: { x: 440, y: 62, title: 'product:42', lines: ['{"name":"Lamp","price":30}', 'TTL 300 s'], start: ['(not cached)'] },
      };
    case 'sessions':
      return {
        kind, width: 640, height: 280, title: 'Two app servers sharing one session in Valkey',
        nodes: [
          { id: 'a1', role: 'client', x: 100, y: 90, label: 'App server 1' },
          { id: 'a2', role: 'client', x: 100, y: 210, label: 'App server 2' },
          { id: 'vk', role: 'primary', x: 340, y: 150, label: 'Valkey' },
        ],
        links: [{ id: 'a1-vk', from: 'a1', to: 'vk' }, { id: 'a2-vk', from: 'a2', to: 'vk' }],
        panel: { x: 430, y: 112, title: 'session:9f2c', lines: ['user = 42', 'csrf = t0k3n', 'TTL 1800 s'], start: ['(no session)'] },
      };
    case 'queues':
      return {
        kind, width: 640, height: 290, title: 'A producer adding jobs to a stream that two workers share',
        nodes: [
          { id: 'prod', role: 'client', x: 80, y: 140, label: 'Producer' },
          { id: 'vk', role: 'primary', x: 300, y: 140, label: 'Valkey' },
          { id: 'w1', role: 'client', x: 540, y: 80, label: 'Worker w1' },
          { id: 'w2', role: 'client', x: 540, y: 200, label: 'Worker w2' },
        ],
        links: [{ id: 'prod-vk', from: 'prod', to: 'vk' }, { id: 'vk-w1', from: 'vk', to: 'w1' }, { id: 'vk-w2', from: 'vk', to: 'w2' }],
        panel: { x: 238, y: 214, title: 'stream jobs', lines: ['0 waiting · 0 pending'] },
      };
    case 'rate-limiting':
      return {
        kind, width: 640, height: 280, title: 'An API server counting requests per user in Valkey',
        nodes: [
          { id: 'client', role: 'client', x: 80, y: 120, label: 'Client' },
          { id: 'api', role: 'client', x: 300, y: 120, label: 'API server' },
          { id: 'vk', role: 'primary', x: 520, y: 120, label: 'Valkey' },
        ],
        links: [{ id: 'client-api', from: 'client', to: 'api' }, { id: 'api-vk', from: 'api', to: 'vk' }],
        panel: { x: 440, y: 196, title: 'rate:user:42', lines: ['2 of 3 per 60 s', 'TTL 60 s'], start: ['0 of 3 per 60 s'] },
      };
    case 'leaderboards':
      return {
        kind, width: 640, height: 250, title: 'A sorted set keeping a leaderboard in order as scores change',
        nodes: [
          { id: 'app', role: 'client', x: 100, y: 130, label: 'Game server' },
          { id: 'vk', role: 'primary', x: 330, y: 130, label: 'Valkey' },
        ],
        links: [{ id: 'app-vk', from: 'app', to: 'vk' }],
        panel: { x: 430, y: 78, title: 'scores', lines: ['1. cy 150', '2. bob 125', '3. ann 120'], start: ['(empty)'] },
      };
    case 'messaging':
      return {
        kind, width: 640, height: 300, title: 'One PUBLISH reaching every subscriber of a channel',
        nodes: [
          { id: 'pub', role: 'client', x: 80, y: 150, label: 'Publisher' },
          { id: 'vk', role: 'primary', x: 300, y: 150, label: 'Valkey' },
          { id: 's1', role: 'client', x: 540, y: 62, label: 'Subscriber' },
          { id: 's2', role: 'client', x: 540, y: 150, label: 'Subscriber' },
          { id: 's3', role: 'client', x: 540, y: 238, label: 'Subscriber' },
        ],
        links: [{ id: 'pub-vk', from: 'pub', to: 'vk' }, { id: 'vk-s1', from: 'vk', to: 's1' }, { id: 'vk-s2', from: 'vk', to: 's2' }, { id: 'vk-s3', from: 'vk', to: 's3' }],
      };
    case 'vector-search':
      return {
        kind, width: 640, height: 300, title: 'Retrieval for an LLM app: embed the question, find similar documents, answer',
        nodes: [
          { id: 'app', role: 'client', x: 90, y: 160, label: 'App' },
          { id: 'model', role: 'model', x: 340, y: 78, label: 'Model' },
          { id: 'vk', role: 'primary', x: 340, y: 232, label: 'Valkey Search' },
        ],
        links: [{ id: 'app-model', from: 'app', to: 'model' }, { id: 'app-vk', from: 'app', to: 'vk' }],
        panel: { x: 430, y: 214, title: 'index docs', lines: ['HNSW · vector + fields', '3 nearest documents'], start: ['HNSW · vector + fields'] },
      };
    case 'cluster': {
      const ranges = slotRanges(3);
      const xs = [130, 320, 510];
      return {
        kind, width: 640, height: 360, title: 'A three-shard cluster routing keys by hash slot',
        nodes: [
          { id: 'client', role: 'client', x: 320, y: 68, label: 'Client' },
          ...xs.flatMap((x, i) => [
            { id: `p${i}`, role: 'primary' as const, x, y: 175, label: `Primary ${i + 1}`, sub: `slots ${ranges[i][0]}–${ranges[i][1]}` },
            { id: `r${i}`, role: 'replica' as const, x, y: 305, label: 'Replica' },
          ]),
        ],
        links: [
          ...xs.map((_, i) => ({ id: `client-p${i}`, from: 'client', to: `p${i}` })),
          ...xs.map((_, i) => ({ id: `p${i}-r${i}`, from: `p${i}`, to: `r${i}` })),
        ],
      };
    }
  }
}

/** Height of the text under a node: its label, plus the second line when it has one. */
export const labelDepth = (n: TopoNode) => 22 + (n.sub ? 14 : 0);

/**
 * Point where a link leaves a node, so lines stop at the icon instead of its
 * centre. Links heading down also clear the label under the node.
 */
export function edgePoint(from: TopoNode, to: TopoNode): { x: number; y: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const down = Math.max(0, dy / len);
  const r = NODE_SIZE[from.role] / 2 + 6 + labelDepth(from) * down * down;
  return { x: from.x + (dx / len) * r, y: from.y + (dy / len) * r };
}
