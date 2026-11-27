---
title: SISMEMBER
slug: commands/sismember
description: Determines whether a member belongs to a set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/sismember.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Set</li><li>Complexity: O(1)</li><li>ACL: @fast @read @set</li></ul>

<div class="syntax"><b>SISMEMBER</b> key member [XX]</div>


Returns if `member` is a member of the set stored at `key`.

## Reply

One of the following:

* Integer: `0` if the element is not a member of the set, or when the key does not exist.
* Integer: `1` if the element is a member of the set.

## Examples

```
127.0.0.1:6379> SADD myset "one"
(integer) 1
127.0.0.1:6379> SISMEMBER myset "one"
(integer) 1
127.0.0.1:6379> SISMEMBER myset "two"
(integer) 0
```

## History

| Version | Change |
|---|---|
| 9.2.0 | Added the `XX` option. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/sismember.md">valkey-doc/commands/sismember.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sismember.json">valkey/src/commands/sismember.json</a>.</p>
