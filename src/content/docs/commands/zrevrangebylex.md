---
title: ZREVRANGEBYLEX
slug: commands/zrevrangebylex
description: Returns members in a sorted set within a lexicographical range in reverse order.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zrevrangebylex.md
---
<ul class="meta-strip"><li>Since 2.8.9</li><li>Sorted Set</li><li>Complexity: O(log(N)+M) with N being the number of elements in the sorted set and M the number of elements being returned. If M is constant (e.g. always asking for the first 10 elements with LIMIT), you can consider it O(log(N)).</li><li>ACL: @read @slow @sortedset</li></ul>

<div class="syntax"><b>ZREVRANGEBYLEX</b> key max min [LIMIT offset count] [XX]</div>


When all the elements in a sorted set are inserted with the same score, in order to force lexicographical ordering, this command returns all the elements in the sorted set at `key` with a value between `max` and `min`.

Apart from the reversed ordering, `ZREVRANGEBYLEX` is similar to `ZRANGEBYLEX`.

## Alternative

`ZRANGE` with the `REV` and `BYLEX` arguments.

## Reply

Array of the members in the specified score range.

## Examples

```
127.0.0.1:6379> ZADD myzset 0 a 0 b 0 c 0 d 0 e 0 f 0 g
(integer) 7
127.0.0.1:6379> ZREVRANGEBYLEX myzset [c -
1) "c"
2) "b"
3) "a"
127.0.0.1:6379> ZREVRANGEBYLEX myzset (c -
1) "b"
2) "a"
127.0.0.1:6379> ZREVRANGEBYLEX myzset (g [aaa
1) "f"
2) "e"
3) "d"
4) "c"
5) "b"
```

## History

| Version | Change |
|---|---|
| 9.2.0 | Added the `XX` option. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zrevrangebylex.md">valkey-doc/commands/zrevrangebylex.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zrevrangebylex.json">valkey/src/commands/zrevrangebylex.json</a>.</p>
