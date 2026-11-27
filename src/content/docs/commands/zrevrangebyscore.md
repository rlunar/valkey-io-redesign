---
title: ZREVRANGEBYSCORE
slug: commands/zrevrangebyscore
description: Returns members in a sorted set within a range of scores in reverse order.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zrevrangebyscore.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>Sorted Set</li><li>Complexity: O(log(N)+M) with N being the number of elements in the sorted set and M the number of elements being returned. If M is constant (e.g. always asking for the first 10 elements with LIMIT), you can consider it O(log(N)).</li><li>ACL: @read @slow @sortedset</li></ul>

<div class="syntax"><b>ZREVRANGEBYSCORE</b> key max min [WITHSCORES] [XX] [LIMIT offset count]</div>


Returns all the elements in the sorted set at `key` with a score between `max`
and `min` (including elements with score equal to `max` or `min`).
In contrary to the default ordering of sorted sets, for this command the
elements are considered to be ordered from high to low scores.

The elements having the same score are returned in reverse lexicographical
order.

Apart from the reversed ordering, `ZREVRANGEBYSCORE` is similar to
`ZRANGEBYSCORE`.

## Alternative

`ZRANGE` with the `REV` and `BYSCORE` arguments.

## Reply

* Array of the members and, optionally, their scores in the specified score range.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZADD myzset 3 "three"
(integer) 1
127.0.0.1:6379> ZREVRANGEBYSCORE myzset +inf -inf
1) "three"
2) "two"
3) "one"
127.0.0.1:6379> ZREVRANGEBYSCORE myzset 2 1
1) "two"
2) "one"
127.0.0.1:6379> ZREVRANGEBYSCORE myzset 2 (1
1) "two"
127.0.0.1:6379> ZREVRANGEBYSCORE myzset (2 (1
(empty array)
```

## History

| Version | Change |
|---|---|
| 2.1.6 | `min` and `max` can be exclusive. |
| 9.2.0 | Added the `XX` option. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zrevrangebyscore.md">valkey-doc/commands/zrevrangebyscore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zrevrangebyscore.json">valkey/src/commands/zrevrangebyscore.json</a>.</p>
