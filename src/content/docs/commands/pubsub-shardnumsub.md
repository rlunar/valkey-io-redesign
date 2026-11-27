---
title: PUBSUB SHARDNUMSUB
slug: commands/pubsub-shardnumsub
description: Returns the count of subscribers of shard channels.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) for the SHARDNUMSUB subcommand, where N is the number of requested shard channels</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>PUBSUB SHARDNUMSUB</b> [shardchannel [shardchannel ...]]</div>


Returns the number of subscribers for the specified shard channels.

Note that it is valid to call this command without channels, in this case it will just return an empty list.

Cluster note: in a Valkey Cluster, the replies from [`PUBSUB`](/commands/pubsub/) in a cluster only report information from the node's Pub/Sub context, rather than the entire cluster.

## Reply

Array: the number of subscribers per shard channel, each even element (including the 0th) is channel name, each odd element is the number of subscribers.

## Examples

```
> PUBSUB SHARDNUMSUB orders
1) "orders"
2) (integer) 1
```

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pubsub-shardnumsub.md">valkey-doc/commands/pubsub-shardnumsub.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
