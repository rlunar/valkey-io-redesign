---
title: MULTI
slug: commands/multi
description: Starts a transaction.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/multi.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Transactions</li><li>Complexity: O(1)</li><li>ACL: @fast @transaction</li></ul>

<div class="syntax"><b>MULTI</b></div>


Marks the start of a [transaction][tt] block.
Subsequent commands will be queued for atomic execution using `EXEC`.

[tt]: /topics/transactions/

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/multi.md">valkey-doc/commands/multi.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/multi.json">valkey/src/commands/multi.json</a>.</p>
