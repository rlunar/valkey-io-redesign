---
title: SWAPDB
slug: commands/swapdb
description: Swaps two databases.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/swapdb.md
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Server</li><li>Complexity: O(N) where N is the count of clients watching or blocking on keys from both databases.</li><li>ACL: @dangerous @fast @keyspace @write</li></ul>

<div class="syntax"><b>SWAPDB</b> index1 index2</div>


This command swaps two Valkey databases, so that immediately all the
clients connected to a given database will see the data of the other database, and
the other way around. 

**Note:** `SWAPDB` is **disabled in cluster mode** to prevent shard inconsistencies,
as swapping databases on one shard while leaving others unchanged could lead to
data inconsistencies.

The caller must have ACL permission to access **both** of the databases being
swapped. See [database permissions](/topics/acl/#database-permissions).

## Reply

`OK`.

## Examples

```
SWAPDB 0 1
```

This will swap database 0 with database 1. All the clients connected with database 0 will immediately see the new data, exactly like all the clients connected with database 1 will see the data that was formerly of database 0.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/swapdb.md">valkey-doc/commands/swapdb.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/swapdb.json">valkey/src/commands/swapdb.json</a>.</p>
