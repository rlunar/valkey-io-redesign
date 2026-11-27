---
title: BF.CARD
slug: commands/bf.card
description: Returns the cardinality of a bloom filter
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bf.card.md
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(1)</li><li>ACL: @read @fast @bloom</li><li><a href="https://github.com/valkey-io/valkey-bloom">Module repo</a></li></ul>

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

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.card.md">valkey-doc/commands/bf.card.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-bloom/blob/main/src/commands/bf.card.json">valkey-bloom/src/commands/bf.card.json</a>.</p>
