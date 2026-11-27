// "Start here" task cards at the top of /topics/ (docs.opensearch.org and
// kubernetes.io docs homes lead with tasks, not the table of contents).
// Links to /topics/<slug>/ are checked against the imported topics at build
// time (src/pages/topics/index.astro); other links point at site pages.
export interface TopicTask { title: string; text: string; links: [label: string, href: string][] }

export const topicTasks: TopicTask[] = [
  { title: 'Install and run', text: 'Start a server with Docker, a package manager or from source, and check it answers.',
    links: [['Run Valkey (get started)', '/get-started/run-valkey/'], ['Installation', '/topics/installation/'], ['Configuration file', '/topics/valkey.conf/']] },
  { title: 'Connect from your app', text: 'Pick a client for your language and run your first commands.',
    links: [['Connect (get started)', '/get-started/connect/'], ['Clients', '/clients/'], ['valkey-cli quick reference', '/cli/']] },
  { title: 'Model your data', text: 'Choose between strings, hashes, lists, sets, sorted sets and streams.',
    links: [['Data types', '/topics/data-types/'], ['Keyspace', '/topics/keyspace/'], ['Use cases', '/use-cases/']] },
  { title: 'Keep data safe', text: 'Save to disk, add replicas and fail over automatically.',
    links: [['Persistence', '/topics/persistence/'], ['Replication', '/topics/replication/'], ['Sentinel', '/topics/sentinel/']] },
  { title: 'Secure a server', text: 'Require authentication, limit what each user can do and encrypt traffic.',
    links: [['Security', '/topics/security/'], ['ACL', '/topics/acl/'], ['TLS', '/topics/tls/']] },
  { title: 'Scale out', text: 'Split data across shards with Valkey Cluster.',
    links: [['Cluster tutorial', '/topics/cluster-tutorial/'], ['Cluster specification', '/topics/cluster-spec/'], ['Atomic slot migration', '/topics/atomic-slot-migration/']] },
  { title: 'Fix a slow or full server', text: 'Find the cause of latency spikes and high memory use.',
    links: [['Latency', '/topics/latency/'], ['Memory optimization', '/topics/memory-optimization/'], ['Key eviction', '/topics/lru-cache/']] },
  { title: 'Migrate to Valkey', text: 'Move from Redis OSS or another compatible server.',
    links: [['Migration', '/topics/migration/'], ['FAQ', '/topics/faq/'], ['Release support', '/download/releases/#support']] },
];
