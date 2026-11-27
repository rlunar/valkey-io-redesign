---
title: TTL
slug: commands/ttl
description: Returns the expiration time in seconds of a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/ttl.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @read</li></ul>

<div class="syntax"><b>TTL</b> key</div>


Returns the remaining time to live of a key that has a timeout.
This introspection capability allows a Valkey client to check how many seconds a
given key will continue to be part of the dataset.

The command returns the following values in case of errors:

* The command returns `-2` if the key does not exist.
* The command returns `-1` if the key exists but has no associated expire.

See also the [`PTTL`](/commands/pttl/) command that returns the same information with milliseconds resolution.

## Reply

One of the following:

* Integer: TTL in seconds.
* Integer: `-1` if the key exists but has no associated expiration.
* Integer: `-2` if the key does not exist.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> EXPIRE mykey 10
(integer) 1
127.0.0.1:6379> TTL mykey
(integer) 10
```

## History

| Version | Change |
|---|---|
| 2.8.0 | Added the -2 reply. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/ttl.md">valkey-doc/commands/ttl.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/ttl.json">valkey/src/commands/ttl.json</a>.</p>
