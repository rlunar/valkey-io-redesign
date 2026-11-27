import { randomBytes } from 'node:crypto';
import { Decoder, GlideClient } from '@valkey/valkey-glide';

const TTL = 30 * 60; // sessions expire after 30 minutes without activity

async function createSession(client, userId, name) {
  const token = randomBytes(32).toString('base64url'); // unguessable session ID
  const key = `session:${token}`;
  await client.hset(key, { user_id: userId, name, cart_items: '0' });
  await client.expire(key, TTL);
  return token;
}

async function loadSession(client, token) {
  const key = `session:${token}`;
  const fields = await client.hgetall(key, { decoder: Decoder.String });
  if (fields.length === 0) return null; // expired or logged out
  await client.expire(key, TTL); // sliding expiration
  return Object.fromEntries(fields.map(({ field, value }) => [field, value]));
}

const client = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST ?? 'localhost', port: Number(process.env.VALKEY_PORT ?? 6379) }],
});
try {
  const token = await createSession(client, '42', 'Ada');
  await client.hincrBy(`session:${token}`, 'cart_items', 1);
  const session = await loadSession(client, token);
  console.log(`hello ${session.name}, cart has ${session.cart_items} item(s)`);
  console.log(`expires in ${await client.ttl(`session:${token}`)} s`);
  await client.del([`session:${token}`]); // log out
  console.log('after logout:', (await loadSession(client, token)) === null ? 'no session' : 'still there');
} finally {
  client.close();
}
