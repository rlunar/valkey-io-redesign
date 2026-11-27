---
title: HSCAN
slug: commands/hscan
description: Iterates over fields and values of a hash.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hscan.md
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Hash</li><li>Complexity: O(1) for every call. O(N) for a complete iteration, including enough command calls for the cursor to return back to 0. N is the number of elements inside the collection.</li><li>ACL: @hash @read @slow</li></ul>

<div class="syntax"><b>HSCAN</b> key cursor [MATCH pattern] [COUNT count] [NOVALUES]</div>


See [`SCAN`](/commands/scan/) for `HSCAN` documentation.

## Reply

Two-element array.

* The first element is a string that represents an unsigned 64-bit number, the cursor.
* The second element is an array of field/value pairs that were scanned. When `NOVALUES` option is on, a list of keys from the hash.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hscan.md">valkey-doc/commands/hscan.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hscan.json">valkey/src/commands/hscan.json</a>.</p>
