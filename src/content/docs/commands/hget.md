---
title: HGET
slug: commands/hget
description: Returns the value of a field in a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hget.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(1)</li><li>ACL: @fast @hash @read</li></ul>

<div class="syntax"><b>HGET</b> key field</div>


Returns the value associated with `field` in the hash stored at `key`.

## Reply

One of the following:

* String: The value associated with the field.
* Null: If the field is not present in the hash or key does not exist.

## Examples

```
127.0.0.1:6379> HSET myhash field1 "foo"
(integer) 1
127.0.0.1:6379> HGET myhash field1
"foo"
127.0.0.1:6379> HGET myhash field2
(nil)
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hget.md">valkey-doc/commands/hget.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hget.json">valkey/src/commands/hget.json</a>.</p>
