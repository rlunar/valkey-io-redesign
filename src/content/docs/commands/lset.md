---
title: LSET
slug: commands/lset
description: Sets the value of an element in a list by its index.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/lset.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>List</li><li>Complexity: O(N) where N is the length of the list. Setting either the first or the last element of the list is O(1).</li><li>ACL: @list @slow @write</li></ul>

<div class="syntax"><b>LSET</b> key index element</div>


Sets the list element at `index` to `element`.
For more information on the `index` argument, see [`LINDEX`](/commands/lindex/).

An error is returned for out of range indexes.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> RPUSH mylist "one"
(integer) 1
127.0.0.1:6379> RPUSH mylist "two"
(integer) 2
127.0.0.1:6379> RPUSH mylist "three"
(integer) 3
127.0.0.1:6379> LSET mylist 0 "four"
OK
127.0.0.1:6379> LSET mylist -2 "five"
OK
127.0.0.1:6379> LRANGE mylist 0 -1
1) "four"
2) "five"
3) "three"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/lset.md">valkey-doc/commands/lset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/lset.json">valkey/src/commands/lset.json</a>.</p>
