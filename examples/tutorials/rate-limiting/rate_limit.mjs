import { ExpireOptions, GlideClient } from '@valkey/valkey-glide';

const LIMIT = 5;   // requests allowed ...
const WINDOW = 60; // ... per 60 seconds

async function allow(client, userId) {
  const key = `rate:user:${userId}`;
  const count = await client.incr(key);
  // NX: only the first request in a window sets the expiry.
  await client.expire(key, WINDOW, { expireOption: ExpireOptions.HasNoExpiry });
  return count <= LIMIT;
}

const client = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST ?? 'localhost', port: Number(process.env.VALKEY_PORT ?? 6379) }],
});
try {
  await client.del(['rate:user:42']); // start the demo clean
  for (let i = 1; i <= 7; i++) {
    console.log(`request ${i}: ${(await allow(client, '42')) ? 'allowed' : 'blocked'}`);
  }
} finally {
  client.close();
}
