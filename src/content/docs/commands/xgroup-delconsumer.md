---
title: XGROUP DELCONSUMER
slug: commands/xgroup-delconsumer
description: Deletes a consumer from a consumer group.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Stream</li><li>Complexity: O(1)</li><li>ACL: @slow @stream @write</li></ul>

<div class="syntax"><b>XGROUP DELCONSUMER</b> key group consumer</div>


The `XGROUP DELCONSUMER` command deletes a consumer from the consumer group.

Sometimes it may be useful to remove old consumers since they are no longer used.

Note, however, that any pending messages that the consumer had will become unclaimable after it was deleted.
It is strongly recommended, therefore, that any pending messages are claimed or acknowledged prior to deleting the consumer from the group.

## Reply

Integer: the number of pending messages the consumer had before it was deleted.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/xgroup-delconsumer.md">valkey-doc/commands/xgroup-delconsumer.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
