---
title: HPERSIST
slug: commands/hpersist
description: Remove the existing expiration on a hash key's field(s).
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hpersist.md
---
<ul class="meta-strip"><li>Since 9.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the number of specified fields.</li><li>ACL: @fast @hash @write</li></ul>

<div class="syntax"><b>HPERSIST</b> key FIELDS numfields field [field ...]</div>


The `HPERSIST` remove the existing expiration on a hash key's field(s), turning the field(s) from volatile (a field with expiration set) 
to persistent (a field that will never expire as no TTL (time to live) is associated).

## Reply

Array of integer codes indicating the result of setting expiry on each specified field, in the same order as the fields are requested.

* -2: Field does not exist in the provided hash key, or the hash key does not exist.
* -1: Field exists in the provided hash key, but has no expiration associated with it.
* 1: The expiration time was removed from the hash key field.

## Examples

```
127.0.0.1:6379> HSET myhash f1 v1 f2 v2 f3 v3
(integer) 3
27.0.0.1:6379> HEXPIRE myhash 1000 FIELDS 2 f2 f3
1) (integer) 1
2) (integer) 1
127.0.0.1:6379> HTTL myhash FIELDS 3 f1 f2 f3
1) (integer) -1
2) (integer) 998
3) (integer) 998
127.0.0.1:6379> HPERSIST myhash FIELDS 3 f1 f2 f3
1) (integer) -1
2) (integer) 1
3) (integer) 1
127.0.0.1:6379> HTTL myhash FIELDS 3 f1 f2 f3
1) (integer) -1
2) (integer) -1
3) (integer) -1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hpersist.md">valkey-doc/commands/hpersist.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hpersist.json">valkey/src/commands/hpersist.json</a>.</p>
