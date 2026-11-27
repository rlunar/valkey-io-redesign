// Existing valkey-doc topics that work as guides, listed in /tutorials/ next to the
// hands-on tutorials. The page itself stays at /topics/<slug>/ (imported from
// valkey-doc); reading time is computed from its length at build time.
import type { tutorialGoals } from '../content.config';

type Goal = (typeof tutorialGoals)[number];
export type Level = 'beginner' | 'intermediate' | 'advanced';

export const guides: { slug: string; goal: Goal; level: Level }[] = [
  { slug: 'lru-cache', goal: 'Caching', level: 'intermediate' },
  { slug: 'client-side-caching', goal: 'Caching', level: 'advanced' },
  { slug: 'pipelining', goal: 'Application patterns', level: 'beginner' },
  { slug: 'transactions', goal: 'Application patterns', level: 'intermediate' },
  { slug: 'distlock', goal: 'Application patterns', level: 'advanced' },
  { slug: 'indexing', goal: 'Application patterns', level: 'intermediate' },
  { slug: 'twitter-clone', goal: 'Application patterns', level: 'intermediate' },
  { slug: 'pubsub', goal: 'Messaging', level: 'beginner' },
  { slug: 'streams-intro', goal: 'Messaging', level: 'intermediate' },
  { slug: 'notifications', goal: 'Messaging', level: 'intermediate' },
  { slug: 'search', goal: 'Search and AI', level: 'intermediate' },
  { slug: 'valkey-json', goal: 'Search and AI', level: 'beginner' },
  { slug: 'bloomfilters', goal: 'Search and AI', level: 'beginner' },
  { slug: 'large-object-getting-started', goal: 'Search and AI', level: 'intermediate' },
  { slug: 'replication', goal: 'Operations', level: 'intermediate' },
  { slug: 'sentinel', goal: 'Operations', level: 'advanced' },
  { slug: 'cluster-tutorial', goal: 'Operations', level: 'intermediate' },
  { slug: 'persistence', goal: 'Operations', level: 'intermediate' },
  { slug: 'acl', goal: 'Operations', level: 'intermediate' },
  { slug: 'tls', goal: 'Operations', level: 'intermediate' },
  { slug: 'benchmark', goal: 'Operations', level: 'beginner' },
  { slug: 'migration', goal: 'Migrate', level: 'intermediate' },
  { slug: 'valkey-bundle', goal: 'Migrate', level: 'beginner' },
];
