---
title: SUBSCRIBE
slug: commands/subscribe
description: Listens for messages published to channels.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/subscribe.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Pub/Sub</li><li>Complexity: O(N) where N is the number of channels to subscribe to.</li><li>ACL: @pubsub @slow</li></ul>

<div class="syntax"><b>SUBSCRIBE</b> channel [channel ...]</div>


Subscribes the client to the specified channels.

Once the client enters the subscribed state it is not supposed to issue any
other commands, except for additional `SUBSCRIBE`, [`SSUBSCRIBE`](/commands/ssubscribe/), [`PSUBSCRIBE`](/commands/psubscribe/), [`UNSUBSCRIBE`](/commands/unsubscribe/), [`SUNSUBSCRIBE`](/commands/sunsubscribe/), 
[`PUNSUBSCRIBE`](/commands/punsubscribe/), [`PING`](/commands/ping/), [`RESET`](/commands/reset/) and [`QUIT`](/commands/quit/) commands.
However, if RESP3 is used (see [`HELLO`](/commands/hello/)) it is possible for a client to issue any commands while in subscribed state.

Note that [`RESET`](/commands/reset/) can be called to exit subscribed state.

For more information, see [Pub/sub](/topics/pubsub/).

## Reply

When successful, this command doesn't return anything. Instead, for each channel, one message with the first element being the string `subscribe` is pushed as a confirmation that the command succeeded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/subscribe.md">valkey-doc/commands/subscribe.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/subscribe.json">valkey/src/commands/subscribe.json</a>.</p>
