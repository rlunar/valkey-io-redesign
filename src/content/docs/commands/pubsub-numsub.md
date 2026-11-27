---
title: PUBSUB NUMSUB
slug: commands/pubsub-numsub
description: Returns a count of subscribers to channels.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pubsub-numsub.md
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Pub/Sub</li><li>Complexity: O(N) for the NUMSUB subcommand, where N is the number of requested channels</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>PUBSUB NUMSUB</b> [channel [channel ...]]</div>


Returns the number of subscribers (exclusive of clients subscribed to patterns) for the specified channels.

Note that it is valid to call this command without channels. In this case it will just return an empty list.

Cluster note: in a Valkey Cluster clients can subscribe to every node, and can also publish to every other node. The cluster will make sure that published messages are forwarded as needed. That said, the replies from [`PUBSUB`](/commands/pubsub/) in a cluster only report information from the node's Pub/Sub context, rather than the entire cluster.

## Reply

Array: the number of subscribers per channel, each even element (including the 0th) is channel name, each odd element is the number of subscribers

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pubsub-numsub.md">valkey-doc/commands/pubsub-numsub.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pubsub-numsub.json">valkey/src/commands/pubsub-numsub.json</a>.</p>
