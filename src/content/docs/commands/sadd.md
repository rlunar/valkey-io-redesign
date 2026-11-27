---
title: SADD
slug: commands/sadd
description: Adds one or more members to a set. Creates the key if it doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/sadd.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Set</li><li>Complexity: O(1) for each element added, so O(N) to add N elements when the command is called with multiple arguments.</li><li>ACL: @fast @set @write</li></ul>

<div class="syntax"><b>SADD</b> key member [member ...]</div>


Add the specified members to the set stored at `key`.
Specified members that are already a member of this set are ignored.
If `key` does not exist, a new set is created before adding the specified
members.

An error is returned when the value stored at `key` is not a set.

## Reply

Integer: the number of elements that were added to the set, not including all the elements already present in the set.

## Examples

```
127.0.0.1:6379> SADD myset "Hello"
(integer) 1
127.0.0.1:6379> SADD myset "World"
(integer) 1
127.0.0.1:6379> SADD myset "World"
(integer) 0
127.0.0.1:6379> SMEMBERS myset
1) "Hello"
2) "World"
```

## History

| Version | Change |
|---|---|
| 2.4.0 | Accepts multiple `member` arguments. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/sadd.md">valkey-doc/commands/sadd.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sadd.json">valkey/src/commands/sadd.json</a>.</p>
