---
title: HDEL
slug: commands/hdel
description: Deletes one or more fields and their values from a hash. Deletes the hash if no fields remain.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hdel.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the number of fields to be removed.</li><li>ACL: @fast @hash @write</li></ul>

<div class="syntax"><b>HDEL</b> key field [field ...]</div>


Removes the specified fields from the hash stored at `key`.
Specified fields that do not exist within this hash are ignored.
If `key` does not exist, it is treated as an empty hash and this command returns
`0`.

## Reply

Integer: the number of fields that were removed from the hash, excluding any specified but non-existing fields.

## Examples

```
127.0.0.1:6379> HSET myhash field1 "foo"
(integer) 1
127.0.0.1:6379> HDEL myhash field1
(integer) 1
127.0.0.1:6379> HDEL myhash field2
(integer) 0
```

## History

| Version | Change |
|---|---|
| 2.4.0 | Accepts multiple `field` arguments. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hdel.md">valkey-doc/commands/hdel.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hdel.json">valkey/src/commands/hdel.json</a>.</p>
