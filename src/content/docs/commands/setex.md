---
title: SETEX
slug: commands/setex
description: Sets the string value and expiration time of a key. Creates the key if it doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/setex.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>String</li><li>Complexity: O(1)</li><li>ACL: @slow @string @write</li></ul>

<div class="syntax"><b>SETEX</b> key seconds value</div>


Set `key` to hold the string `value` and set `key` to timeout after a given
number of seconds.
This command is equivalent to:

```
SET key value EX seconds
```

An error is returned when `seconds` is invalid.

## Alternative

`SET` with the `EX` argument.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> SETEX mykey 10 "Hello"
OK
127.0.0.1:6379> TTL mykey
(integer) 10
127.0.0.1:6379> GET mykey
"Hello"
```
## See also

`TTL`

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/setex.md">valkey-doc/commands/setex.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/setex.json">valkey/src/commands/setex.json</a>.</p>
