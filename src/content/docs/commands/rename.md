---
title: RENAME
slug: commands/rename
description: Renames a key and overwrites the destination.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/rename.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @keyspace @slow @write</li></ul>

<div class="syntax"><b>RENAME</b> key newkey</div>


Renames `key` to `newkey`.
It returns an error when `key` does not exist.

If `newkey` already exists, it is overwritten. By default, Valkey uses implicit lazy freeing (similar to `UNLINK`), so large values are released asynchronously. If lazy freeing is disabled and synchronous deletion is configured, overwriting a key with a very large value may cause high latency.

In Cluster mode, both `key` and `newkey` must be in the same **hash slot**, meaning that in practice only keys that have the same hash tag can be reliably renamed in cluster.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> RENAME mykey myotherkey
OK
127.0.0.1:6379> GET myotherkey
"Hello"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/rename.md">valkey-doc/commands/rename.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/rename.json">valkey/src/commands/rename.json</a>.</p>
