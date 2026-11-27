---
title: PEXPIRE
slug: commands/pexpire
description: Sets the expiration time of a key in milliseconds.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pexpire.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @write</li></ul>

<div class="syntax"><b>PEXPIRE</b> key milliseconds [NX | [XX] [GT | LT]]</div>


This command works exactly like [`EXPIRE`](/commands/expire/) but the time to live of the key is
specified in milliseconds instead of seconds.

## Options

The `PEXPIRE` command supports a set of options

* `NX` -- Set expiry only when the key has no expiry
* `XX` -- Set expiry only when the key has an existing expiry
* `GT` -- Set expiry only when the new expiry is greater than current one
* `LT` -- Set expiry only when the new expiry is less than current one

A non-volatile key is treated as an infinite TTL for the purpose of `GT` and `LT`.
The `GT`, `LT` and `NX` options are mutually exclusive.

## Reply

One of the following:

* Integer: `0`if the timeout was not set. For example, if the key doesn't exist, or the operation skipped because of the provided arguments.
* Integer: `1` if the timeout was set.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> PEXPIRE mykey 1500
(integer) 1
127.0.0.1:6379> TTL mykey
(integer) 1
127.0.0.1:6379> PTTL mykey
(integer) 1480
127.0.0.1:6379> PEXPIRE mykey 1000 XX
(integer) 1
127.0.0.1:6379> TTL mykey
(integer) 1
127.0.0.1:6379> PEXPIRE mykey 1000 NX
(integer) 0
127.0.0.1:6379> TTL mykey
(integer) 1
```

## History

| Version | Change |
|---|---|
| 7.0.0 | Added options: `NX`, `XX`, `GT` and `LT`. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pexpire.md">valkey-doc/commands/pexpire.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pexpire.json">valkey/src/commands/pexpire.json</a>.</p>
