---
title: SCARD
slug: commands/scard
description: Returns the number of members in a set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/scard.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Set</li><li>Complexity: O(1)</li><li>ACL: @fast @read @set</li></ul>

<div class="syntax"><b>SCARD</b> key</div>


Returns the set cardinality (number of elements) of the set stored at `key`.

## Reply

Integer: the cardinality (number of elements) of the set, or `0` if the key does not exist.

## Examples

```
127.0.0.1:6379> SADD myset "Hello"
(integer) 1
127.0.0.1:6379> SADD myset "World"
(integer) 1
127.0.0.1:6379> SCARD myset
(integer) 2
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/scard.md">valkey-doc/commands/scard.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/scard.json">valkey/src/commands/scard.json</a>.</p>
