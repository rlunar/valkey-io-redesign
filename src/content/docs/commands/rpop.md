---
title: RPOP
slug: commands/rpop
description: Returns and removes one or more elements from the end of a list. Deletes the list if the last element was popped.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/rpop.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>List</li><li>Complexity: O(N) where N is the number of elements returned</li><li>ACL: @fast @list @write</li></ul>

<div class="syntax"><b>RPOP</b> key [count]</div>


By default, the command pops a single element from the end of the list.
When provided with the optional `count` argument, the reply will consist of up
to `count` elements, depending on the list's length.
Deletes the list if the last element was popped.

## Reply

One of the following:

* Null: if the key does not exist.
* String: when called without the _count_ argument, the value of the last element.
* Array: when called with the _count_ argument, a list of popped elements.

## Examples

```
127.0.0.1:6379> RPUSH mylist "one" "two" "three" "four" "five"
(integer) 5
127.0.0.1:6379> RPOP mylist
"five"
127.0.0.1:6379> RPOP mylist 2
1) "four"
2) "three"
127.0.0.1:6379> LRANGE mylist 0 -1
1) "one"
2) "two"
```

## History

| Version | Change |
|---|---|
| 6.2.0 | Added the `count` argument. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/rpop.md">valkey-doc/commands/rpop.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/rpop.json">valkey/src/commands/rpop.json</a>.</p>
