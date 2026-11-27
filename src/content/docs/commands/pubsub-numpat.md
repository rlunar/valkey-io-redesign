---
title: PUBSUB NUMPAT
slug: commands/pubsub-numpat
description: Returns a count of unique pattern subscriptions.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pubsub-numpat.md
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Pub/Sub</li><li>Complexity: O(1)</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>PUBSUB NUMPAT</b></div>


Returns the number of unique patterns that are subscribed to by clients (that are performed using the [`PSUBSCRIBE`](/commands/psubscribe/) command).

Note that this isn't the count of clients subscribed to patterns, but the total number of unique patterns all the clients are subscribed to.

Cluster note: in a Valkey Cluster clients can subscribe to every node, and can also publish to every other node. The cluster will make sure that published messages are forwarded as needed. That said, the replies from [`PUBSUB`](/commands/pubsub/) in a cluster only report information from the node's Pub/Sub context, rather than the entire cluster.

## Reply

Integer: the number of patterns all the clients are subscribed to.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pubsub-numpat.md">valkey-doc/commands/pubsub-numpat.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pubsub-numpat.json">valkey/src/commands/pubsub-numpat.json</a>.</p>
