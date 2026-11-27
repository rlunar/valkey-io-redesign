---
title: BF.MADD
slug: commands/bf.madd
description: Adds one or more items to a bloom filter. The bloom filter is created if it doesn't exist
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bf.madd.md
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(N * K), where N is the number of hash functions used by the bloom filter and K is the number of items being added</li><li>ACL: @fast @write @bloom</li><li><a href="https://github.com/valkey-io/valkey-bloom">Module repo</a></li></ul>

<div class="syntax"><b>BF.MADD</b> key value [value ...]</div>


Adds one or more items to a bloom filter. If the specified bloom filter does not exist, a bloom filter is created with the provided name with default properties.

If you want to create a bloom filter with non-default properties, use the [`BF.INSERT`](/commands/bf.insert/) or [`BF.RESERVE`](/commands/bf.reserve/) command.

## Reply

Array of integers (`1` or `0`)

An error will occur if input is invalid, if a non bloom filter key with the same name already exists, if the bloom filter creation / scale out exceeds limits, or if an item is being added to a full non scaling filter.

## Examples

```
127.0.0.1:6379> BF.MADD key item1 item2
1) (integer) 1
2) (integer) 1
127.0.0.1:6379> BF.MADD key item2 item3
1) (integer) 0
2) (integer) 1
127.0.0.1:6379> BF.MADD key_new item1
1) (integer) 1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.madd.md">valkey-doc/commands/bf.madd.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-bloom/blob/main/src/commands/bf.madd.json">valkey-bloom/src/commands/bf.madd.json</a>.</p>
