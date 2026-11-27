---
title: SDIFFSTORE
slug: commands/sdiffstore
description: Stores the difference of multiple sets in a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/sdiffstore.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Set</li><li>Complexity: O(N) where N is the total number of elements in all given sets.</li><li>ACL: @set @slow @write</li></ul>

<div class="syntax"><b>SDIFFSTORE</b> destination key [key ...]</div>


This command is equal to `SDIFF`, but instead of returning the resulting set, it
is stored in `destination`.

If `destination` already exists, it is overwritten.

## Reply

Integer: the number of elements in the resulting set.

## Examples

```
127.0.0.1:6379> SADD key1 "a"
(integer) 1
127.0.0.1:6379> SADD key1 "b"
(integer) 1
127.0.0.1:6379> SADD key1 "c"
(integer) 1
127.0.0.1:6379> SADD key2 "c"
(integer) 1
127.0.0.1:6379> SADD key2 "d"
(integer) 1
127.0.0.1:6379> SADD key2 "e"
(integer) 1
127.0.0.1:6379> SDIFFSTORE key key1 key2
(integer) 2
127.0.0.1:6379> SMEMBERS key
1) "a"
2) "b"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/sdiffstore.md">valkey-doc/commands/sdiffstore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sdiffstore.json">valkey/src/commands/sdiffstore.json</a>.</p>
