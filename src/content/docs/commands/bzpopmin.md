---
title: BZPOPMIN
slug: commands/bzpopmin
description: Removes and returns the member with the lowest score from one or more sorted sets. Blocks until a member is available otherwise. Deletes the sorted set if the last element was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bzpopmin.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Sorted Set</li><li>Complexity: O(log(N)) with N being the number of elements in the sorted set.</li><li>ACL: @blocking @fast @sortedset @write</li></ul>

<div class="syntax"><b>BZPOPMIN</b> key [key ...] timeout</div>


`BZPOPMIN` is the blocking variant of the sorted set `ZPOPMIN` primitive.

It is the blocking version because it blocks the connection when there are no
members to pop from any of the given sorted sets.
A member with the lowest score is popped from first sorted set that is
non-empty, with the given keys being checked in the order that they are given.

The `timeout` argument is interpreted as a double value specifying the maximum
number of seconds to block. A timeout of zero can be used to block indefinitely.

See the [BLPOP documentation][cl] for the exact semantics, since `BZPOPMIN` is
identical to `BLPOP` with the only difference being the data structure being
popped from.

[cl]: /commands/blpop/

## Reply

One of the following:

* Null: when no element could be popped and the _timeout_ expired.
* Array: the keyname, popped member, and its score.

## Examples

```
127.0.0.1:6379> DEL zset1 zset2
(integer) 0
127.0.0.1:6379> ZADD zset1 0 a 1 b 2 c
(integer) 3
127.0.0.1:6379> BZPOPMIN zset1 zset2 0
1) "zset1"
2) "a"
3) "0"
```

## History

| Version | Change |
|---|---|
| 6.0.0 | `timeout` is interpreted as a double instead of an integer. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bzpopmin.md">valkey-doc/commands/bzpopmin.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/bzpopmin.json">valkey/src/commands/bzpopmin.json</a>.</p>
