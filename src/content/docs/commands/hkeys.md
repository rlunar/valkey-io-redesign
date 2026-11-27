---
title: HKEYS
slug: commands/hkeys
description: Returns all fields in a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hkeys.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the size of the hash.</li><li>ACL: @hash @read @slow</li></ul>

<div class="syntax"><b>HKEYS</b> key</div>


Returns all field names in the hash stored at `key`.

## Reply

Array of fields in the hash, or an empty array when the key does not exist.

## Examples

```
127.0.0.1:6379> HSET myhash field1 "Hello"
(integer) 1
127.0.0.1:6379> HSET myhash field2 "World"
(integer) 1
127.0.0.1:6379> HKEYS myhash
1) "field1"
2) "field2"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hkeys.md">valkey-doc/commands/hkeys.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hkeys.json">valkey/src/commands/hkeys.json</a>.</p>
