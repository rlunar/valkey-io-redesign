---
title: PUBSUB SHARDCHANNELS
slug: commands/pubsub-shardchannels
description: Returns the active shard channels.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of active shard channels, and assuming constant time pattern matching (relatively short shard channels).</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>PUBSUB SHARDCHANNELS</b> [pattern]</div>


Lists the currently *active shard channels*.

An active shard channel is a Pub/Sub shard channel with one or more subscribers.

If no `pattern` is specified, all the channels are listed, otherwise if pattern is specified only channels matching the specified glob-style pattern are listed.

The information returned about the active shard channels are at the shard level and not at the cluster level.

## Reply

Array of active channels, optionally matching the specified pattern.

## Examples

```
> PUBSUB SHARDCHANNELS
1) "orders"
> PUBSUB SHARDCHANNELS o*
1) "orders"
```

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pubsub-shardchannels.md">valkey-doc/commands/pubsub-shardchannels.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
