---
title: ZINCRBY
slug: commands/zincrby
description: Increments the score of a member in a sorted set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zincrby.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Sorted Set</li><li>Complexity: O(log(N)) where N is the number of elements in the sorted set.</li><li>ACL: @fast @sortedset @write</li></ul>

<div class="syntax"><b>ZINCRBY</b> key increment member</div>


Increments the score of `member` in the sorted set stored at `key` by
`increment`.
If `member` does not exist in the sorted set, it is added with `increment` as
its score (as if its previous score was `0.0`).
If `key` does not exist, a new sorted set with the specified `member` as its
sole member is created.

An error is returned when `key` exists but does not hold a sorted set.

The `score` value should be the string representation of a numeric value, and
accepts double precision floating point numbers.
It is possible to provide a negative value to decrement the score.

## Reply

Double: the new score of _member_.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZINCRBY myzset 2 "one"
"3"
127.0.0.1:6379> ZRANGE myzset 0 -1 WITHSCORES
1) "two"
2) "2"
3) "one"
4) "3"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zincrby.md">valkey-doc/commands/zincrby.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zincrby.json">valkey/src/commands/zincrby.json</a>.</p>
