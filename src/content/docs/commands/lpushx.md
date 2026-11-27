---
title: LPUSHX
slug: commands/lpushx
description: Prepends one or more elements to a list only when the list exists.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/lpushx.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>List</li><li>Complexity: O(1) for each element added, so O(N) to add N elements when the command is called with multiple arguments.</li><li>ACL: @fast @list @write</li></ul>

<div class="syntax"><b>LPUSHX</b> key element [element ...]</div>


Inserts specified values at the head of the list stored at `key`, only if `key`
already exists and holds a list.
In contrary to [`LPUSH`](/commands/lpush/), no operation will be performed when `key` does not yet
exist.

## Reply

Integer: the length of the list after the push operation.

## Examples

```
127.0.0.1:6379> LPUSH mylist "World"
(integer) 1
127.0.0.1:6379> LPUSHX mylist "Hello"
(integer) 2
127.0.0.1:6379> LPUSHX myotherlist "Hello"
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

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/lpushx.md">valkey-doc/commands/lpushx.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/lpushx.json">valkey/src/commands/lpushx.json</a>.</p>
