---
title: WATCH
slug: commands/watch
description: Monitors changes to keys to determine the execution of a transaction.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/watch.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>Transactions</li><li>Complexity: O(1) for every key.</li><li>ACL: @fast @transaction</li></ul>

<div class="syntax"><b>WATCH</b> key [key ...]</div>


Marks the given keys to be watched for conditional execution of a
[transaction][tt].

[tt]: /topics/transactions/

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/watch.md">valkey-doc/commands/watch.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/watch.json">valkey/src/commands/watch.json</a>.</p>
