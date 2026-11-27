---
title: ZDIFFSTORE
slug: commands/zdiffstore
description: Stores the difference of multiple sorted sets in a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zdiffstore.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Sorted Set</li><li>Complexity: O(L + (N-K)log(N)) worst case where L is the total number of elements in all the sets, N is the size of the first set, and K is the size of the result set.</li><li>ACL: @slow @sortedset @write</li></ul>

<div class="syntax"><b>ZDIFFSTORE</b> destination numkeys key [key ...]</div>


Computes the difference between the first and all successive input sorted sets
and stores the result in `destination`. The total number of input keys is
specified by `numkeys`.

Keys that do not exist are considered to be empty sets.

If `destination` already exists, it is overwritten.

## Reply

Integer: the number of members in the resulting sorted set at _destination_.

## Examples

```
127.0.0.1:6379> ZADD zset1 1 "one"
(integer) 1
127.0.0.1:6379> ZADD zset1 2 "two"
(integer) 1
127.0.0.1:6379> ZADD zset1 3 "three"
(integer) 1
127.0.0.1:6379> ZADD zset2 1 "one"
(integer) 1
127.0.0.1:6379> ZADD zset2 2 "two"
(integer) 1
127.0.0.1:6379> ZDIFFSTORE out 2 zset1 zset2
(integer) 1
127.0.0.1:6379> ZRANGE out 0 -1 WITHSCORES
1) "three"
2) "3"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zdiffstore.md">valkey-doc/commands/zdiffstore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zdiffstore.json">valkey/src/commands/zdiffstore.json</a>.</p>
