---
title: GETBIT
slug: commands/getbit
description: Returns a bit value by offset.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>Bitmap</li><li>Complexity: O(1)</li><li>ACL: @bitmap @fast @read</li></ul>

<div class="syntax"><b>GETBIT</b> key offset</div>


Returns the bit value at _offset_ in the string value stored at _key_.

When _offset_ is beyond the string length, the string is assumed to be a
contiguous space with 0 bits.
When _key_ does not exist it is assumed to be an empty string, so _offset_ is
always out of range and the value is also assumed to be a contiguous space with
0 bits.

## Reply

The bit value stored at _offset_, one of the following:

* Integer: `0`.
* Integer: `1`.

## Examples

```
127.0.0.1:6379> SETBIT mykey 7 1
(integer) 0
127.0.0.1:6379> GETBIT mykey 0
(integer) 0
127.0.0.1:6379> GETBIT mykey 7
(integer) 1
127.0.0.1:6379> GETBIT mykey 100
(integer) 0
```

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/getbit.md">valkey-doc/commands/getbit.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
