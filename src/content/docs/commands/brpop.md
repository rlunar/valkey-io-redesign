---
title: BRPOP
slug: commands/brpop
description: Removes and returns the last element in a list. Blocks until an element is available otherwise. Deletes the list if the last element was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/brpop.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>List</li><li>Complexity: O(N) where N is the number of provided keys.</li><li>ACL: @blocking @list @slow @write</li></ul>

<div class="syntax"><b>BRPOP</b> key [key ...] timeout</div>


`BRPOP` is a blocking list pop primitive.
It is the blocking version of [`RPOP`](/commands/rpop/) because it blocks the connection when there
are no elements to pop from any of the given lists.
An element is popped from the tail of the first list that is non-empty, with the
given keys being checked in the order that they are given.

See the [BLPOP documentation][cb] for the exact semantics, since `BRPOP` is
identical to `BLPOP` with the only difference being that it pops elements from
the tail of a list instead of popping from the head.

[cb]: /commands/blpop/

## Reply

One of the following:

* Null: no element could be popped and the timeout expired.
* Array: the key from which the element was popped and the value of the popped element

## Examples

```
127.0.0.1:6379> DEL list1 list2
(integer) 0
127.0.0.1:6379> RPUSH list1 a b c
(integer) 3
127.0.0.1:6379> BRPOP list1 list2 0
1) "list1"
2) "c"
```

## History

| Version | Change |
|---|---|
| 6.0.0 | `timeout` is interpreted as a double instead of an integer. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/brpop.md">valkey-doc/commands/brpop.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/brpop.json">valkey/src/commands/brpop.json</a>.</p>
