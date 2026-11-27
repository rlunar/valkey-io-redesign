---
title: EXPIREAT
slug: commands/expireat
description: Sets the expiration time of a key to a Unix timestamp.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/expireat.md
---
<ul class="meta-strip"><li>Since 1.2.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @write</li></ul>

<div class="syntax"><b>EXPIREAT</b> key unix-time-seconds [NX | [XX] [GT | LT]]</div>


`EXPIREAT` has the same effect and semantic as [`EXPIRE`](/commands/expire/), but instead of
specifying the number of seconds representing the TTL (time to live), it takes
an absolute [Unix timestamp][hewowu] (seconds since January 1, 1970). A
timestamp in the past will delete the key immediately.

[hewowu]: http://en.wikipedia.org/wiki/Unix_time

Please for the specific semantics of the command refer to the documentation of
`EXPIRE`.

## Background

`EXPIREAT` was introduced in order to convert relative timeouts to absolute
timeouts for the AOF persistence mode.
Of course, it can be used directly to specify that a given key should expire at
a given time in the future.

## Options

The `EXPIREAT` command supports a set of options:

* `NX` -- Set expiry only when the key has no expiry
* `XX` -- Set expiry only when the key has an existing expiry
* `GT` -- Set expiry only when the new expiry is greater than current one
* `LT` -- Set expiry only when the new expiry is less than current one

A non-volatile key is treated as an infinite TTL for the purpose of `GT` and `LT`.
The `GT`, `LT` and `NX` options are mutually exclusive.

## Reply

One of the following:

* Integer: `0` if the timeout was not set; for example, the key doesn't exist, or the operation was skipped because of the provided arguments.
* Integer: `1` if the timeout was set.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> EXISTS mykey
(integer) 1
127.0.0.1:6379> EXPIREAT mykey 1293840000
(integer) 1
127.0.0.1:6379> EXISTS mykey
(integer) 0
```

## History

| Version | Change |
|---|---|
| 7.0.0 | Added options: `NX`, `XX`, `GT` and `LT`. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/expireat.md">valkey-doc/commands/expireat.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/expireat.json">valkey/src/commands/expireat.json</a>.</p>
