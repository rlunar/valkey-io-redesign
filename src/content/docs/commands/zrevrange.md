---
title: ZREVRANGE
slug: commands/zrevrange
description: Returns members in a sorted set within a range of indexes in reverse order.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zrevrange.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Sorted Set</li><li>Complexity: O(log(N)+M) with N being the number of elements in the sorted set and M the number of elements returned.</li><li>ACL: @read @slow @sortedset</li></ul>

<div class="syntax"><b>ZREVRANGE</b> key start stop [WITHSCORES] [XX]</div>


Returns the specified range of elements in the sorted set stored at `key`.
The elements are considered to be ordered from the highest to the lowest score.
Descending lexicographical order is used for elements with equal score.

Apart from the reversed ordering, `ZREVRANGE` is similar to `ZRANGE`.

## Alternative

`ZRANGE` with the `REV` argument.

## Reply

* Array of the members in the specified range, optionally with their scores if _WITHSCORE_ was used.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZADD myzset 3 "three"
(integer) 1
127.0.0.1:6379> ZREVRANGE myzset 0 -1
1) "three"
2) "two"
3) "one"
127.0.0.1:6379> ZREVRANGE myzset 2 3
1) "one"
127.0.0.1:6379> ZREVRANGE myzset -2 -1
1) "two"
2) "one"
```

## History

| Version | Change |
|---|---|
| 9.2.0 | Added the `XX` option. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zrevrange.md">valkey-doc/commands/zrevrange.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zrevrange.json">valkey/src/commands/zrevrange.json</a>.</p>
