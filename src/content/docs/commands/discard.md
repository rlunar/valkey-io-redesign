---
title: DISCARD
slug: commands/discard
description: Discards a transaction.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/discard.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Transactions</li><li>Complexity: O(N), when N is the number of queued commands</li><li>ACL: @fast @transaction</li></ul>

<div class="syntax"><b>DISCARD</b></div>


Flushes all previously queued commands in a [transaction][tt] and restores the
connection state to normal.

[tt]: /topics/transactions/

If `WATCH` was used, `DISCARD` unwatches all keys watched by the connection.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/discard.md">valkey-doc/commands/discard.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/discard.json">valkey/src/commands/discard.json</a>.</p>
