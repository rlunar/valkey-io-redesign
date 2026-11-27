---
title: BF.EXISTS
slug: commands/bf.exists
description: Determines if the bloom filter contains the specified item
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bf.exists.md
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(N), where N is the number of hash functions used by the bloom filter.</li><li>ACL: @read @fast @bloom</li><li><a href="https://github.com/valkey-io/valkey-bloom">Module repo</a></li></ul>

<div class="syntax"><b>BF.EXISTS</b> key value</div>


Determines if an item has been added to the bloom filter previously. 

A bloom filter has two possible responses when you check if an item exists:

* 0 - The item definitely does not exist since with bloom filters, false negatives are not possible.

* 1 - The item exists with a given false positive (`fp`) percentage. There is an `fp` rate % chance that the item does not exist. You can create bloom filters with a more strict false positive rate as needed.

## Reply

One of the following:

* Integer: `1` if the item exists in the bloom filter
* Integer: `0` if the bloom filter does not exist or the item has not been added to the bloom filter

## Examples

```
127.0.0.1:6379> BF.ADD key val
(integer) 1
127.0.0.1:6379> BF.EXISTS key val
(integer) 1
127.0.0.1:6379> BF.EXISTS key nonexistent
(integer) 0
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.exists.md">valkey-doc/commands/bf.exists.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-bloom/blob/main/src/commands/bf.exists.json">valkey-bloom/src/commands/bf.exists.json</a>.</p>
