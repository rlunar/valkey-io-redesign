---
title: DECR
slug: commands/decr
description: Decrements the integer value of a key by one. Uses 0 as initial value if the key doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/decr.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>String</li><li>Complexity: O(1)</li><li>ACL: @fast @string @write</li></ul>

<div class="syntax"><b>DECR</b> key</div>


Decrements the number stored at `key` by one.
If the key does not exist, it is set to `0` before performing the operation.
An error is returned if the key contains a value of the wrong type or contains a
string that can not be represented as integer.
This operation is limited to **64 bit signed integers**.

See `INCR` for extra information on increment/decrement operations.

## Reply

Integer: the value of the key after decrementing it.

## Examples

```
127.0.0.1:6379> SET mykey "10"
OK
127.0.0.1:6379> DECR mykey
(integer) 9
127.0.0.1:6379> SET mykey "234293482390480948029348230948"
OK
127.0.0.1:6379> DECR mykey
(error) ERR value is not an integer or out of range
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/decr.md">valkey-doc/commands/decr.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/decr.json">valkey/src/commands/decr.json</a>.</p>
