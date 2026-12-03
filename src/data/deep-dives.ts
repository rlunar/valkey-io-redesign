// Deep dives: one page each under /learn/deep-dives/<slug>/, with a
// step-by-step animated diagram (scene ids in src/lib/deepdive-core.ts).
export type DeepDive = { slug: string; scene: string; title: string; summary: string; level: string; minutes: number; learn: string[] };

export const deepDives: DeepDive[] = [
  {
    slug: 'how-valkey-works',
    scene: 'how-valkey-works',
    title: 'How Valkey works: follow one command',
    summary: 'Watch one SET travel through the server: I/O threads, the main thread, the keyspace, the AOF and its fsync, the replica, and a snapshot.',
    level: 'Beginner',
    minutes: 15,
    learn: [
      'Name the threads in a running Valkey server and what each one does',
      'Explain why every command is atomic without locks',
      'Explain when a write is on disk and on the replica, relative to the OK the client sees',
    ],
  },
];
