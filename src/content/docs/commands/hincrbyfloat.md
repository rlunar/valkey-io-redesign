---
title: HINCRBYFLOAT
slug: commands/hincrbyfloat
description: Increments the floating point value of a field by a number. Uses 0 as initial value if the field doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hincrbyfloat.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Hash</li><li>Complexity: O(1)</li><li>ACL: @fast @hash @write</li></ul>

<div class="syntax"><b>HINCRBYFLOAT</b> key field increment</div>


Increment the specified `field` of a hash stored at `key`, and representing a
floating point number, by the specified `increment`. If the increment value
is negative, the result is to have the hash field value **decremented** instead of incremented.
If the field does not exist, it is set to `0` before performing the operation.
An error is returned if one of the following conditions occur:

* The key contains a value of the wrong type (not a hash).
* The current field content or the specified increment are not parsable as a
  double precision floating point number.

The exact behavior of this command is identical to the one of the `INCRBYFLOAT`
command, please refer to the documentation of [`INCRBYFLOAT`](/commands/incrbyfloat/) for further
information.

## Reply

String: the value of the field after the increment operation.

## Examples

```
127.0.0.1:6379> HSET mykey field 10.50
(integer) 1
127.0.0.1:6379> HINCRBYFLOAT mykey field 0.1
"10.6"
127.0.0.1:6379> HINCRBYFLOAT mykey field -5
"5.6"
127.0.0.1:6379> HSET mykey field 5.0e3
(integer) 0
127.0.0.1:6379> HINCRBYFLOAT mykey field 2.0e2
"5200"
```

## Implementation details

The command is always propagated in the replication link and the Append Only
File as a [`HSET`](/commands/hset/) operation, so that differences in the underlying floating point
math implementation will not be sources of inconsistency.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hincrbyfloat.md">valkey-doc/commands/hincrbyfloat.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hincrbyfloat.json">valkey/src/commands/hincrbyfloat.json</a>.</p>
