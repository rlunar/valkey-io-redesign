---
title: PSUBSCRIBE
slug: commands/psubscribe
description: Listens for messages published to channels that match one or more patterns.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/psubscribe.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of patterns to subscribe to.</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>PSUBSCRIBE</b> pattern [pattern ...]</div>


Subscribes the client to the given patterns.

Supported glob-style patterns:

* `h?llo` subscribes to `hello`, `hallo` and `hxllo`
* `h*llo` subscribes to `hllo` and `heeeello`
* `h[ae]llo` subscribes to `hello` and `hallo,` but not `hillo`

Use `\` to escape special characters if you want to match them verbatim.

Once the client enters the subscribed state it is not supposed to issue any other commands, except for additional [`SUBSCRIBE`](/commands/subscribe/), [`SSUBSCRIBE`](/commands/ssubscribe/), `PSUBSCRIBE`, [`UNSUBSCRIBE`](/commands/unsubscribe/), [`SUNSUBSCRIBE`](/commands/sunsubscribe/), [`PUNSUBSCRIBE`](/commands/punsubscribe/), [`PING`](/commands/ping/), [`RESET`](/commands/reset/) and [`QUIT`](/commands/quit/) commands.
However, if RESP3 is used (see [`HELLO`](/commands/hello/)) it is possible for a client to issue any commands while in subscribed state.

Note that [`RESET`](/commands/reset/) can be called to exit subscribed state.

For more information, see [Pub/sub](/topics/pubsub/).

## Reply

When successful, this command doesn't return anything. Instead, for each pattern, one message with the first element being the string `psubscribe` is pushed as a confirmation that the command succeeded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/psubscribe.md">valkey-doc/commands/psubscribe.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/psubscribe.json">valkey/src/commands/psubscribe.json</a>.</p>
