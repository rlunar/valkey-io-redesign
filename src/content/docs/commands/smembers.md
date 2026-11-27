---
title: SMEMBERS
slug: commands/smembers
description: Returns all members of a set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/smembers.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Set</li><li>Complexity: O(N) where N is the set cardinality.</li><li>ACL: @read @set @slow</li></ul>

<div class="syntax"><b>SMEMBERS</b> key</div>


Returns all the members of the set value stored at `key`.

This has the same effect as running `SINTER` with one argument `key`.

## Reply

Set: all members of the set.

## Examples

```
127.0.0.1:6379> SADD myset "Hello"
(integer) 1
127.0.0.1:6379> SADD myset "World"
(integer) 1
127.0.0.1:6379> SMEMBERS myset
1) "Hello"
2) "World"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/smembers.md">valkey-doc/commands/smembers.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/smembers.json">valkey/src/commands/smembers.json</a>.</p>
