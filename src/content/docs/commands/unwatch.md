---
title: UNWATCH
slug: commands/unwatch
description: Forgets about watched keys of a transaction.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/unwatch.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>Transactions</li><li>Complexity: O(1)</li><li>ACL: @fast @transaction</li></ul>

<div class="syntax"><b>UNWATCH</b></div>


Flushes all the previously watched keys for a [transaction][tt].

[tt]: /topics/transactions/

If you call `EXEC` or `DISCARD`, there's no need to manually call `UNWATCH`.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/unwatch.md">valkey-doc/commands/unwatch.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/unwatch.json">valkey/src/commands/unwatch.json</a>.</p>
