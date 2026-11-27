---
title: RPUSHX
slug: commands/rpushx
description: Appends one or more elements to a list only when the list exists.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/rpushx.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>List</li><li>Complexity: O(1) for each element added, so O(N) to add N elements when the command is called with multiple arguments.</li><li>ACL: @fast @list @write</li></ul>

<div class="syntax"><b>RPUSHX</b> key element [element ...]</div>


Inserts specified values at the tail of the list stored at `key`, only if `key`
already exists and holds a list.
In contrary to [`RPUSH`](/commands/rpush/), no operation will be performed when `key` does not yet
exist.

## Reply

Integer: the length of the list after the push operation.

## Examples

```
127.0.0.1:6379> RPUSH mylist "Hello"
(integer) 1
127.0.0.1:6379> RPUSHX mylist "World"
(integer) 2
127.0.0.1:6379> RPUSHX myotherlist "World"
(integer) 0
127.0.0.1:6379> LRANGE mylist 0 -1
1) "Hello"
2) "World"
127.0.0.1:6379> LRANGE myotherlist 0 -1
(empty array)
```

## History

| Version | Change |
|---|---|
| 4.0.0 | Accepts multiple `element` arguments. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/rpushx.md">valkey-doc/commands/rpushx.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/rpushx.json">valkey/src/commands/rpushx.json</a>.</p>
