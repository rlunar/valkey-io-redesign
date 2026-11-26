// MOCK DATA for the design mockup. Replace with the content ingestion layer later.
export const nav = [
  { label: 'Get started', href: '/#get-started' },
  { label: 'Commands', href: '/commands/' },
  { label: 'Topics', href: '/topics/' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Community', href: '/community/' },
  { label: 'Blog', href: '/blog/' },
];

export const commandGroups = ['String', 'Hash', 'List', 'Set', 'Sorted set', 'Search', 'JSON', 'Bloom', 'Cluster', 'Server'] as const;

export const commands = [
  { name: 'GET', group: 'String', since: '1.0.0', summary: 'Returns the string value of a key.' },
  { name: 'SET', group: 'String', since: '1.0.0', summary: 'Sets the string value of a key, optionally with expiry and conditions.' },
  { name: 'INCR', group: 'String', since: '1.0.0', summary: 'Increments the integer value of a key by one.' },
  { name: 'MGET', group: 'String', since: '1.0.0', summary: 'Returns the values of multiple keys.' },
  { name: 'HSET', group: 'Hash', since: '2.0.0', summary: 'Sets field values in a hash.' },
  { name: 'HGETALL', group: 'Hash', since: '2.0.0', summary: 'Returns all fields and values of a hash.' },
  { name: 'LPUSH', group: 'List', since: '1.0.0', summary: 'Prepends elements to a list.' },
  { name: 'LRANGE', group: 'List', since: '1.0.0', summary: 'Returns a range of list elements.' },
  { name: 'SADD', group: 'Set', since: '1.0.0', summary: 'Adds members to a set.' },
  { name: 'SMEMBERS', group: 'Set', since: '1.0.0', summary: 'Returns all members of a set.' },
  { name: 'ZADD', group: 'Sorted set', since: '1.2.0', summary: 'Adds or updates members of a sorted set.' },
  { name: 'ZRANGE', group: 'Sorted set', since: '1.2.0', summary: 'Returns members of a sorted set by rank, score or lex.' },
  { name: 'FT.SEARCH', group: 'Search', since: 'valkey-search', summary: 'Searches an index with a query.' },
  { name: 'FT.CREATE', group: 'Search', since: 'valkey-search', summary: 'Creates a search index over keys.' },
  { name: 'JSON.GET', group: 'JSON', since: 'valkey-json', summary: 'Returns JSON values at one or more paths.' },
  { name: 'JSON.SET', group: 'JSON', since: 'valkey-json', summary: 'Sets a JSON value at a path.' },
  { name: 'BF.ADD', group: 'Bloom', since: 'valkey-bloom', summary: 'Adds an item to a Bloom filter.' },
  { name: 'BF.EXISTS', group: 'Bloom', since: 'valkey-bloom', summary: 'Checks whether an item may exist in a Bloom filter.' },
  { name: 'CLUSTER INFO', group: 'Cluster', since: '3.0.0', summary: 'Returns the state of the cluster.' },
  { name: 'INFO', group: 'Server', since: '1.0.0', summary: 'Returns information and statistics about the server.' },
];

export const topicGroups = [
  { title: 'Get started', icon: '▶', blurb: 'Install, connect, first commands.', topics: [{ t: 'Installation', d: 'Packages, containers and source builds.' }, { t: 'valkey-cli', d: 'Interactive shell and scripting.' }, { t: 'Migrate from Redis OSS', d: 'Drop-in compatibility notes.' }] },
  { title: 'Data types', icon: '▤', blurb: 'Strings, hashes, lists, sets, streams.', topics: [{ t: 'Data types overview', d: 'Choose the right structure.' }, { t: 'Streams', d: 'Append-only logs and consumer groups.' }, { t: 'Keys and expiry', d: 'TTLs and eviction.' }] },
  { title: 'Persistence', icon: '◍', blurb: 'RDB, AOF and durability.', slug: 'persistence', topics: [{ t: 'Persistence', d: 'Snapshots and the append-only file.' }, { t: 'Backup and restore', d: 'Plan for recovery.' }] },
  { title: 'Replication & HA', icon: '⇄', blurb: 'Replicas, Sentinel, failover.', slug: 'replication', topics: [{ t: 'Replication', d: 'Primary and replica setup.' }, { t: 'Sentinel', d: 'Monitoring and automatic failover.' }] },
  { title: 'Cluster', icon: '▦', blurb: 'Sharding and scaling out.', topics: [{ t: 'Cluster tutorial', d: 'Slots, resharding, failover.' }, { t: 'Cluster spec', d: 'Protocol and behavior.' }] },
  { title: 'Security', icon: '⛨', blurb: 'ACLs, TLS, hardening.', topics: [{ t: 'ACL', d: 'Users, permissions, selectors.' }, { t: 'TLS', d: 'Encrypt client and cluster traffic.' }] },
  { title: 'Operations', icon: '⚙', blurb: 'Monitor, tune, troubleshoot.', topics: [{ t: 'Latency', d: 'Find and fix slow commands.' }, { t: 'Memory optimization', d: 'Lower per-key overhead.' }, { t: 'Benchmarking', d: 'Measure with valkey-benchmark.' }] },
  { title: 'Modules', icon: '✦', blurb: 'Search, JSON, Bloom and more.', topics: [{ t: 'Valkey Search', d: 'Vector and full-text queries.' }, { t: 'Valkey JSON', d: 'Native JSON documents.' }, { t: 'Valkey Bloom', d: 'Probabilistic filters.' }] },
];

export const clients = ['Valkey GLIDE', 'valkey-py', 'valkey-go', 'valkey-java', 'iovalkey (Node.js)', 'valkey-swift', 'libvalkey (C)', 'Spring Data Valkey'];

export const events = [
  { m: 'Jun', d: '12', t: 'Valkey community call', p: 'Monthly open call. Agenda on GitHub.' },
  { m: 'Jul', d: '08', t: 'Valkey Day (example)', p: 'Talks and workshops. Placeholder event.' },
  { m: 'Sep', d: '22', t: 'Contributor office hours', p: 'Bring your first PR. Placeholder event.' },
];

export const posts = [
  { t: 'Example blog post: a faster hash table', d: 'Engineering', p: 'Placeholder summary for the mockup.' },
  { t: 'Example blog post: release notes', d: 'Releases', p: 'Placeholder summary for the mockup.' },
  { t: 'Example blog post: community recap', d: 'Community', p: 'Placeholder summary for the mockup.' },
];
