// Use-case pages (docs.opensearch.org "Use cases" style): one page per job
// people bring to Valkey, tying together the tutorials, guides, commands,
// libraries and blog posts that already exist on the site.
//
// `snippet` names a transcript in examples/use-cases/ that
// scripts/test-tutorials.mjs replays against a real server.
// Everything else is a link to existing content: topics/<slug>,
// tutorials/<slug>, commands by name, integrations/clients by id,
// blog posts by id, glossary terms by id. The page checks every link at build
// time and fails the build if one is missing.

export interface UseCase {
  slug: string;
  title: string;
  pitch: string; // one line, shown on cards
  intro: string; // a short paragraph at the top of the page
  why: { title: string; text: string }[];
  snippet?: { file: string; caption: string; note?: string };
  tryIt?: { caption: string; code: string; lang: string };
  tutorials: string[];
  guides: string[];
  commands: string[];
  integrations: string[];
  clients?: string[];
  blog: string[];
  glossary: string[];
}

export const useCases: UseCase[] = [
  {
    slug: 'caching',
    title: 'Caching',
    pitch: 'Put hot data in memory in front of a slower database or API.',
    intro: 'The most common pattern is cache-aside: the application reads from Valkey first, and on a miss it loads from the source of truth and writes the result back with an expiry. Eviction policies decide what to drop when memory fills up, so the cache stays within its budget without manual cleanup.',
    why: [
      { title: 'Sub-millisecond reads', text: 'Values are served from memory, so a hit costs one network round trip.' },
      { title: 'Expiry built in', text: 'Every key can have a TTL; stale entries delete themselves.' },
      { title: 'Bounded memory', text: 'Set maxmemory and an eviction policy such as allkeys-lru or allkeys-lfu.' },
    ],
    snippet: { file: 'caching', caption: 'Cache-aside: miss, fill with a 5-minute TTL, hit, invalidate, and let LRU eviction bound memory.' },
    tutorials: [],
    guides: ['lru-cache', 'client-side-caching', 'pipelining', 'memory-optimization'],
    commands: ['GET', 'SET', 'MGET', 'EXPIRE', 'DEL', 'UNLINK', 'CLIENT TRACKING'],
    integrations: ['spring-data-valkey', 'litellm'],
    blog: ['kv-caching-on-valkey', 'large-object-caching'],
    glossary: ['eviction', 'maxmemory', 'lru', 'lfu', 'ttl', 'client-side-caching'],
  },
  {
    slug: 'sessions',
    title: 'Session store',
    pitch: 'Keep login sessions and user state shared by every app server.',
    intro: 'Store each session as a hash keyed by its ID, with an expiry that is pushed forward on every request. Because all app servers read the same store, users stay logged in whichever server handles them, and logging out is a single delete.',
    why: [
      { title: 'One key per session', text: 'A hash holds the session fields; read one field or all of them.' },
      { title: 'Sliding expiry', text: 'EXPIRE on each request keeps active sessions alive and lets idle ones lapse.' },
      { title: 'Per-field expiry', text: 'Since Valkey 9.0, HEXPIRE can expire a single field, such as a CSRF token, inside the session.' },
    ],
    snippet: { file: 'sessions', caption: 'A session hash with a 30-minute expiry, and a CSRF token field that expires after 10 minutes.' },
    tutorials: ['sessions'],
    guides: ['hashes', 'keyspace'],
    commands: ['HSET', 'HGET', 'HGETALL', 'EXPIRE', 'HEXPIRE', 'DEL'],
    integrations: ['spring-data-valkey'],
    blog: ['hash-fields-expiration', 'spring-data-valkey'],
    glossary: ['ttl', 'eviction', 'replica'],
  },
  {
    slug: 'queues',
    title: 'Queues and background jobs',
    pitch: 'Hand work to background workers, with retries when a worker dies.',
    intro: 'Streams with consumer groups give you a durable job queue: producers append jobs, each job is delivered to one worker, and it stays pending until the worker acknowledges it. Jobs from a crashed worker can be claimed by another. For simple fire-and-forget queues a list with LPUSH and BRPOP is enough.',
    why: [
      { title: 'Delivered once per group', text: 'Each entry goes to one consumer in the group, so workers share the load.' },
      { title: 'Nothing lost on a crash', text: 'Unacknowledged jobs stay in the pending list until XACK; XAUTOCLAIM reassigns stuck ones.' },
      { title: 'Replayable', text: 'Entries keep their IDs and order, so you can re-read history or add a new consumer group later.' },
    ],
    snippet: { file: 'queues', caption: 'Create a group, enqueue a job, have worker w1 take it, and acknowledge it.' },
    tutorials: ['job-queue'],
    guides: ['streams-intro', 'lists'],
    commands: ['XADD', 'XGROUP CREATE', 'XREADGROUP', 'XACK', 'XAUTOCLAIM', 'XPENDING', 'LPUSH', 'BRPOP'],
    integrations: ['rq', 'huey', 'sidekiq', 'valkey-message-queue-starter'],
    blog: ['valkey-9.2-release'],
    glossary: ['consumer-group', 'pel', 'stream'],
  },
  {
    slug: 'rate-limiting',
    title: 'Rate limiting',
    pitch: 'Cap requests per user or API key, shared across every server.',
    intro: 'A fixed-window limiter is one counter per user per window: INCR it on each request and set an expiry the first time. Because INCR is atomic, the count is correct even when many app servers handle the same user at once. Sorted sets give you sliding windows when you need them.',
    why: [
      { title: 'Atomic counters', text: 'INCR never loses an update, whatever the concurrency.' },
      { title: 'Windows that reset themselves', text: 'EXPIRE … NX starts the window on the first request only.' },
      { title: 'One round trip', text: 'Pipeline INCR and EXPIRE, or wrap them in a Lua script, to check and count in one call.' },
    ],
    snippet: { file: 'rate-limiting', caption: 'Count requests for user 42 in a 60-second window.' },
    tutorials: ['rate-limiting'],
    guides: ['strings', 'pipelining', 'eval-intro'],
    commands: ['INCR', 'EXPIRE', 'TTL', 'ZADD', 'ZREMRANGEBYSCORE', 'ZCARD'],
    integrations: [],
    blog: ['managing-connection-storms-in-valkey-at-scale'],
    glossary: ['ttl', 'pipelining', 'lua'],
  },
  {
    slug: 'leaderboards',
    title: 'Leaderboards and rankings',
    pitch: 'Keep scores sorted as they change and read the top N instantly.',
    intro: 'A sorted set keeps members ordered by score at all times. Adding or updating a score is O(log N), and reading the top ten or a player’s rank does not scan the whole set, so leaderboards with millions of entries stay fast.',
    why: [
      { title: 'Always sorted', text: 'No sort step at read time; ZRANGE … REV returns the top N directly.' },
      { title: 'Ranks and ranges', text: 'ZREVRANK gives a player’s position; ZRANGE BYSCORE returns everyone within a score range.' },
      { title: 'More than games', text: 'The same structure backs time-ordered feeds, priority queues and recommendation rankings.' },
    ],
    snippet: { file: 'leaderboards', caption: 'Add three players, bump a score, read the top three and one player’s rank.' },
    tutorials: [],
    guides: ['sorted-sets', 'twitter-clone'],
    commands: ['ZADD', 'ZINCRBY', 'ZRANGE', 'ZREVRANK', 'ZSCORE', 'ZREM'],
    integrations: [],
    blog: ['50-million-zsets', 'from-skiplist-to-b+tree'],
    glossary: ['encoding'],
  },
  {
    slug: 'messaging',
    title: 'Real-time messaging',
    pitch: 'Push events to connected clients: chat, notifications, live updates.',
    intro: 'Pub/Sub delivers each message to every client subscribed to the channel at that moment, with no storage: ideal for chat, presence and live dashboards. In a cluster, sharded Pub/Sub keeps each channel on one shard. Keyspace notifications publish events when keys change or expire. When messages must not be lost, use streams instead.',
    why: [
      { title: 'Fan-out', text: 'One PUBLISH reaches every subscriber; patterns subscribe to many channels at once.' },
      { title: 'Scales in a cluster', text: 'SPUBLISH and SSUBSCRIBE keep traffic for a channel on the shard that owns it.' },
      { title: 'React to data changes', text: 'Keyspace notifications tell subscribers when keys are set, deleted or expire.' },
    ],
    snippet: {
      file: 'messaging',
      caption: 'Publish to a channel and a sharded channel, and turn on notifications for expired keys.',
      note: 'PUBLISH returns how many clients received the message: 0 here because nothing is subscribed. Run SUBSCRIBE chat:room:1 in a second valkey-cli and publish again to see it arrive.',
    },
    tutorials: [],
    guides: ['pubsub', 'notifications', 'streams-intro'],
    commands: ['PUBLISH', 'SUBSCRIBE', 'PSUBSCRIBE', 'SPUBLISH', 'SSUBSCRIBE'],
    integrations: [],
    blog: ['1-billion-rps', 'upgrade-stories-vol1'],
    glossary: ['pubsub', 'sharded-pubsub', 'keyspace-notifications'],
  },
  {
    slug: 'vector-search',
    title: 'Vector search and AI',
    pitch: 'Similarity search, semantic caching and memory for LLM apps.',
    intro: 'The Valkey Search module adds indexes over hashes and JSON documents: vector similarity (HNSW or flat), full-text, tag and numeric filters, and aggregations. The same server can hold an agent’s memory, cache LLM responses by meaning, and store the documents you retrieve from.',
    why: [
      { title: 'Vectors next to the data', text: 'Index embeddings stored in hashes or JSON documents, with filters on other fields.' },
      { title: 'Low-latency retrieval', text: 'Queries run in memory, which suits RAG and semantic caching on the request path.' },
      { title: 'Works with your framework', text: 'LangFlow, Haystack, LiteLLM, Agno and others have Valkey integrations.' },
    ],
    tryIt: { caption: 'valkey-bundle ships Valkey with the Search, JSON, Bloom and LDAP modules.', code: 'docker run -d --name valkey-bundle -p 127.0.0.1:6379:6379 valkey/valkey-bundle\nvalkey-cli MODULE LIST', lang: 'sh' },
    tutorials: [],
    guides: ['search', 'search-query', 'valkey-json', 'valkey-bundle'],
    commands: ['FT.CREATE', 'FT.SEARCH', 'FT.INFO', 'JSON.SET', 'HSET'],
    integrations: ['langflow', 'valkey-integration-for-haystack', 'cocoindex', 'litellm', 'vllm-semantic-router', 'agno', 'cognee-valkey-adapter', 'valkey-mcp-server'],
    blog: ['introducing-valkey-search', 'valkey-search-1_2', 'ai-agent-memory-with-valkey-and-mem0', 'modern-ai-workloads-mapping-to-valkey', 'kv-caching-on-valkey'],
    glossary: ['module'],
  },
];
