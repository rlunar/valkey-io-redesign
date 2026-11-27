---
title: ZREMRANGEBYRANK
slug: commands/zremrangebyrank
description: Removes members in a sorted set within a range of indexes. Deletes the sorted set if all members were removed.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zremrangebyrank.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Sorted Set</li><li>Complexity: O(log(N)+M) with N being the number of elements in the sorted set and M the number of elements removed by the operation.</li><li>ACL: @slow @sortedset @write</li></ul>

<div class="syntax"><b>ZREMRANGEBYRANK</b> key start stop</div>


Removes all elements in the sorted set stored at `key` with rank between `start`
and `stop`.
Both `start` and `stop` are `0` -based indexes with `0` being the element with
the lowest score.
These indexes can be negative numbers, where they indicate offsets starting at
the element with the highest score.
For example: `-1` is the element with the highest score, `-2` the element with
the second highest score and so forth.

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
127.0.0.1:6379> ZREMRANGEBYRANK myzset 0 1
(integer) 2
127.0.0.1:6379> ZRANGE myzset 0 -1 WITHSCORES
1) "three"
2) "3"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zremrangebyrank.md">valkey-doc/commands/zremrangebyrank.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zremrangebyrank.json">valkey/src/commands/zremrangebyrank.json</a>.</p>
