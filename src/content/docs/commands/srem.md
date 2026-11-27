---
title: SREM
slug: commands/srem
description: Removes one or more members from a set. Deletes the set if the last member was removed.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/srem.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Set</li><li>Complexity: O(N) where N is the number of members to be removed.</li><li>ACL: @fast @set @write</li></ul>

<div class="syntax"><b>SREM</b> key member [member ...]</div>


Remove the specified members from the set stored at `key`.
Specified members that are not a member of this set are ignored.
If `key` does not exist, it is treated as an empty set and this command returns
`0`.

An error is returned when the value stored at `key` is not a set.

## Reply

Integer: the number of members that were removed from the set, not including non existing members.

## Examples

```
127.0.0.1:6379> SADD myset "one"
(integer) 1
127.0.0.1:6379> SADD myset "two"
(integer) 1
127.0.0.1:6379> SADD myset "three"
(integer) 1
127.0.0.1:6379> SREM myset "one"
(integer) 1
127.0.0.1:6379> SREM myset "four"
(integer) 0
127.0.0.1:6379> SMEMBERS myset
1) "two"
2) "three"
```

## History

| Version | Change |
|---|---|
| 2.4.0 | Accepts multiple `member` arguments. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/srem.md">valkey-doc/commands/srem.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/srem.json">valkey/src/commands/srem.json</a>.</p>
