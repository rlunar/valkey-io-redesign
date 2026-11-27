---
title: BF.MEXISTS
slug: commands/bf.mexists
description: Determines if the bloom filter contains one or more items
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bf.mexists.md
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(K * N), where N is the number of hash functions used by the bloom filter and K is the number of items</li><li>ACL: @read @fast @bloom</li><li><a href="https://github.com/valkey-io/valkey-bloom">Module repo</a></li></ul>

<div class="syntax"><b>BF.MEXISTS</b> key value [value ...]</div>


Determines if the provided item/s have been added to a bloom filter previously.

A Bloom filter has two possible responses when you check if an item exists:

* 0 - The item definitely does not exist since with bloom filters, false negatives are not possible.

* 1 - The item exists with a given false positive (`fp`) percentage. There is an `fp` rate % chance that the item does not exist. You can create bloom filters with a more strict false positive rate as needed.

## Reply

Array of integers (`1` or `0`)

## Examples

```
127.0.0.1:6379> BF.MADD key item1 item2
1) (integer) 1
2) (integer) 1
127.0.0.1:6379> BF.MEXISTS key item1 item2 item3
1) (integer) 1
2) (integer) 1
3) (integer) 0
127.0.0.1:6379> BF.MEXISTS key item1
1) (integer) 1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.mexists.md">valkey-doc/commands/bf.mexists.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-bloom/blob/main/src/commands/bf.mexists.json">valkey-bloom/src/commands/bf.mexists.json</a>.</p>
