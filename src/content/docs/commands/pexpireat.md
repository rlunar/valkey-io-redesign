---
title: PEXPIREAT
slug: commands/pexpireat
description: Sets the expiration time of a key to a Unix milliseconds timestamp.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pexpireat.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @write</li></ul>

<div class="syntax"><b>PEXPIREAT</b> key unix-time-milliseconds [NX | [XX] [GT | LT]]</div>


`PEXPIREAT` has the same effect and semantic as [`EXPIREAT`](/commands/expireat/), but the Unix time at
which the key will expire is specified in milliseconds instead of seconds.

## Options

The `PEXPIREAT` command supports a set of options since Redis OSS 7.0:

* `NX` -- Set expiry only when the key has no expiry
* `XX` -- Set expiry only when the key has an existing expiry
* `GT` -- Set expiry only when the new expiry is greater than current one
* `LT` -- Set expiry only when the new expiry is less than current one

A non-volatile key is treated as an infinite TTL for the purpose of `GT` and `LT`.
The `GT`, `LT` and `NX` options are mutually exclusive.

## Reply

One of the following:

* Integer: `1` if the timeout was set.
* Integer: `0` if the timeout was not set. For example, if the key doesn't exist, or the operation was skipped due to the provided arguments.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> PEXPIREAT mykey 1555555555005
(integer) 1
127.0.0.1:6379> TTL mykey
(integer) -2
127.0.0.1:6379> PTTL mykey
(integer) -2
```

## History

| Version | Change |
|---|---|
| 7.0.0 | Added options: `NX`, `XX`, `GT` and `LT`. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pexpireat.md">valkey-doc/commands/pexpireat.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pexpireat.json">valkey/src/commands/pexpireat.json</a>.</p>
