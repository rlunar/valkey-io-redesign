---
title: HSETNX
slug: commands/hsetnx
description: Sets the value of a field in a hash only when the field doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hsetnx.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Hash</li><li>Complexity: O(1)</li><li>ACL: @fast @hash @write</li></ul>

<div class="syntax"><b>HSETNX</b> key field value</div>


Sets `field` in the hash stored at `key` to `value`, only if `field` does not
yet exist.
If `key` does not exist, a new key holding a hash is created.
If `field` already exists, this operation has no effect.

## Reply

One of the following:

* Integer: `0` if the field already exists in the hash and no operation was performed.
* Integer: `1` if the field is a new field in the hash and the value was set.

## Examples

```
127.0.0.1:6379> HSETNX myhash field "Hello"
(integer) 1
127.0.0.1:6379> HSETNX myhash field "World"
(integer) 0
127.0.0.1:6379> HGET myhash field
"Hello"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hsetnx.md">valkey-doc/commands/hsetnx.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hsetnx.json">valkey/src/commands/hsetnx.json</a>.</p>
