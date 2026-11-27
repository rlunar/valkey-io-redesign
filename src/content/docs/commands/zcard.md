---
title: ZCARD
slug: commands/zcard
description: Returns the number of members in a sorted set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zcard.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Sorted Set</li><li>Complexity: O(1)</li><li>ACL: @fast @read @sortedset</li></ul>

<div class="syntax"><b>ZCARD</b> key</div>


Returns the sorted set cardinality (number of elements) of the sorted set stored
at `key`.

## Reply

Integer: the cardinality (number of members) of the sorted set, or 0 if the key doesn't exist.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZCARD myzset
(integer) 2
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zcard.md">valkey-doc/commands/zcard.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zcard.json">valkey/src/commands/zcard.json</a>.</p>
