---
title: HEXPIRETIME
slug: commands/hexpiretime
description: Returns Unix timestamps in seconds since the epoch at which the given key's field(s) will expire.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hexpiretime.md
---
<ul class="meta-strip"><li>Since 9.0.0</li><li>Hash</li><li>Complexity: O(N) where N is the number of specified fields.</li><li>ACL: @fast @hash @read</li></ul>

<div class="syntax"><b>HEXPIRETIME</b> key FIELDS numfields field [field ...]</div>


The `HEXPIRETIME` command returns the absolute Unix timestamp (since January 1, 1970) in seconds at which the given hash field(s) will expire or -1 if the hash field doesn't have expiration time.

See also the [`HPEXPIRETIME`](/commands/hpexpiretime/) command that returns the same information with milliseconds resolution.

## Reply

Array of values associated with the result of getting the absolute expiry timestamp of the specific fields, in the same order as they are requested.

* -2: Field does not exist in the provided hash key, or the hash key is empty.
* -1: Field exists in the provided hash key, but has no expiration associated with it.
* Integer: The expiration time associated with the hash key field, in seconds.

## Examples

```
127.0.0.1:6379> HSET myhash f1 v1 f2 v2 f3 v3
(integer) 3
27.0.0.1:6379> HEXPIREAT myhash 1754846600 FIELDS 2 f2 f3
1) (integer) 1
2) (integer) 1
127.0.0.1:6379> HEXPIRETIME myhash FIELDS 4 f1 f2 f3 non-exist
1) (integer) -1
2) (integer) 1754846600
3) (integer) 1754846600
4) (integer) -2
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hexpiretime.md">valkey-doc/commands/hexpiretime.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hexpiretime.json">valkey/src/commands/hexpiretime.json</a>.</p>
