---
title: EXISTS
slug: commands/exists
description: Determines whether one or more keys exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/exists.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Generic</li><li>Complexity: O(N) where N is the number of keys to check.</li><li>ACL: @fast @keyspace @read</li></ul>

<div class="syntax"><b>EXISTS</b> key [key ...]</div>


Returns if `key` exists.

The user should be aware that if the same existing key is mentioned in the arguments multiple times, it will be counted multiple times. So if `somekey` exists, `EXISTS somekey somekey` will return 2.

## Reply

Integer: the number of keys that exist from those specified as arguments.

## Examples

```
127.0.0.1:6379> SET key1 "Hello"
OK
127.0.0.1:6379> EXISTS key1
(integer) 1
127.0.0.1:6379> EXISTS nosuchkey
(integer) 0
127.0.0.1:6379> SET key2 "World"
OK
127.0.0.1:6379> EXISTS key1 key2 nosuchkey
(integer) 2
```

## History

| Version | Change |
|---|---|
| 3.0.3 | Accepts multiple `key` arguments. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/exists.md">valkey-doc/commands/exists.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/exists.json">valkey/src/commands/exists.json</a>.</p>
