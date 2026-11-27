---
title: HMGET
slug: commands/hmget
description: Returns the values of all fields in a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hmget.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the number of fields being requested.</li><li>ACL: @fast @hash @read</li></ul>

<div class="syntax"><b>HMGET</b> key field [field ...]</div>


Returns the values associated with the specified `fields` in the hash stored at
`key`.

For every `field` that does not exist in the hash, a `nil` value is returned.
Because non-existing keys are treated as empty hashes, running `HMGET` against
a non-existing `key` will return a list of `nil` values.

```
127.0.0.1:6379> HSET myhash field1 "Hello"
(integer) 1
127.0.0.1:6379> HSET myhash field2 "World"
(integer) 1
127.0.0.1:6379> HMGET myhash field1 field2 nofield
1) "Hello"
2) "World"
3) (nil)
```

## Reply

Array of values associated with the given fields, in the same order as they are requested.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hmget.md">valkey-doc/commands/hmget.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hmget.json">valkey/src/commands/hmget.json</a>.</p>
