// Which Valkey brand icon (public/brand/icons) stands for which kind of content.
// Every value must be a name in public/brand/icons/manifest.json; scripts/brand-icons.test.mjs checks it.

/** Use-case page slug -> icon. */
export const useCaseIcon = {
  caching: 'cache',
  sessions: 'session-store',
  queues: 'queue',
  'rate-limiting': 'rate-limiter',
  leaderboards: 'leaderboard',
  messaging: 'pub-sub',
  'vector-search': 'vector',
};

/** Command group name (commands.json) -> icon. */
export const commandGroupIcon = {
  Server: 'monitoring',
  Cluster: 'cluster',
  'Sorted Set': 'sorted-set',
  Generic: 'expiry',
  Connection: 'client-library',
  Hash: 'hash',
  Stream: 'stream',
  Sentinel: 'failover',
  String: 'string',
  JSON: 'json',
  'Scripting and Functions': 'rfc',
  List: 'list',
  Set: 'set',
  'Pub/Sub': 'pub-sub',
  'Path hash': 'hash',
  'Geospatial indices': 'geo',
  'Bloom filter': 'bloom-filter',
  Search: 'search',
  Bitmap: 'bitmap',
  'Large object': 'persistence',
  HyperLogLog: 'hyperloglog',
  Transactions: 'queue',
};

/** Tutorial goal -> icon. */
export const tutorialGoalIcon = {
  Caching: 'cache',
  'Application patterns': 'session-store',
  Messaging: 'pub-sub',
  'Search and AI': 'ai-cache',
  Operations: 'monitoring',
  Migrate: 'replica',
};
