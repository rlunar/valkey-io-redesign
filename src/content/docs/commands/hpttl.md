---
title: HPTTL
slug: commands/hpttl
description: Returns the remaining time to live in milliseconds of a hash key's field(s) that have an associated expiration.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hpttl.md
---
<ul class="meta-strip"><li>Since 9.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the number of specified fields.</li><li>ACL: @fast @hash @read</li></ul>

<div class="syntax"><b>HPTTL</b> key FIELDS numfields field [field ...]</div>


Like [`HTTL`](/commands/httl/) this command returns the remaining time to live of hash field(s) that has an associated expiration time,
with the sole difference that `HTTL` returns the amount of remaining
time in seconds while `HPTTL` returns it in milliseconds.

See also the [`HTTL`](/commands/httl/) command that returns the same information with seconds resolution.

## Reply

Array of values associated with the result of getting the remaining time-to-live of the specific fields, in the same order as they are requested.

* -2: Field does not exist in the provided hash key, or the hash key is empty.
* -1: Field exists in the provided hash key, but has no expiration associated with it.
* Integer: The expiration time associated with the hash key field, in milliseconds.

## Examples

```
127.0.0.1:6379> HSET myhash f1 v1 f2 v2 f3 v3
(integer) 3
27.0.0.1:6379> HPEXPIRE myhash 10000 FIELDS 2 f2 f3
1) (integer) 1
2) (integer) 1
127.0.0.1:6379> HPTTL myhash FIELDS 3 f1 f2 f3
1) (integer) -1
2) (integer) 9597
3) (integer) 9597
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hpttl.md">valkey-doc/commands/hpttl.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hpttl.json">valkey/src/commands/hpttl.json</a>.</p>
