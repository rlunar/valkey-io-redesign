---
title: SUNSUBSCRIBE
slug: commands/sunsubscribe
description: Stops listening to messages posted to shard channels.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/sunsubscribe.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of shard channels to unsubscribe.</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>SUNSUBSCRIBE</b> [shardchannel [shardchannel ...]]</div>


Unsubscribes the client from the given shard channels, or from all of them if none is given.

When no shard channels are specified, the client is unsubscribed from all the previously subscribed shard channels. 
In this case a message for every unsubscribed shard channel will be sent to the client. 

Note: The global channels and shard channels needs to be unsubscribed from separately.

For more information about sharded Pub/Sub, see [Sharded Pub/Sub](/topics/pubsub/#sharded-pub-sub).

## Reply

When successful, this command doesn't return anything. Instead, for each shard channel, one message with the first element being the string `sunsubscribe` is pushed as a confirmation that the command succeeded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/sunsubscribe.md">valkey-doc/commands/sunsubscribe.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sunsubscribe.json">valkey/src/commands/sunsubscribe.json</a>.</p>
