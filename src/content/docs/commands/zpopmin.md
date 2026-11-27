---
title: ZPOPMIN
slug: commands/zpopmin
description: Returns the lowest-scoring members from a sorted set after removing them. Deletes the sorted set if the last member was popped.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Sorted set</li><li>Complexity: O(log(N)*M) with N being the number of elements in the sorted set, and M being the number of elements popped.</li><li>ACL: @fast @sortedset @write</li></ul>

<div class="syntax"><b>ZPOPMIN</b> key [count]</div>


Removes and returns up to `count` members with the lowest scores in the sorted
set stored at `key`.

When left unspecified, the default value for `count` is 1. Specifying a `count`
value that is higher than the sorted set's cardinality will not produce an
error. When returning multiple elements, the one with the lowest score will
be the first, followed by the elements with greater scores.

## Reply

* Array of popped elements and scores.

## Examples

```
127.0.0.1:6379> ZADD myzset 1 "one"
(integer) 1
127.0.0.1:6379> ZADD myzset 2 "two"
(integer) 1
127.0.0.1:6379> ZADD myzset 3 "three"
(integer) 1
127.0.0.1:6379> ZPOPMIN myzset
1) "one"
2) "1"
```

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zpopmin.md">valkey-doc/commands/zpopmin.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
