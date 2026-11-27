---
title: UNSUBSCRIBE
slug: commands/unsubscribe
description: Stops listening to messages posted to channels.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/unsubscribe.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of channels to unsubscribe.</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>UNSUBSCRIBE</b> [channel [channel ...]]</div>


Unsubscribes the client from the given channels, or from all of them if none is
given.

When no channels are specified, the client is unsubscribed from all the
previously subscribed channels.
In this case, a message for every unsubscribed channel will be sent to the
client.

## Reply

When successful, this command doesn't return anything. Instead, for each channel, one message with the first element being the string `unsubscribe` is pushed as a confirmation that the command succeeded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/unsubscribe.md">valkey-doc/commands/unsubscribe.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/unsubscribe.json">valkey/src/commands/unsubscribe.json</a>.</p>
