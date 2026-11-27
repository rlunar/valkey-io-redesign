---
title: SMISMEMBER
slug: commands/smismember
description: Determines whether multiple members belong to a set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/smismember.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Set</li><li>Complexity: O(N) where N is the number of elements being checked for membership</li><li>ACL: @fast @read @set</li></ul>

<div class="syntax"><b>SMISMEMBER</b> key member [member ...]</div>


Returns whether each `member` is a member of the set stored at `key`.

For every `member`, `1` is returned if the value is a member of the set, or `0` if the element is not a member of the set or if `key` does not exist.

## Reply

Array representing the membership of the given elements, in the same order as they are requested.

## Examples

```
127.0.0.1:6379> SADD myset "one"
(integer) 1
127.0.0.1:6379> SADD myset "one"
(integer) 0
127.0.0.1:6379> SMISMEMBER myset "one" "notamember"
1) (integer) 1
2) (integer) 0
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/smismember.md">valkey-doc/commands/smismember.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/smismember.json">valkey/src/commands/smismember.json</a>.</p>
