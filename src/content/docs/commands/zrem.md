---
title: ZREM
slug: commands/zrem
description: Removes one or more members from a sorted set. Deletes the sorted set if all members were removed.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zrem.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Sorted Set</li><li>Complexity: O(M*log(N)) with N being the number of elements in the sorted set and M the number of elements to be removed.</li><li>ACL: @fast @sortedset @write</li></ul>

<div class="syntax"><b>ZREM</b> key member [member ...]</div>


Removes the specified members from the sorted set stored at `key`.
Non existing members are ignored.

An error is returned when `key` exists and does not hold a sorted set.

## Reply

Integer: the number of members removed from the sorted set, not including non-existing members.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZADD myzset 3 "three"
(integer) 1
127.0.0.1:6379> ZREM myzset "two"
(integer) 1
127.0.0.1:6379> ZRANGE myzset 0 -1 WITHSCORES
1) "one"
2) "1"
3) "three"
4) "3"
```

## History

| Version | Change |
|---|---|
| 2.4.0 | Accepts multiple elements. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zrem.md">valkey-doc/commands/zrem.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zrem.json">valkey/src/commands/zrem.json</a>.</p>
