---
title: DEL
slug: commands/del
description: Deletes one or more keys.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/del.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Generic</li><li>Complexity: O(N) where N is the number of keys that will be removed. When a key to remove holds a value other than a string, the individual complexity for this key is O(M) where M is the number of elements in the list, set, sorted set or hash. Removing a single key that holds a string value is O(1).</li><li>ACL: @keyspace @slow @write</li></ul>

<div class="syntax"><b>DEL</b> key [key ...]</div>


Removes the specified keys.
A key is ignored if it does not exist.

## Reply

Integer: the number of keys that were removed.

## Examples

```
127.0.0.1:6379> SET key1 "Hello"
OK
127.0.0.1:6379> SET key2 "World"
OK
127.0.0.1:6379> DEL key1 key2 key3
(integer) 2
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/del.md">valkey-doc/commands/del.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/del.json">valkey/src/commands/del.json</a>.</p>
