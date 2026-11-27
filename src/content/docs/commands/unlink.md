---
title: UNLINK
slug: commands/unlink
description: Asynchronously deletes one or more keys.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/unlink.md
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Generic</li><li>Complexity: O(1) for each key removed regardless of its size. Then the command does O(N) work in a different thread in order to reclaim memory, where N is the number of allocations the deleted objects where composed of.</li><li>ACL: @fast @keyspace @write</li></ul>

<div class="syntax"><b>UNLINK</b> key [key ...]</div>


This command is very similar to [`DEL`](/commands/del/): it removes the specified keys.
Just like `DEL` a key is ignored if it does not exist. However the command
performs the actual memory reclaiming in a different thread, so it is not
blocking, while `DEL` is. This is where the command name comes from: the
command just **unlinks** the keys from the keyspace. The actual removal
will happen later asynchronously.

## Reply

Integer: the number of keys that were unlinked.

## Examples

```
127.0.0.1:6379> SET key1 "Hello"
OK
127.0.0.1:6379> SET key2 "World"
OK
127.0.0.1:6379> UNLINK key1 key2 key3
(integer) 2
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/unlink.md">valkey-doc/commands/unlink.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/unlink.json">valkey/src/commands/unlink.json</a>.</p>
