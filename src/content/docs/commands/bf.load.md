---
title: BF.LOAD
slug: commands/bf.load
description: Restores a bloom filter in a single operation. The command is only generated during AOF Rewrite of bloom filters
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bf.load.md
---
<ul class="meta-strip"><li>Valkey Bloom 1.0.0</li><li>Bloom filter</li><li>Complexity: O(N), where N is the capacity</li><li>ACL: @write @bloom</li><li><a href="https://github.com/valkey-io/valkey-bloom">Module repo</a></li></ul>

<div class="syntax"><b>BF.LOAD</b> key dump</div>


Restores a bloom filter from a dump of an existing bloom filter with all of its specific the properties and bit vector dump of sub filter/s. This command is only generated during AOF rewrite to restore a bloom filter in the future.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bf.load.md">valkey-doc/commands/bf.load.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey-bloom/blob/main/src/commands/bf.load.json">valkey-bloom/src/commands/bf.load.json</a>.</p>
