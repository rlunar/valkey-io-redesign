---
title: ZSCORE
slug: commands/zscore
description: Returns the score of a member in a sorted set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zscore.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Sorted Set</li><li>Complexity: O(1)</li><li>ACL: @fast @read @sortedset</li></ul>

<div class="syntax"><b>ZSCORE</b> key member</div>


Returns the score of `member` in the sorted set at `key`.

If `member` does not exist in the sorted set, or `key` does not exist, `nil` is
returned.

## Reply

One of the following:

* Double: the score of the member (a double-precision floating point number).
* Null: if _member_ does not exist in the sorted set, or the key does not exist.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZSCORE myzset "one"
"1"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zscore.md">valkey-doc/commands/zscore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zscore.json">valkey/src/commands/zscore.json</a>.</p>
