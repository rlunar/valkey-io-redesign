---
title: BITFIELD_RO
slug: commands/bitfield_ro
description: Performs arbitrary read-only bitfield integer operations on strings.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 6.0.0</li><li>Bitmap</li><li>Complexity: O(1) for each subcommand specified</li><li>ACL: @bitmap @fast @read</li></ul>

<div class="syntax"><b>BITFIELD_RO</b> key [GET encoding offset [GET ...]]</div>


Read-only variant of the [`BITFIELD`](/commands/bitfield/) command.
It is similar to the original `BITFIELD` but only accepts `GET` subcommand and can safely be used in read-only replicas.

Since the original `BITFIELD` has `SET` and `INCRBY` options, it is technically flagged as a writing command in the Valkey command table.
For this reason, read-only replicas in a Valkey Cluster will redirect it to the master instance even if the connection is in read-only mode (see the [`READONLY`](/commands/readonly/) command of Valkey Cluster).

See original `BITFIELD` for more details.

```
BITFIELD_RO hello GET i8 16
```

## Reply

Array: each entry being the corresponding result of the sub-command given at the same position.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bitfield_ro.md">valkey-doc/commands/bitfield_ro.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
