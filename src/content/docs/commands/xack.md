---
title: XACK
slug: commands/xack
description: Returns the number of messages that were successfully acknowledged by the consumer group member of a stream.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/xack.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Stream</li><li>Complexity: O(1) for each message ID processed.</li><li>ACL: @fast @stream @write</li></ul>

<div class="syntax"><b>XACK</b> key group ID [ID ...]</div>


The `XACK` command removes one or multiple messages from the
*Pending Entries List* (PEL) of a stream consumer group. A message is pending,
and as such stored inside the PEL, when it was delivered to some consumer,
normally as a side effect of calling `XREADGROUP`, or when a consumer took
ownership of a message calling `XCLAIM`. The pending message was delivered to
some consumer but the server is yet not sure it was processed at least once.
So new calls to `XREADGROUP` to grab the messages history for a consumer
(for instance using an ID of 0), will return such message.
Similarly the pending message will be listed by the `XPENDING` command,
that inspects the PEL.

Once a consumer *successfully* processes a message, it should call `XACK`
so that such message does not get processed again, and as a side effect,
the PEL entry about this message is also purged, releasing memory from the
Valkey server.

To acknowledge and delete entries in a single step, with control over how other consumer groups' PEL references are handled, see [XACKDEL](/commands/xackdel/), which extends this command with explicit `KEEPREF`, `DELREF`, and `ACKED` deletion modes.

## Reply

Integer: The command returns the number of messages successfully acknowledged. Certain message IDs may no longer be part of the PEL (for example because they have already been acknowledged), and XACK will not count them as successfully acknowledged.

## Examples

```
127.0.0.1:6379> XACK mystream mygroup 1526569495631-0
(integer) 1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/xack.md">valkey-doc/commands/xack.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/xack.json">valkey/src/commands/xack.json</a>.</p>
