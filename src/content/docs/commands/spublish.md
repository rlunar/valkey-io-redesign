---
title: SPUBLISH
slug: commands/spublish
description: Posts a message to a shard channel.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/spublish.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of clients subscribed to the receiving shard channel.</li><li>ACL: @fast @pubsub</li></ul>

<div class="syntax"><b>SPUBLISH</b> shardchannel message</div>


Posts a message to the given shard channel.

In Valkey Cluster, shard channels are assigned to slots by the same algorithm used to assign keys to slots.
A shard message must be sent to a node that own the slot the shard channel is hashed to. 
The cluster makes sure that published shard messages are forwarded to all the node in the shard, so clients can subscribe to a shard channel by connecting to any one of the nodes in the shard.

For more information about sharded pubsub, see [Sharded Pubsub](/topics/pubsub/#sharded-pub-sub).

## Reply

Integer: the number of clients that received the message. Note that in a Valkey Cluster, only clients that are connected to the same node as the publishing client are included in the count

## Examples

For example the following command publish to channel `orders` with a subscriber already waiting for message(s).
    
```
> spublish orders hello
(integer) 1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/spublish.md">valkey-doc/commands/spublish.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/spublish.json">valkey/src/commands/spublish.json</a>.</p>
