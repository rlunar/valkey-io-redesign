---
title: PUBSUB CHANNELS
slug: commands/pubsub-channels
description: Returns the active channels.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pubsub-channels.md
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of active channels, and assuming constant time pattern matching (relatively short channels and patterns)</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>PUBSUB CHANNELS</b> [pattern]</div>


Lists the currently *active channels*.

An active channel is a Pub/Sub channel with one or more subscribers (excluding clients subscribed to patterns).

If no `pattern` is specified, all the channels are listed, otherwise if pattern is specified only channels matching the specified glob-style pattern are listed.

Cluster note: in a Valkey Cluster clients can subscribe to every node, and can also publish to every other node. The cluster will make sure that published messages are forwarded as needed. That said, the replies from [`PUBSUB`](/commands/pubsub/) in a cluster only report information from the node's Pub/Sub context, rather than the entire cluster.

## Reply

Array of active channels, optionally matching the specified pattern.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pubsub-channels.md">valkey-doc/commands/pubsub-channels.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pubsub-channels.json">valkey/src/commands/pubsub-channels.json</a>.</p>
