---
title: ZDIFF
slug: commands/zdiff
description: Returns the difference between multiple sorted sets.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zdiff.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Sorted Set</li><li>Complexity: O(L + (N-K)log(N)) worst case where L is the total number of elements in all the sets, N is the size of the first set, and K is the size of the result set.</li><li>ACL: @read @slow @sortedset</li></ul>

<div class="syntax"><b>ZDIFF</b> numkeys key [key ...] [WITHSCORES]</div>


This command is similar to `ZDIFFSTORE`, but instead of storing the resulting
sorted set, it is returned to the client.

## Reply

* Array: the result of the difference including, optionally, scores when the _WITHSCORES_ option is used.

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
127.0.0.1:6379> ZDIFF 2 zset1 zset2
1) "three"
127.0.0.1:6379> ZDIFF 2 zset1 zset2 WITHSCORES
1) "three"
2) "3"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zdiff.md">valkey-doc/commands/zdiff.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zdiff.json">valkey/src/commands/zdiff.json</a>.</p>
