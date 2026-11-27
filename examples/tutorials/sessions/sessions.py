import asyncio
import os
import secrets

from glide import GlideClient, GlideClientConfiguration, NodeAddress

TTL = 30 * 60  # sessions expire after 30 minutes without activity


async def create_session(client: GlideClient, user_id: str, name: str) -> str:
    token = secrets.token_urlsafe(32)  # unguessable session ID for the cookie
    key = f"session:{token}"
    await client.hset(key, {"user_id": user_id, "name": name, "cart_items": "0"})
    await client.expire(key, TTL)
    return token


async def load_session(client: GlideClient, token: str) -> dict | None:
    key = f"session:{token}"
    data = await client.hgetall(key)
    if not data:
        return None  # expired or logged out
    await client.expire(key, TTL)  # sliding expiration: activity keeps it alive
    return {k.decode(): v.decode() for k, v in data.items()}


async def main():
    host = os.environ.get("VALKEY_HOST", "localhost")
    port = int(os.environ.get("VALKEY_PORT", "6379"))
    client = await GlideClient.create(GlideClientConfiguration([NodeAddress(host, port)]))
    try:
        token = await create_session(client, "42", "Ada")
        await client.hincrby(f"session:{token}", "cart_items", 1)
        session = await load_session(client, token)
        print(f"hello {session['name']}, cart has {session['cart_items']} item(s)")
        print(f"expires in {await client.ttl(f'session:{token}')} s")
        await client.delete([f"session:{token}"])  # log out
        print("after logout:", "no session" if await load_session(client, token) is None else "still there")
    finally:
        await client.close()


asyncio.run(main())
