---
title: HVALS
slug: commands/hvals
description: Returns all values in a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hvals.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the size of the hash.</li><li>ACL: @hash @read @slow</li></ul>

<div class="syntax"><b>HVALS</b> key</div>


Returns all values in the hash stored at `key`.

## Reply

Array of values in the hash, or an empty array when the key does not exist.

## Examples

```
127.0.0.1:6379> HSET myhash field1 "Hello"
(integer) 1
127.0.0.1:6379> HSET myhash field2 "World"
(integer) 1
127.0.0.1:6379> HVALS myhash
1) "Hello"
2) "World"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hvals.md">valkey-doc/commands/hvals.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hvals.json">valkey/src/commands/hvals.json</a>.</p>
