// The guided path. Order here drives the step bar, prev/next links and the index.
export const steps = [
  { slug: 'run-valkey', title: 'Run Valkey', minutes: 5, done: '`valkey-cli ping` answers PONG', blurb: 'Start a server in your browser, in Docker, from a package or on Kubernetes.' },
  { slug: 'first-commands', title: 'First commands', minutes: 10, done: 'You stored and read back strings, a hash and a list', blurb: 'Store data, set expiry, count, and use hashes and lists from valkey-cli.' },
  { slug: 'connect', title: 'Connect from your app', minutes: 10, done: 'Your program prints a value it wrote', blurb: 'Install a client and write your first program in your language.' },
  { slug: 'next-steps', title: 'Next steps', minutes: 2, done: 'You picked a path', blurb: 'Choose what to build next: caching, sessions, queues, search, cluster or production.' },
] as const;

export type StepSlug = (typeof steps)[number]['slug'];
