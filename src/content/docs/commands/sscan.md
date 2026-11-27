---
title: SSCAN
slug: commands/sscan
description: Iterates over members of a set.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/sscan.md
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Set</li><li>Complexity: O(1) for every call. O(N) for a complete iteration, including enough command calls for the cursor to return back to 0. N is the number of elements inside the collection.</li><li>ACL: @read @set @slow</li></ul>

<div class="syntax"><b>SSCAN</b> key cursor [MATCH pattern] [COUNT count]</div>


See [`SCAN`](/commands/scan/)  for `SSCAN` documentation.

## Reply

Array with two elements:

* The first element is a string that represents an unsigned 64-bit number, the cursor.
* The second element is an array with the names of scanned members.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/sscan.md">valkey-doc/commands/sscan.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sscan.json">valkey/src/commands/sscan.json</a>.</p>
