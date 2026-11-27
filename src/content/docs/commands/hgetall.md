---
title: HGETALL
slug: commands/hgetall
description: Returns all fields and values in a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hgetall.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the size of the hash.</li><li>ACL: @hash @read @slow</li></ul>

<div class="syntax"><b>HGETALL</b> key</div>


Returns all fields and values of the hash stored at `key`.
In the returned value, every field name is followed by its value, so the length
of the reply is twice the size of the hash.

## Reply

Map of fields and their values stored in the hash, or an empty map when key does not exist.

## Examples

```
127.0.0.1:6379> HSET myhash field1 "Hello"
(integer) 1
127.0.0.1:6379> HSET myhash field2 "World"
(integer) 1
127.0.0.1:6379> HGETALL myhash
1) "field1"
2) "Hello"
3) "field2"
4) "World"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hgetall.md">valkey-doc/commands/hgetall.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hgetall.json">valkey/src/commands/hgetall.json</a>.</p>
