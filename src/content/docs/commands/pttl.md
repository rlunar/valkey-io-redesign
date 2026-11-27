---
title: PTTL
slug: commands/pttl
description: Returns the expiration time in milliseconds of a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pttl.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @read</li></ul>

<div class="syntax"><b>PTTL</b> key</div>


Like [`TTL`](/commands/ttl/) this command returns the remaining time to live of a key that has an
expire set, with the sole difference that `TTL` returns the amount of remaining
time in seconds while `PTTL` returns it in milliseconds.

The command returns the following values in case of errors:

* The command returns `-2` if the key does not exist.
* The command returns `-1` if the key exists but has no associated expire.

## Reply

One of the following:

* Integer: TTL in milliseconds.
* Integer: `-1` if the key exists but has no associated expiration.
* Integer: `-2` if the key does not exist.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> EXPIRE mykey 1
(integer) 1
127.0.0.1:6379> PTTL mykey
(integer) 989
```

## History

| Version | Change |
|---|---|
| 2.8.0 | Added the -2 reply. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pttl.md">valkey-doc/commands/pttl.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pttl.json">valkey/src/commands/pttl.json</a>.</p>
