---
title: LLEN
slug: commands/llen
description: Returns the length of a list.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>List</li><li>Complexity: O(1)</li><li>ACL: @fast @list @read</li></ul>

<div class="syntax"><b>LLEN</b> key</div>


Returns the length of the list stored at `key`.
If `key` does not exist, it is interpreted as an empty list and `0` is returned.
An error is returned when the value stored at `key` is not a list.

## Reply

Integer: the length of the list.

## Examples

```
127.0.0.1:6379> LPUSH mylist "World"
(integer) 1
127.0.0.1:6379> LPUSH mylist "Hello"
(integer) 2
127.0.0.1:6379> LLEN mylist
(integer) 2
```

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/llen.md">valkey-doc/commands/llen.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
