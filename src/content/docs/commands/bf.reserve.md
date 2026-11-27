---
title: BF.RESERVE
slug: commands/bf.reserve
description: Creates an empty bloom filter with the specified properties
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bf.reserve.md
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(1)</li><li>ACL: @fast @write @bloom</li><li><a href="https://github.com/valkey-io/valkey-bloom">Module repo</a></li></ul>

<div class="syntax"><b>BF.RESERVE</b> key error_rate capacity [EXPANSION expansion] [NONSCALING]</div>


Creates an empty bloom filter with the specified capacity and false positive rate. By default, a scaling filter is created with the default expansion rate.

To specify the scaling / non scaling nature of the bloom filter, use the options: `NONSCALING` or `SCALING <expansion rate>`. It is invalid to provide both options together.

## Reserve fields

* error_rate - The false positive rate of the bloom filter
* capacity -  The number of unique items that would need to be added before a scale out occurs or (non scaling) before it rejects addition of unique items. 
* EXPANSION expansion - This option will specify the bloom filter as scaling and controls the size of the sub filter that will be created upon scale out / expansion of the bloom filter.
* NONSCALING - This option will configure the bloom filter as non scaling; it cannot expand / scale beyond its specified capacity.

## Reply

`OK`.

An error will occur if input is invalid, if a key with the same name already exists, or if the bloom filter creation exceeds limits.

## Examples

```
127.0.0.1:6379> BF.RESERVE key 0.01 1000
OK
127.0.0.1:6379> BF.RESERVE key 0.1 1000000
(error) ERR item exists
```
```
127.0.0.1:6379> BF.RESERVE bf_expansion 0.0001 5000 EXPANSION 3
OK
```
```
127.0.0.1:6379> BF.RESERVE bf_nonscaling 0.0001 5000 NONSCALING
OK
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.reserve.md">valkey-doc/commands/bf.reserve.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-bloom/blob/main/src/commands/bf.reserve.json">valkey-bloom/src/commands/bf.reserve.json</a>.</p>
