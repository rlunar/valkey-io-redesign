---
title: PUNSUBSCRIBE
slug: commands/punsubscribe
description: Stops listening to messages published to channels that match one or more patterns.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/punsubscribe.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of patterns to unsubscribe.</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>PUNSUBSCRIBE</b> [pattern [pattern ...]]</div>


Unsubscribes the client from the given patterns, or from all of them if none is
given.

When no patterns are specified, the client is unsubscribed from all the
previously subscribed patterns.
In this case, a message for every unsubscribed pattern will be sent to the
client.

## Reply

When successful, this command doesn't return anything. Instead, for each pattern, one message with the first element being the string `punsubscribe` is pushed as a confirmation that the command succeeded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/punsubscribe.md">valkey-doc/commands/punsubscribe.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/punsubscribe.json">valkey/src/commands/punsubscribe.json</a>.</p>
