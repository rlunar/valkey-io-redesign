---
title: PUBLISH
slug: commands/publish
description: Posts a message to a channel.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/publish.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Pub/Sub</li><li>Complexity: O(N+M) where N is the number of clients subscribed to the receiving channel and M is the total number of subscribed patterns (by any client).</li><li>ACL: @fast @pubsub</li></ul>

<div class="syntax"><b>PUBLISH</b> channel message</div>


Posts a message to the given channel.

In a Valkey Cluster clients can publish to every node. The cluster makes sure
that published messages are forwarded as needed, so clients can subscribe to any
channel by connecting to any one of the nodes.

## Reply

Integer: the number of clients that received the message. Note that in a Valkey Cluster, only clients that are connected to the same node as the publishing client are included in the count.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/publish.md">valkey-doc/commands/publish.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/publish.json">valkey/src/commands/publish.json</a>.</p>
