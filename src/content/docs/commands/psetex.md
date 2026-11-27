---
title: PSETEX
slug: commands/psetex
description: Sets both string value and expiration time in milliseconds of a key. The key is created if it doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/psetex.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>String</li><li>Complexity: O(1)</li><li>ACL: @slow @string @write</li></ul>

<div class="syntax"><b>PSETEX</b> key milliseconds value</div>


`PSETEX` works exactly like `SETEX` with the sole difference that the expire
time is specified in milliseconds instead of seconds.

## Alternative

`SET` with the `PX` argument.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> PSETEX mykey 1000 "Hello"
OK
127.0.0.1:6379> PTTL mykey
(integer) 990
127.0.0.1:6379> GET mykey
"Hello"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/psetex.md">valkey-doc/commands/psetex.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/psetex.json">valkey/src/commands/psetex.json</a>.</p>
