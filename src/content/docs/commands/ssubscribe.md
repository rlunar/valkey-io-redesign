---
title: SSUBSCRIBE
slug: commands/ssubscribe
description: Listens for messages published to shard channels.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/ssubscribe.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of shard channels to subscribe to.</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>SSUBSCRIBE</b> shardchannel [shardchannel ...]</div>


Subscribes the client to the specified shard channels.

In a Valkey cluster, shard channels are assigned to slots by the same algorithm used to assign keys to slots. 
Client(s) can subscribe to a node covering a slot (primary/replica) to receive the messages published. 
All the specified shard channels needs to belong to a single slot to subscribe in a given `SSUBSCRIBE` call,
A client can subscribe to channels across different slots over separate `SSUBSCRIBE` call.

For more information about sharded Pub/Sub, see [Sharded Pub/Sub](/topics/pubsub/#sharded-pub-sub).

## Reply

When successful, this command doesn't return anything. Instead, for each shard channel, one message with the first element being the string `ssubscribe` is pushed as a confirmation that the command succeeded. Note that this command can also return a -MOVED redirect.

## Examples

```
> ssubscribe orders
Reading messages... (press Ctrl-C to quit)
1) "ssubscribe"
2) "orders"
3) (integer) 1
1) "smessage"
2) "orders"
3) "hello"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/ssubscribe.md">valkey-doc/commands/ssubscribe.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/ssubscribe.json">valkey/src/commands/ssubscribe.json</a>.</p>
