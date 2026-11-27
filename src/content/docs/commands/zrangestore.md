---
title: ZRANGESTORE
slug: commands/zrangestore
description: Stores a range of members from sorted set in a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zrangestore.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Sorted Set</li><li>Complexity: O(log(N)+M) with N being the number of elements in the sorted set and M the number of elements stored into the destination key.</li><li>ACL: @slow @sortedset @write</li></ul>

<div class="syntax"><b>ZRANGESTORE</b> dst src min max [BYSCORE | BYLEX] [REV] [LIMIT offset count]</div>


This command is like `ZRANGE`, but stores the result in the `<dst>` destination key.

## Reply

Integer: the number of elements in the resulting sorted set.

## Examples

```
127.0.0.1:6379> ZADD srczset 1 "one" 2 "two" 3 "three" 4 "four"
(integer) 4
127.0.0.1:6379> ZRANGESTORE dstzset srczset 2 -1
(integer) 2
127.0.0.1:6379> ZRANGE dstzset 0 -1
1) "three"
2) "four"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zrangestore.md">valkey-doc/commands/zrangestore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zrangestore.json">valkey/src/commands/zrangestore.json</a>.</p>
