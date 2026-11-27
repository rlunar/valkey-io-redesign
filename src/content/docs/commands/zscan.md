---
title: ZSCAN
slug: commands/zscan
description: Iterates over members and scores of a sorted set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/zscan.md
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Sorted Set</li><li>Complexity: O(1) for every call. O(N) for a complete iteration, including enough command calls for the cursor to return back to 0. N is the number of elements inside the collection.</li><li>ACL: @read @slow @sortedset</li></ul>

<div class="syntax"><b>ZSCAN</b> key cursor [MATCH pattern] [COUNT count] [NOSCORES]</div>


See [`SCAN`](/commands/scan/)  for `ZSCAN` documentation.

## Reply

Two-element array.

* The first element is a string that represents an unsigned 64-bit number, the cursor.
* The second element is an array of member/score pairs that were scanned. When `NOSCORES` option is on, a list of members from the sorted set.

## History

| Version | Change |
|---|---|
| 8.0.0 | Added noscores option. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/zscan.md">valkey-doc/commands/zscan.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/zscan.json">valkey/src/commands/zscan.json</a>.</p>
