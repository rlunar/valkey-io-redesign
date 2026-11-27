---
title: PING
slug: commands/ping
description: Returns the server's liveliness response.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/ping.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>PING</b> [message]</div>


Returns `PONG` if no argument is provided, otherwise return a copy of the
argument as a bulk.
This command is useful for:
1. Testing whether a connection is still alive.
1. Verifying the server's ability to serve data - an error is returned when this isn't the case (e.g., during load from persistence or accessing a stale replica).
1. Measuring latency.

If the client is in RESP2 and is subscribed to a channel or a pattern, it will instead return a
multi-bulk with a "pong" in the first position and an empty bulk in the second
position, unless an argument is provided in which case it returns a copy
of the argument.

## Reply

Any of the following:

* `PONG` when no argument is provided.
* String: the provided argument.

## Examples

```
127.0.0.1:6379> PING
PONG
127.0.0.1:6379> 
127.0.0.1:6379> PING "hello world"
"hello world"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/ping.md">valkey-doc/commands/ping.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/ping.json">valkey/src/commands/ping.json</a>.</p>
