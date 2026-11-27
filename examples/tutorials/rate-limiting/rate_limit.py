import asyncio
import os

from glide import ExpireOptions, GlideClient, GlideClientConfiguration, NodeAddress

LIMIT = 5      # requests allowed ...
WINDOW = 60    # ... per 60 seconds


async def allow(client: GlideClient, user_id: str) -> bool:
    key = f"rate:user:{user_id}"
    count = await client.incr(key)
    # NX: only the first request in a window sets the expiry, so the window
    # is fixed, and a crash between INCR and EXPIRE is fixed by the next call.
    await client.expire(key, WINDOW, ExpireOptions.HasNoExpiry)
    return count <= LIMIT


async def main():
    host = os.environ.get("VALKEY_HOST", "localhost")
    port = int(os.environ.get("VALKEY_PORT", "6379"))
    client = await GlideClient.create(GlideClientConfiguration([NodeAddress(host, port)]))
    try:
        await client.delete(["rate:user:42"])  # start the demo clean
        for i in range(1, 8):
            print(f"request {i}: {'allowed' if await allow(client, '42') else 'blocked'}")
    finally:
        await client.close()


asyncio.run(main())
