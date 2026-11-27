---
title: HPEXPIRE
slug: commands/hpexpire
description: Sets the expiration time of one or more hash fields in milliseconds.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hpexpire.md
---
<ul class="meta-strip"><li>Since 9.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the number of specified fields.</li><li>ACL: @fast @hash @write</li></ul>

<div class="syntax"><b>HPEXPIRE</b> key milliseconds [NX | [XX] [GT | LT]] FIELDS numfields field [field ...]</div>


This command works exactly like [`HEXPIRE`](/commands/hexpire/) but the time to live of the field(s) is
specified in milliseconds instead of seconds.
Note, that providing a millisecond time of '0' will cause immediate expiration and reclamation of the field(s).

## Options

The `HPEXPIRE` command supports a set of options that modify its behavior:

* NX — For each specified field, set expiration only when the field has no expiration.
* XX — For each specified field, set expiration only when the field has an existing expiration.
* GT — For each specified field, set expiration only when the new expiration is greater than current one.
* LT — For each specified field, set expiration only when the new expiration is less than current one.

## Reply

Array of integer codes indicating the result of setting expiry on each specified field, in the same order as the fields are requested.

* -2: Field does not exist in the HASH, or key does not exist.
* 0: The specified NX | XX | GT | LT condition has not been met.
* 1: The expiration time was applied.
* 2: When called with 0 seconds.

## Examples

```
127.0.0.1:6379> HSET myhash f1 v1 f2 v2 f3 v3
(integer) 3
127.0.0.1:6379> HPEXPIRE myhash 10000 FIELDS 2 f2 f3
1) (integer) 1
2) (integer) 1
127.0.0.1:6379> HPTTL myhash FIELDS 3 f1 f2 f3
1) (integer) -1
2) (integer) 9597
3) (integer) 9597
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hpexpire.md">valkey-doc/commands/hpexpire.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hpexpire.json">valkey/src/commands/hpexpire.json</a>.</p>
