import asyncio
import os

from glide import (
    GlideClient,
    GlideClientConfiguration,
    NodeAddress,
    StreamGroupOptions,
    StreamReadGroupOptions,
)

STREAM, GROUP = "jobs", "workers"


async def enqueue(client: GlideClient, image: str) -> None:
    await client.xadd(STREAM, [("type", "resize"), ("image", image)])


async def work(client: GlideClient, consumer: str, ack: bool = True) -> list[str]:
    """Take up to 10 new jobs for this consumer and (optionally) acknowledge them."""
    done = []
    reply = await client.xreadgroup(
        {STREAM: ">"}, GROUP, consumer, StreamReadGroupOptions(count=10, block_ms=1000)
    )
    for entries in (reply or {}).values():
        for entry_id, fields in entries.items():
            job = {k.decode(): v.decode() for k, v in fields}
            done.append(job["image"])  # real work goes here
            if ack:
                await client.xack(STREAM, GROUP, [entry_id])
    return done


async def main():
    host = os.environ.get("VALKEY_HOST", "localhost")
    port = int(os.environ.get("VALKEY_PORT", "6379"))
    client = await GlideClient.create(GlideClientConfiguration([NodeAddress(host, port)]))
    try:
        await client.delete([STREAM])  # start the demo clean
        await client.xgroup_create(STREAM, GROUP, "$", StreamGroupOptions(make_stream=True))

        for image in ["1.png", "2.png", "3.png"]:
            await enqueue(client, image)
        print("worker-1 processed:", ", ".join(await work(client, "worker-1")))

        # worker-2 takes a job and "crashes" before acknowledging it.
        await enqueue(client, "4.png")
        print("worker-2 took:", ", ".join(await work(client, "worker-2", ack=False)))

        # worker-1 claims jobs idle for 0 ms or more (use e.g. 60000 in production).
        _, claimed, _ = await client.xautoclaim(STREAM, GROUP, "worker-1", 0, "0-0")
        for entry_id in claimed:
            await client.xack(STREAM, GROUP, [entry_id])
        print("worker-1 recovered:", len(claimed), "job(s)")
        print("pending:", (await client.xpending(STREAM, GROUP))[0])
    finally:
        await client.close()


asyncio.run(main())
