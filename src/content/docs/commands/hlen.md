---
title: HLEN
slug: commands/hlen
description: Returns the number of fields in a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hlen.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(1)</li><li>ACL: @fast @hash @read</li></ul>

<div class="syntax"><b>HLEN</b> key</div>


Returns the number of fields contained in the hash stored at `key`.

## Reply

Integer: the number of fields in the hash, or 0 when the key does not exist.

## Examples

```
127.0.0.1:6379> HSET myhash field1 "Hello"
(integer) 1
127.0.0.1:6379> HSET myhash field2 "World"
(integer) 1
127.0.0.1:6379> HLEN myhash
(integer) 2
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hlen.md">valkey-doc/commands/hlen.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hlen.json">valkey/src/commands/hlen.json</a>.</p>
