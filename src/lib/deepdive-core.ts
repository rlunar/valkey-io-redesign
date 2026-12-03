// Step-by-step animated diagrams for the Deep dives pages
// (src/components/DeepDive.astro). A scene is plain data: nodes, links, data
// panels and steps. Pure code, tested by scripts/deepdive-core.test.ts.
//
// Facts in "how-valkey-works" were checked against the valkey source
// (src/server.c beforeSleep, src/io_threads.c, src/aof.c, src/bio.h,
// src/replication.c, src/rdb.c, src/config.c defaults) and valkey-doc
// topics/persistence.md; the "Try it" transcript is replayed in CI.

/** box: a labelled rectangle (a part of the server); client/valkey/file: brand icons. */
export type DdNodeKind = 'box' | 'client' | 'valkey' | 'file';
export type DdNode = { id: string; kind: DdNodeKind; x: number; y: number; label: string; sub?: string; w?: number; h?: number };
export type DdLink = { id: string; from: string; to: string; dashed?: boolean };
/** Text lines showing data; `title` may be empty when the panel sits inside a box that already names it. */
export type DdPanel = { id: string; x: number; y: number; title: string; lines: string[] };
export type DdGroup = { x: number; y: number; w: number; h: number; label: string };
/** A flow is a dot moving along a link; flows in the same inner array move together. */
export type DdFlow = { from: string; to: string; reply?: boolean };
export type DdStep = {
  title: string;
  text: string;
  /** Nodes to emphasise in this step. */
  focus: string[];
  flows?: DdFlow[][];
  /** Panel contents after this step (kept for later steps). */
  panels?: Record<string, string[]>;
  /** Short label shown at the top of the diagram during this step. */
  status?: string;
};
export type DdScene = { id: string; title: string; width: number; height: number; groups: DdGroup[]; nodes: DdNode[]; links: DdLink[]; panels: DdPanel[]; steps: DdStep[] };

export const BOX = { w: 150, h: 54 };

const VALUE = '{"name":"Lamp","price":30}';

export const HOW_VALKEY_WORKS: DdScene = {
  id: 'how-valkey-works',
  title: 'One SET command travelling through a Valkey server with AOF persistence and one replica',
  width: 900,
  height: 560,
  groups: [
    { x: 150, y: 56, w: 500, h: 372, label: 'valkey-server (one process)' },
    { x: 150, y: 456, w: 500, h: 96, label: 'Disk' },
  ],
  nodes: [
    { id: 'client', kind: 'client', x: 66, y: 150, label: 'Client', sub: 'app or valkey-cli' },
    { id: 'io', kind: 'box', x: 255, y: 190, label: 'I/O threads', sub: 'read, parse, write' },
    { id: 'main', kind: 'box', x: 470, y: 130, label: 'Main thread', sub: 'event loop, runs commands' },
    { id: 'keyspace', kind: 'box', x: 470, y: 270, label: 'Keyspace in RAM', sub: 'keys, values, expiries', w: 210, h: 104 },
    { id: 'aofbuf', kind: 'box', x: 255, y: 285, label: 'AOF buffer', sub: 'changes not yet written' },
    { id: 'bio', kind: 'box', x: 255, y: 376, label: 'Background thread', sub: 'fsync, lazy free, close' },
    { id: 'backlog', kind: 'box', x: 470, y: 376, label: 'Replication backlog', sub: 'stream sent to replicas' },
    { id: 'aof', kind: 'file', x: 255, y: 500, label: 'AOF file', sub: 'appendonly.aof' },
    { id: 'rdb', kind: 'file', x: 560, y: 500, label: 'RDB snapshot', sub: 'dump.rdb' },
    { id: 'child', kind: 'box', x: 780, y: 270, label: 'Fork child', sub: 'BGSAVE', w: 128 },
    { id: 'replica', kind: 'valkey', x: 780, y: 376, label: 'Replica', sub: 'another server' },
  ],
  links: [
    { id: 'client-main', from: 'client', to: 'main', dashed: true },
    { id: 'client-io', from: 'client', to: 'io' },
    { id: 'io-main', from: 'io', to: 'main' },
    { id: 'main-keyspace', from: 'main', to: 'keyspace' },
    { id: 'main-aofbuf', from: 'main', to: 'aofbuf' },
    { id: 'main-backlog', from: 'main', to: 'backlog' },
    { id: 'aofbuf-aof', from: 'aofbuf', to: 'aof' },
    { id: 'bio-aof', from: 'bio', to: 'aof', dashed: true },
    { id: 'backlog-replica', from: 'backlog', to: 'replica' },
    { id: 'keyspace-child', from: 'keyspace', to: 'child', dashed: true },
    { id: 'child-rdb', from: 'child', to: 'rdb' },
  ],
  panels: [
    { id: 'keys', x: 375, y: 262, title: '', lines: ['(empty)'] },
    { id: 'replica-keys', x: 700, y: 458, title: 'replica keyspace', lines: ['(empty)'] },
  ],
  steps: [
    {
      title: 'The setup',
      text: 'One Valkey server with I/O threads on (io-threads 4), the append-only file on (appendonly yes, appendfsync everysec) and one replica. Out of the box io-threads is 1 and appendonly is no; the last section shows how to check yours.',
      focus: [],
      status: 'io-threads 4 · appendonly yes · appendfsync everysec · 1 replica',
    },
    {
      title: 'Connect',
      text: 'The client opens a TCP connection to port 6379. The main thread’s event loop accepts it and starts watching the socket. With TLS, the handshake can be handed to an I/O thread.',
      focus: ['client', 'main'],
      flows: [[{ from: 'client', to: 'main' }]],
      status: 'connect to :6379',
    },
    {
      title: 'Read and parse',
      text: 'The client sends SET product:42 "{…}" EX 300. An I/O thread reads the bytes from the socket and parses the RESP protocol into the command and its arguments. With io-threads 1, the main thread does this itself.',
      focus: ['client', 'io'],
      flows: [[{ from: 'client', to: 'io' }]],
      status: `SET product:42 "{…}" EX 300`,
    },
    {
      title: 'Run the command',
      text: 'The main thread runs SET: it stores the value in the keyspace in RAM and records the 300-second expiry. Commands run one at a time on this thread, so each command is atomic and the data needs no locks.',
      focus: ['main', 'keyspace'],
      flows: [[{ from: 'io', to: 'main' }], [{ from: 'main', to: 'keyspace' }]],
      panels: { keys: ['product:42', VALUE, 'expires in 300 s'] },
      status: 'execute SET on the main thread',
    },
    {
      title: 'Record the change',
      text: 'The write is appended to the AOF buffer and to the replication backlog. Nothing has reached the disk or the replica yet.',
      focus: ['main', 'aofbuf', 'backlog'],
      flows: [[{ from: 'main', to: 'aofbuf' }, { from: 'main', to: 'backlog' }]],
      status: 'append to the AOF buffer and the replication backlog',
    },
    {
      title: 'Write the AOF, then reply',
      text: 'Before it sends any reply, the main thread writes the AOF buffer to the AOF file. That write lands in the operating system’s page cache; it is not yet forced to disk.',
      focus: ['aofbuf', 'aof'],
      flows: [[{ from: 'aofbuf', to: 'aof' }]],
      status: 'write(2) the AOF buffer to the file',
    },
    {
      title: 'Reply OK',
      text: 'The reply OK is queued and an I/O thread writes it to the socket. The client has its answer. The value is in RAM and in the page cache, but not yet guaranteed on disk, and the replica does not have it yet.',
      focus: ['io', 'client'],
      flows: [[{ from: 'main', to: 'io', reply: true }], [{ from: 'io', to: 'client', reply: true }]],
      status: 'OK',
    },
    {
      title: 'fsync in the background',
      text: 'About once a second a background thread calls fsync on the AOF file, so the main thread never waits for the disk. A power failure can lose up to about one second of writes. appendfsync always fsyncs before replying, which is safer and slower.',
      focus: ['bio', 'aof'],
      flows: [[{ from: 'bio', to: 'aof' }]],
      status: 'fsync, about once a second',
    },
    {
      title: 'Replicate',
      text: 'The replication stream sends the same SET to the replica, which runs it on its own copy of the data. This is asynchronous: the client got OK before the replica had the write. WAIT makes a client block until replicas acknowledge, and WAITAOF until the AOF is fsynced.',
      focus: ['backlog', 'replica'],
      flows: [[{ from: 'backlog', to: 'replica' }]],
      panels: { 'replica-keys': ['product:42', VALUE] },
      status: 'stream the write to the replica',
    },
    {
      title: 'Snapshot later',
      text: 'When a save point is reached (by default 3600 1 300 100 60 10000: after an hour if 1 key changed, 5 minutes if 100, 1 minute if 10000) or on BGSAVE, Valkey forks a child process. The child writes the whole dataset to dump.rdb while the main thread keeps serving clients; the operating system copies a memory page only when the parent changes it (copy-on-write).',
      focus: ['keyspace', 'child', 'rdb'],
      flows: [[{ from: 'keyspace', to: 'child' }], [{ from: 'child', to: 'rdb' }]],
      status: 'BGSAVE: fork, write dump.rdb',
    },
  ],
};

export const SCENES: Record<string, DdScene> = { [HOW_VALKEY_WORKS.id]: HOW_VALKEY_WORKS };

/** Size of a node's shape. */
export function nodeSize(n: DdNode): { w: number; h: number } {
  if (n.kind === 'box') return { w: n.w ?? BOX.w, h: n.h ?? BOX.h };
  return { w: 44, h: 44 };
}

/**
 * Where a link meets a node's outline, so lines stop at the box (or below an
 * icon's label when heading down) instead of the centre.
 */
export function anchor(from: DdNode, to: DdNode): { x: number; y: number } {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const { w, h } = nodeSize(from);
  if (from.kind === 'box') {
    const sx = dx === 0 ? Infinity : (w / 2 + 4) / Math.abs(dx);
    const sy = dy === 0 ? Infinity : (h / 2 + 4) / Math.abs(dy);
    const s = Math.min(sx, sy);
    return { x: from.x + dx * s, y: from.y + dy * s };
  }
  const len = Math.hypot(dx, dy) || 1;
  // Icons carry a two-line label underneath.
  const r = w / 2 + 6 + (dy > 0 ? 30 * (dy / len) ** 2 : 0);
  return { x: from.x + (dx / len) * r, y: from.y + (dy / len) * r };
}

/** Panel lines after `step` steps have been applied (steps 0..step inclusive). */
export function panelsAt(scene: DdScene, step: number): Record<string, string[]> {
  const out: Record<string, string[]> = Object.fromEntries(scene.panels.map((p) => [p.id, p.lines]));
  for (let i = 0; i <= step && i < scene.steps.length; i++) Object.assign(out, scene.steps[i].panels ?? {});
  return out;
}

/** Problems in a scene (unknown ids, flows without a link); empty when valid. */
export function validate(scene: DdScene): string[] {
  const errs: string[] = [];
  const nodes = new Set(scene.nodes.map((n) => n.id));
  const linked = new Set(scene.links.flatMap((l) => [`${l.from}>${l.to}`, `${l.to}>${l.from}`]));
  const panels = new Set(scene.panels.map((p) => p.id));
  if (nodes.size !== scene.nodes.length) errs.push('duplicate node id');
  for (const l of scene.links) if (!nodes.has(l.from) || !nodes.has(l.to)) errs.push(`link ${l.id}: unknown node`);
  scene.steps.forEach((s, i) => {
    for (const f of s.focus) if (!nodes.has(f)) errs.push(`step ${i}: unknown focus ${f}`);
    for (const f of (s.flows ?? []).flat()) if (!linked.has(`${f.from}>${f.to}`)) errs.push(`step ${i}: no link ${f.from}-${f.to}`);
    for (const p of Object.keys(s.panels ?? {})) if (!panels.has(p)) errs.push(`step ${i}: unknown panel ${p}`);
  });
  for (const n of scene.nodes) {
    const { w, h } = nodeSize(n);
    if (n.x - w / 2 < 0 || n.x + w / 2 > scene.width || n.y - h / 2 < 0 || n.y + h / 2 > scene.height) errs.push(`node ${n.id} outside the viewBox`);
  }
  return errs;
}
