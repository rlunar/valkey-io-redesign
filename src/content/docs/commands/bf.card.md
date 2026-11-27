---
title: BF.CARD
slug: commands/bf.card
description: Returns the cardinality of a bloom filter
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(1)</li><li>ACL: @read @fast @bloom</li></ul>

<div class="syntax"><b>BF.CARD</b> key</div>


Returns the cardinality of a bloom filter which is the number of items that have been successfully added to it. 

## Reply

Integer: The number of items successfully added to the bloom filter, or 0 if the key does not exist

## Examples

```
127.0.0.1:6379> BF.ADD key val
(integer) 1
127.0.0.1:6379> BF.CARD key
(integer) 1
127.0.0.1:6379> BF.CARD nonexistentkey
(integer) 0
```

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.card.md">valkey-doc/commands/bf.card.md</a> and <code>valkey-bloom</code> command metadata. CC BY-SA 4.0.</p>
