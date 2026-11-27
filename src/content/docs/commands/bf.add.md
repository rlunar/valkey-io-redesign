---
title: BF.ADD
slug: commands/bf.add
description: Add a single item to a bloom filter. The bloom filter is created if it doesn't exist
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bf.add.md
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(N), where N is the number of hash functions used by the bloom filter.</li><li>ACL: @fast @write @bloom</li><li><a href="https://github.com/valkey-io/valkey-bloom">Module repo</a></li></ul>

<div class="syntax"><b>BF.ADD</b> key value</div>


Adds a single item to a bloom filter. If the specified bloom filter does not exist, a bloom filter is created with the provided name with default properties.

To add multiple items to a bloom filter, you can use the [`BF.MADD`](/commands/bf.madd/) or [`BF.INSERT`](/commands/bf.insert/) commands.

To create a bloom filter with non-default properties, use the [`BF.INSERT`](/commands/bf.insert/) or [`BF.RESERVE`](/commands/bf.reserve/) command.

## Reply

One of the following:

* Integer: `1` if the item was successfully added
* Integer: `0` if the item already existed in the bloom filter

An error will occur if input is invalid, if a non bloom filter key with the same name already exists, if the bloom filter creation / scale out exceeds limits, or if an item is being added to a full non scaling filter.

## Examples

```
127.0.0.1:6379> BF.ADD key val
(integer) 1
127.0.0.1:6379> BF.ADD key val
(integer) 0
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.add.md">valkey-doc/commands/bf.add.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-bloom/blob/main/src/commands/bf.add.json">valkey-bloom/src/commands/bf.add.json</a>.</p>
