---
title: ZREMRANGEBYSCORE
slug: commands/zremrangebyscore
description: Removes members in a sorted set within a range of scores. Deletes the sorted set if all members were removed.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zremrangebyscore.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Sorted Set</li><li>Complexity: O(log(N)+M) with N being the number of elements in the sorted set and M the number of elements removed by the operation.</li><li>ACL: @slow @sortedset @write</li></ul>

<div class="syntax"><b>ZREMRANGEBYSCORE</b> key min max</div>


Removes all elements in the sorted set stored at `key` with a score between
`min` and `max` (inclusive).

## Reply

Integer: the number of members removed.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZADD myzset 3 "three"
(integer) 1
127.0.0.1:6379> ZREMRANGEBYSCORE myzset -inf (2
(integer) 1
127.0.0.1:6379> ZRANGE myzset 0 -1 WITHSCORES
1) "two"
2) "2"
3) "three"
4) "3"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zremrangebyscore.md">valkey-doc/commands/zremrangebyscore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zremrangebyscore.json">valkey/src/commands/zremrangebyscore.json</a>.</p>
