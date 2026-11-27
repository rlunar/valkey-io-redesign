---
title: MGET
slug: commands/mget
description: Atomically returns the string values of one or more keys.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/mget.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>String</li><li>Complexity: O(N) where N is the number of keys to retrieve.</li><li>ACL: @fast @read @string</li></ul>

<div class="syntax"><b>MGET</b> key [key ...]</div>


Returns the values of all specified keys.
For every key that does not hold a string value or does not exist, the special
value `nil` is returned.
Because of this, the operation never fails.

## Reply

Array of values at the specified keys.

## Examples

```
127.0.0.1:6379> SET key1 "Hello"
OK
127.0.0.1:6379> SET key2 "World"
OK
127.0.0.1:6379> MGET key1 key2 nonexisting
1) "Hello"
2) "World"
3) (nil)
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/mget.md">valkey-doc/commands/mget.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/mget.json">valkey/src/commands/mget.json</a>.</p>
