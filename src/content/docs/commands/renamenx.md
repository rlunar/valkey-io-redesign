---
title: RENAMENX
slug: commands/renamenx
description: Renames a key only when the target key name doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/renamenx.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @write</li></ul>

<div class="syntax"><b>RENAMENX</b> key newkey</div>


Renames `key` to `newkey` if `newkey` does not yet exist.
It returns an error when `key` does not exist.

In Cluster mode, both `key` and `newkey` must be in the same **hash slot**, meaning that in practice only keys that have the same hash tag can be reliably renamed in cluster.

## Reply

One of the following:

* Integer: `1` if `key` was renamed to `newkey`.
* Integer: `0` if `newkey` already exists.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> SET myotherkey "World"
OK
127.0.0.1:6379> RENAMENX mykey myotherkey
(integer) 0
127.0.0.1:6379> GET myotherkey
"World"
```

## History

| Version | Change |
|---|---|
| 3.2.0 | The command no longer returns an error when source and destination names are the same. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/renamenx.md">valkey-doc/commands/renamenx.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/renamenx.json">valkey/src/commands/renamenx.json</a>.</p>
