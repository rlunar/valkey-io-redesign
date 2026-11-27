// Valkey glossary (kubernetes.io/docs/reference/glossary style), shown at
// /glossary/ and as hover definitions on topic and tutorial pages
// (src/lib/rehype-glossary.mjs).
//
// Fields:
//   id        anchor on /glossary/ (#hash-slot)
//   term      display name
//   aliases   other spellings matched in text (case-insensitive, whole words)
//   short     one sentence: the tooltip and the always-visible line
//   long      optional: more detail, shown when the entry is expanded
//   link      where to read more
//   tags      groups for the filter on /glossary/
//   auto      false = listed on /glossary/ but not marked in page text
//             (for everyday words such as "key" that would be noise)
//
// Mockup content written for this prototype; the proposal is to move it to
// valkey-doc (e.g. topics/glossary.md) so docs maintainers own the wording.

/** @typedef {{ id: string, term: string, aliases?: string[], short: string, long?: string, link?: string, tags: string[], auto?: boolean }} GlossaryTerm */

/** @type {GlossaryTerm[]} */
export const glossary = [
  { id: 'acl', term: 'ACL', aliases: ['access control list', 'ACL user', 'ACL users'], tags: ['Security'], link: '/topics/acl/',
    short: 'Access control list: named users, each allowed a set of commands, key patterns and Pub/Sub channels.',
    long: 'Every connection is authenticated as a user. The default user has every permission unless you change it. Rules are set with ACL SETUSER or loaded from an ACL file.' },
  { id: 'aof', term: 'AOF', aliases: ['append-only file', 'append only file'], tags: ['Persistence'], link: '/topics/persistence/',
    short: 'Append-only file: a log of every write command, replayed at startup to rebuild the dataset.',
    long: 'The appendfsync setting controls how often the file is flushed to disk (always, everysec or no). BGREWRITEAOF compacts the log in the background.' },
  { id: 'rdb', term: 'RDB', aliases: ['RDB snapshot', 'RDB snapshots', 'RDB file'], tags: ['Persistence'], link: '/topics/persistence/',
    short: 'A compact point-in-time snapshot of the whole dataset, written to a single file.',
    long: 'Snapshots are taken on a schedule (the save setting), on BGSAVE, and when a replica needs a full copy. Valkey 9.2 can take them without forking the server process.' },
  { id: 'forkless', term: 'Forkless save', aliases: ['forkless'], tags: ['Persistence'], link: '/topics/forkless/',
    short: 'Writing snapshots and full syncs from a background thread instead of a forked child process.',
    long: 'Avoids the copy-on-write memory a fork can need under heavy writes. Opt in with forkless-infrastructure-enabled.' },
  { id: 'eviction', term: 'Eviction', aliases: ['evicted', 'evicts', 'eviction policy', 'maxmemory-policy'], tags: ['Memory'], link: '/topics/lru-cache/',
    short: 'Removing keys automatically when memory reaches maxmemory, following the configured maxmemory-policy.',
    long: 'Policies include allkeys-lru, allkeys-lfu, volatile-ttl and noeviction (refuse writes instead). Eviction is what makes Valkey usable as a cache.' },
  { id: 'maxmemory', term: 'maxmemory', tags: ['Memory'], link: '/topics/lru-cache/',
    short: 'The memory limit for the dataset; when it is reached, the eviction policy decides what happens.' },
  { id: 'lru', term: 'LRU', aliases: ['least recently used'], tags: ['Memory'], link: '/topics/lru-cache/',
    short: 'Least recently used: evict the keys that were read or written longest ago. Valkey approximates it by sampling.' },
  { id: 'lfu', term: 'LFU', aliases: ['least frequently used'], tags: ['Memory'], link: '/topics/lru-cache/',
    short: 'Least frequently used: evict the keys with the lowest access counter, which decays over time.' },
  { id: 'ttl', term: 'TTL', aliases: ['time to live', 'time-to-live'], tags: ['Keys'], link: '/commands/ttl/',
    short: 'Time to live: how long until a key with an expiry is deleted. TTL returns -1 for no expiry and -2 for no key.' },
  { id: 'expiry', term: 'Expiry', aliases: ['expire time', 'expiration'], tags: ['Keys'], link: '/commands/expire/',
    short: 'A deadline after which a key is deleted, set with EXPIRE, SET … EX or similar options.', auto: false },
  { id: 'key', term: 'Key', tags: ['Keys'], link: '/topics/keyspace/', auto: false,
    short: 'The name a value is stored under. Keys are binary-safe strings; a naming scheme such as user:42 keeps them organised.' },
  { id: 'keyspace', term: 'Keyspace', aliases: ['key space'], tags: ['Keys'], link: '/topics/keyspace/',
    short: 'All the keys in a database, together with their types and expiries.' },
  { id: 'keyspace-notifications', term: 'Keyspace notifications', aliases: ['keyspace notification', 'keyspace events'], tags: ['Keys', 'Messaging'], link: '/topics/notifications/',
    short: 'Pub/Sub messages the server publishes when keys change or expire; enabled with notify-keyspace-events.' },
  { id: 'database', term: 'Database', aliases: ['numbered database', 'numbered databases'], tags: ['Keys'], link: '/commands/select/', auto: false,
    short: 'A numbered, separate keyspace on one server (0 by default), chosen with SELECT or valkey-cli -n.' },
  { id: 'encoding', term: 'Encoding', aliases: ['listpack', 'intset', 'embstr'], tags: ['Memory'], link: '/topics/memory-optimization/',
    short: 'How a value is laid out in memory. Small values use compact encodings such as listpack; OBJECT ENCODING shows which.' },
  { id: 'lazy-free', term: 'Lazy free', aliases: ['lazyfree', 'lazy freeing'], tags: ['Memory'], link: '/commands/unlink/',
    short: 'Freeing the memory of deleted keys on a background thread, as UNLINK and FLUSHALL ASYNC do, so large deletes do not block.' },

  { id: 'primary', term: 'Primary', aliases: ['primaries', 'primary node'], tags: ['Replication'], link: '/topics/replication/', auto: false,
    short: 'The node that accepts writes and streams them to its replicas.' },
  { id: 'replica', term: 'Replica', aliases: ['replicas', 'replica node'], tags: ['Replication'], link: '/topics/replication/',
    short: 'A copy of a primary that receives its writes; it can serve reads and take over on failover.' },
  { id: 'replication', term: 'Replication', tags: ['Replication'], link: '/topics/replication/', auto: false,
    short: 'Asynchronously copying every write from a primary to its replicas.' },
  { id: 'full-sync', term: 'Full sync', aliases: ['full synchronization', 'full resynchronization', 'full resync'], tags: ['Replication'], link: '/topics/replication/',
    short: 'Sending a replica a complete snapshot because it cannot catch up from the replication backlog.' },
  { id: 'replication-backlog', term: 'Replication backlog', aliases: ['repl-backlog-size'], tags: ['Replication'], link: '/topics/replication/',
    short: 'A buffer of recent writes on the primary that lets a briefly disconnected replica resume with a partial sync.' },
  { id: 'failover', term: 'Failover', aliases: ['failovers', 'automatic failover'], tags: ['Replication', 'Cluster'], link: '/topics/sentinel/',
    short: 'Promoting a replica to primary when the primary fails, or on request with FAILOVER or CLUSTER FAILOVER.' },
  { id: 'sentinel', term: 'Sentinel', aliases: ['Valkey Sentinel'], tags: ['Replication'], link: '/topics/sentinel/',
    short: 'A separate process that monitors a primary and its replicas, runs automatic failover and tells clients the current primary.' },

  { id: 'cluster', term: 'Cluster', aliases: ['Valkey Cluster', 'cluster mode'], tags: ['Cluster'], link: '/topics/cluster-tutorial/', auto: false,
    short: 'Several Valkey nodes that split the keyspace into 16384 hash slots, each served by one primary and its replicas.' },
  { id: 'shard', term: 'Shard', aliases: ['shards', 'sharding'], tags: ['Cluster'], link: '/topics/cluster-tutorial/',
    short: 'One primary and its replicas in a cluster, serving a subset of the hash slots.' },
  { id: 'hash-slot', term: 'Hash slot', aliases: ['hash slots'], tags: ['Cluster'], link: '/topics/cluster-spec/',
    short: 'One of 16384 buckets a cluster divides keys into: CRC16 of the key, modulo 16384. CLUSTER KEYSLOT shows it.' },
  { id: 'hash-tag', term: 'Hash tag', aliases: ['hash tags'], tags: ['Cluster'], link: '/topics/cluster-spec/',
    short: 'The part of a key name inside {braces}; only it is hashed, so {user:1}:cart and {user:1}:profile share a slot.' },
  { id: 'redirection', term: 'MOVED / ASK redirection', aliases: ['MOVED redirection', 'ASK redirection', 'MOVED error'], tags: ['Cluster'], link: '/topics/cluster-spec/',
    short: 'The reply a cluster node sends when another node owns the key’s slot; cluster-aware clients follow it.' },
  { id: 'cluster-bus', term: 'Cluster bus', tags: ['Cluster'], link: '/topics/cluster-spec/',
    short: 'The node-to-node channel (by default the client port + 10000) carrying heartbeats, failure reports and configuration.' },
  { id: 'resharding', term: 'Resharding', aliases: ['reshard'], tags: ['Cluster'], link: '/topics/cluster-tutorial/',
    short: 'Moving hash slots, and the keys in them, from one primary to another.' },
  { id: 'atomic-slot-migration', term: 'Atomic slot migration', tags: ['Cluster'], link: '/topics/atomic-slot-migration/',
    short: 'Valkey 9.0’s way of moving hash slots between nodes: faster, more reliable and less disruptive to clients than CLUSTER SETSLOT-based migration.' },

  { id: 'resp', term: 'RESP', aliases: ['RESP2', 'RESP3', 'serialization protocol'], tags: ['Clients'], link: '/topics/protocol/',
    short: 'The text-based protocol clients use to talk to Valkey. RESP3 adds types such as maps and push messages.' },
  { id: 'pipelining', term: 'Pipelining', aliases: ['pipelined'], tags: ['Clients'], link: '/topics/pipelining/',
    short: 'Sending many commands without waiting for each reply, to cut round trips.' },
  { id: 'client-side-caching', term: 'Client-side caching', aliases: ['client side caching'], tags: ['Clients'], link: '/topics/client-side-caching/',
    short: 'Keeping values in the application and letting the server send invalidation messages when they change (CLIENT TRACKING).' },
  { id: 'glide', term: 'Valkey GLIDE', aliases: ['GLIDE'], tags: ['Clients'], link: '/glide/',
    short: 'The official Valkey client: one Rust core with bindings for Python, Java, Node.js, Go, C#, PHP and Ruby.' },
  { id: 'transaction', term: 'Transaction', aliases: ['transactions', 'MULTI/EXEC'], tags: ['Programmability'], link: '/topics/transactions/', auto: false,
    short: 'A group of commands queued with MULTI and run together, without other clients interleaving, by EXEC.' },
  { id: 'lua', term: 'Lua script', aliases: ['Lua scripts', 'Lua scripting', 'EVAL script'], tags: ['Programmability'], link: '/topics/eval-intro/',
    short: 'A script sent with EVAL that runs on the server atomically and calls commands with server.call.' },
  { id: 'function', term: 'Function', aliases: ['Valkey Functions', 'function library'], tags: ['Programmability'], link: '/topics/functions-intro/', auto: false,
    short: 'Server-side code loaded once as a named library and called with FCALL; it is persisted and replicated like data.' },
  { id: 'module', term: 'Module', aliases: ['modules'], tags: ['Programmability'], link: '/topics/modules-intro/', auto: false,
    short: 'A shared library loaded into the server that adds commands and data types, such as Valkey JSON, Bloom and Search.' },

  { id: 'pubsub', term: 'Pub/Sub', aliases: ['publish/subscribe', 'pubsub'], tags: ['Messaging'], link: '/topics/pubsub/',
    short: 'Fire-and-forget messaging: PUBLISH to a channel and every connected subscriber gets the message; nothing is stored.' },
  { id: 'sharded-pubsub', term: 'Sharded Pub/Sub', tags: ['Messaging', 'Cluster'], link: '/topics/pubsub/',
    short: 'Pub/Sub in a cluster where each channel lives on one shard (SPUBLISH, SSUBSCRIBE), so messages do not fan out to every node.' },
  { id: 'stream', term: 'Stream', aliases: ['streams'], tags: ['Messaging', 'Data types'], link: '/topics/streams-intro/', auto: false,
    short: 'An append-only log of entries with IDs, read by range or by consumer groups.' },
  { id: 'consumer-group', term: 'Consumer group', aliases: ['consumer groups'], tags: ['Messaging'], link: '/topics/streams-intro/',
    short: 'Readers that share one stream: each entry goes to one consumer and stays pending until acknowledged with XACK.' },
  { id: 'pel', term: 'Pending entries list', aliases: ['PEL'], tags: ['Messaging'], link: '/topics/streams-intro/',
    short: 'Per consumer group, the entries delivered but not yet acknowledged; XPENDING lists them and XAUTOCLAIM reassigns them.' },

  { id: 'slowlog', term: 'Slow log', aliases: ['slowlog'], tags: ['Operations'], link: '/commands/slowlog-get/',
    short: 'A list of commands that took longer than slowlog-log-slower-than to execute (not counting network time).' },
  { id: 'latency-monitor', term: 'Latency monitor', tags: ['Operations'], link: '/topics/latency-monitor/',
    short: 'Records events slower than latency-monitor-threshold; LATENCY DOCTOR explains them.' },
  { id: 'big-key', term: 'Big key', aliases: ['big keys', 'bigkeys'], tags: ['Operations'], link: '/cli/#find',
    short: 'A key with so many elements or bytes that commands on it, or deleting it, take noticeable time.' },
  { id: 'hot-key', term: 'Hot key', aliases: ['hot keys', 'hotkeys'], tags: ['Operations'], link: '/topics/hotkeys/',
    short: 'A key read or written far more often than others, which can overload the one node that owns it.' },
  { id: 'io-threads', term: 'I/O threads', aliases: ['io-threads', 'IO threads'], tags: ['Operations'], link: '/topics/performance-on-cpu/',
    short: 'Extra threads that read requests and write replies, while commands still run one at a time on the main thread.' },
  { id: 'tls', term: 'TLS', tags: ['Security'], link: '/topics/tls/',
    short: 'Encrypted connections between clients and servers, and between nodes, configured with the tls-* settings.' },
  { id: 'protected-mode', term: 'Protected mode', tags: ['Security'], link: '/topics/security/',
    short: 'A default safety net: with no password and no explicit bind address, the server only accepts local connections.' },
];

/** Acronyms and command words (2+ capitals in a row: ACL, RDB, MOVED) match case-sensitively; other phrases ignore case. */
export const caseSensitive = (phrase) => /[A-Z]{2}/.test(phrase);

/** Terms marked in page text, longest phrase first so "sharded Pub/Sub" wins over "Pub/Sub". */
export function autoPhrases(terms = glossary) {
  return terms
    .filter((t) => t.auto !== false)
    .flatMap((t) => [t.term, ...(t.aliases ?? [])].map((phrase) => ({ phrase, term: t })))
    .sort((a, b) => b.phrase.length - a.phrase.length);
}
