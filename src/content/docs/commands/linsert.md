---
title: LINSERT
slug: commands/linsert
description: Inserts an element before or after another element in a list.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/linsert.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>List</li><li>Complexity: O(N) where N is the number of elements to traverse before seeing the value pivot. This means that inserting somewhere on the left end on the list (head) can be considered O(1) and inserting somewhere on the right end (tail) is O(N).</li><li>ACL: @list @slow @write</li></ul>

<div class="syntax"><b>LINSERT</b> key &lt;BEFORE | AFTER&gt; pivot element</div>


Inserts `element` in the list stored at `key` either before or after the reference
value `pivot`.

When `key` does not exist, it is considered an empty list and no operation is
performed.

An error is returned when `key` exists but does not hold a list value.

## Reply

One of the following:

* Integer: the list length after a successful insert operation.
* Integer: `0` when the key doesn't exist.
* Integer: `-1` when the pivot wasn't found.

## Examples

```
127.0.0.1:6379> RPUSH mylist "Hello"
(integer) 1
127.0.0.1:6379> RPUSH mylist "World"
(integer) 2
127.0.0.1:6379> LINSERT mylist BEFORE "World" "There"
(integer) 3
127.0.0.1:6379> LRANGE mylist 0 -1
1) "Hello"
2) "There"
3) "World"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/linsert.md">valkey-doc/commands/linsert.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/linsert.json">valkey/src/commands/linsert.json</a>.</p>
