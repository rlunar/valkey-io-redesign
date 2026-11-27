---
title: ZREVRANK
slug: commands/zrevrank
description: Returns the index of a member in a sorted set ordered by descending scores.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zrevrank.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Sorted Set</li><li>Complexity: O(log(N))</li><li>ACL: @fast @read @sortedset</li></ul>

<div class="syntax"><b>ZREVRANK</b> key member [WITHSCORE]</div>


Returns the rank of `member` in the sorted set stored at `key`, with the scores
ordered from high to low.
The rank (or index) is 0-based, which means that the member with the highest
score has rank `0`.

The optional `WITHSCORE` argument supplements the command's reply with the score of the element returned.

Use `ZRANK` to get the rank of an element with the scores ordered from low to
high.

## Reply

One of the following:

* Null: if the key does not exist or the member does not exist in the sorted set.
* Integer: The rank of the member when _WITHSCORE_ is not used.
* Array: The rank and score of the member when _WITHSCORE_ is used.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZADD myzset 3 "three"
(integer) 1
127.0.0.1:6379> ZREVRANK myzset "one"
(integer) 2
127.0.0.1:6379> ZREVRANK myzset "four"
(nil)
127.0.0.1:6379> ZREVRANK myzset "three" WITHSCORE
1) (integer) 0
2) "3"
127.0.0.1:6379> ZREVRANK myzset "four" WITHSCORE
(nil)
```

## History

| Version | Change |
|---|---|
| 7.2.0 | Added the optional `WITHSCORE` argument. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zrevrank.md">valkey-doc/commands/zrevrank.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zrevrank.json">valkey/src/commands/zrevrank.json</a>.</p>
