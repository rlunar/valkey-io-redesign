---
title: HSTRLEN
slug: commands/hstrlen
description: Returns the length of the value of a field.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hstrlen.md
---
<ul class="meta-strip"><li>Since 3.2.0</li><li>Hash</li><li>Complexity: O(1)</li><li>ACL: @fast @hash @read</li></ul>

<div class="syntax"><b>HSTRLEN</b> key field</div>


Returns the string length of the value associated with `field` in the hash stored at `key`. If the `key` or the `field` do not exist, 0 is returned.

## Reply

Integer: the string length of the value associated with the _field_, or zero when the _field_ isn't present in the hash or the _key_ doesn't exist at all.

## Examples

```
127.0.0.1:6379> HSET myhash f1 HelloWorld f2 99 f3 -256
(integer) 3
127.0.0.1:6379> HSTRLEN myhash f1
(integer) 10
127.0.0.1:6379> HSTRLEN myhash f2
(integer) 2
127.0.0.1:6379> HSTRLEN myhash f3
(integer) 4
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hstrlen.md">valkey-doc/commands/hstrlen.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hstrlen.json">valkey/src/commands/hstrlen.json</a>.</p>
