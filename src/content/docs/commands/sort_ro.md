---
title: SORT_RO
slug: commands/sort_ro
description: Returns the sorted elements of a list, a set, or a sorted set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/sort_ro.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Generic</li><li>Complexity: O(N+M*log(M)) where N is the number of elements in the list or set to sort, and M the number of returned elements. When the elements are not sorted, complexity is O(N).</li><li>ACL: @dangerous @list @read @set @slow @sortedset</li></ul>

<div class="syntax"><b>SORT_RO</b> key [BY by-pattern] [LIMIT offset count] [GET get-pattern [GET get-pattern ...]] [ASC | DESC] [ALPHA]</div>


Read-only variant of the [`SORT`](/commands/sort/) command. It is exactly like the original `SORT` but refuses the `STORE` option and can safely be used in read-only replicas.

Since the original `SORT` has a `STORE` option it is technically flagged as a writing command in the Valkey command table. For this reason read-only replicas in a Valkey Cluster will redirect it to the primary instance even if the connection is in read-only mode (see the [`READONLY`](/commands/readonly/) command of Valkey Cluster).

The `SORT_RO` variant was introduced in order to allow `SORT` behavior in read-only replicas without breaking compatibility on command flags.

See original `SORT` for more details.

## Reply

Array of sorted elements.

## Examples

```
SORT_RO mylist BY weight_*->fieldname GET object_*->fieldname
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/sort_ro.md">valkey-doc/commands/sort_ro.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sort_ro.json">valkey/src/commands/sort_ro.json</a>.</p>
