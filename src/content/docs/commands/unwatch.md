---
title: UNWATCH
slug: commands/unwatch
description: Forgets about watched keys of a transaction.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>Transactions</li><li>Complexity: O(1)</li><li>ACL: @fast @transaction</li></ul>

<div class="syntax"><b>UNWATCH</b></div>


Flushes all the previously watched keys for a [transaction][tt].

[tt]: /topics/transactions/

If you call `EXEC` or `DISCARD`, there's no need to manually call `UNWATCH`.

## Reply

`OK`.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/unwatch.md">valkey-doc/commands/unwatch.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
