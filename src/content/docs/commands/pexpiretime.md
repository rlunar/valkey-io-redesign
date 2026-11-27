---
title: PEXPIRETIME
slug: commands/pexpiretime
description: Returns the expiration time of a key as a Unix milliseconds timestamp.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pexpiretime.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @read</li></ul>

<div class="syntax"><b>PEXPIRETIME</b> key</div>


`PEXPIRETIME` has the same semantic as [`EXPIRETIME`](/commands/expiretime/), but returns the absolute Unix expiration timestamp in milliseconds instead of seconds.

## Reply

One of the following:

* Integer: Expiration Unix timestamp in milliseconds.
* Integer: `-1` if the key exists but has no associated expiration time.
* Integer: `-2` if the key does not exist.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> PEXPIREAT mykey 33177117420000
(integer) 1
127.0.0.1:6379> PEXPIRETIME mykey
(integer) 33177117420000
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pexpiretime.md">valkey-doc/commands/pexpiretime.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pexpiretime.json">valkey/src/commands/pexpiretime.json</a>.</p>
