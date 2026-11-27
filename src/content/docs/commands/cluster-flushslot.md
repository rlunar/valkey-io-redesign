---
title: CLUSTER FLUSHSLOT
slug: commands/cluster-flushslot
description: Removes all keys from the target slot.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=FLUSHSLOT">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the number of keys in the target slot</li><li>ACL: @admin @dangerous @keyspace @slow @write</li></ul>

<div class="syntax"><b>CLUSTER FLUSHSLOT</b> slot [ASYNC | SYNC]</div>


Removes all keys from the target slot.

## Arguments

| Argument | Type |
|---|---|
| `slot` | integer |
| `flush-type` | oneof, optional |
| &nbsp;&nbsp;`ASYNC` | pure-token |
| &nbsp;&nbsp;`SYNC` | pure-token |

## Reply

- `OK`

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-flushslot.json">valkey/src/commands/cluster-flushslot.json</a>.</p>
