import { Decoder, GlideClient } from '@valkey/valkey-glide';

const STREAM = 'jobs';
const GROUP = 'workers';

async function enqueue(client, image) {
  await client.xadd(STREAM, [['type', 'resize'], ['image', image]]);
}

// Take up to 10 new jobs for this consumer and (optionally) acknowledge them.
async function work(client, consumer, { ack = true } = {}) {
  const done = [];
  const reply = await client.xreadgroup(GROUP, consumer, { [STREAM]: '>' }, { count: 10, block: 1000, decoder: Decoder.String });
  for (const { value: entries } of reply ?? []) {
    for (const [id, fields] of Object.entries(entries)) {
      const job = Object.fromEntries(fields);
      done.push(job.image); // real work goes here
      if (ack) await client.xack(STREAM, GROUP, [id]);
    }
  }
  return done;
}

const client = await GlideClient.createClient({
  addresses: [{ host: process.env.VALKEY_HOST ?? 'localhost', port: Number(process.env.VALKEY_PORT ?? 6379) }],
});
try {
  await client.del([STREAM]); // start the demo clean
  await client.xgroupCreate(STREAM, GROUP, '$', { mkStream: true });

  for (const image of ['1.png', '2.png', '3.png']) await enqueue(client, image);
  console.log('worker-1 processed:', (await work(client, 'worker-1')).join(', '));

  // worker-2 takes a job and "crashes" before acknowledging it.
  await enqueue(client, '4.png');
  console.log('worker-2 took:', (await work(client, 'worker-2', { ack: false })).join(', '));

  // worker-1 claims jobs idle for 0 ms or more (use e.g. 60000 in production).
  const [, claimed] = await client.xautoclaim(STREAM, GROUP, 'worker-1', 0, '0-0', { decoder: Decoder.String });
  for (const id of Object.keys(claimed)) await client.xack(STREAM, GROUP, [id]);
  console.log('worker-1 recovered:', Object.keys(claimed).length, 'job(s)');
  console.log('pending:', (await client.xpending(STREAM, GROUP))[0]);
} finally {
  client.close();
}
