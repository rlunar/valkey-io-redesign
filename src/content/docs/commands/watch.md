---
title: WATCH
slug: commands/watch
description: Monitors changes to keys to determine the execution of a transaction.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>Transactions</li><li>Complexity: O(1) for every key.</li><li>ACL: @fast @transaction</li></ul>

<div class="syntax"><b>WATCH</b> key [key ...]</div>


Marks the given keys to be watched for conditional execution of a
[transaction][tt].

[tt]: /topics/transactions/

## Reply

`OK`.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/watch.md">valkey-doc/commands/watch.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
