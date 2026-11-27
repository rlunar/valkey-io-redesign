---
title: ZMSCORE
slug: commands/zmscore
description: Returns the score of one or more members in a sorted set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zmscore.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Sorted Set</li><li>Complexity: O(N) where N is the number of members being requested.</li><li>ACL: @fast @read @sortedset</li></ul>

<div class="syntax"><b>ZMSCORE</b> key member [member ...]</div>


Returns the scores associated with the specified `members` in the sorted set stored at `key`.

For every `member` that does not exist in the sorted set, a `nil` value is returned.

## Reply

One of the following:

* Null: if the member does not exist in the sorted set.
* Array of double _member_ scores as double-precision floating point numbers.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZMSCORE myzset "one" "two" "nofield"
1) "1"
2) "2"
3) (nil)
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zmscore.md">valkey-doc/commands/zmscore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zmscore.json">valkey/src/commands/zmscore.json</a>.</p>
