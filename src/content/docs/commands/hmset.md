---
title: HMSET
slug: commands/hmset
description: Sets the values of multiple fields.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hmset.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the number of fields being set.</li><li>ACL: @fast @hash @write</li></ul>

<div class="syntax"><b>HMSET</b> key field value [field value ...]</div>


Sets the specified fields to their respective values in the hash stored at
`key`.
This command overwrites any specified fields already existing in the hash.
If `key` does not exist, a new key holding a hash is created.

## Alternative

`HSET` with multiple field-value pairs.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> HMSET myhash field1 "Hello" field2 "World"
OK
127.0.0.1:6379> HGET myhash field1
"Hello"
127.0.0.1:6379> HGET myhash field2
"World"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hmset.md">valkey-doc/commands/hmset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hmset.json">valkey/src/commands/hmset.json</a>.</p>
