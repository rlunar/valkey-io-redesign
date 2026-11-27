---
title: HEXISTS
slug: commands/hexists
description: Determines whether a field exists in a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hexists.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(1)</li><li>ACL: @fast @hash @read</li></ul>

<div class="syntax"><b>HEXISTS</b> key field</div>


Returns if `field` is an existing field in the hash stored at `key`.

## Reply

One of the following:

* Integer: `0` if the hash does not contain the field, or the key does not exist.
* Integer: `1` if the hash contains the field.

## Examples

```
127.0.0.1:6379> HSET myhash field1 "foo"
(integer) 1
127.0.0.1:6379> HEXISTS myhash field1
(integer) 1
127.0.0.1:6379> HEXISTS myhash field2
(integer) 0
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hexists.md">valkey-doc/commands/hexists.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hexists.json">valkey/src/commands/hexists.json</a>.</p>
