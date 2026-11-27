---
title: CLUSTER COUNTKEYSINSLOT
slug: commands/cluster-countkeysinslot
description: Returns the number of keys in a hash slot.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-countkeysinslot.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>CLUSTER COUNTKEYSINSLOT</b> slot</div>


Returns the number of keys in the specified Valkey Cluster hash slot in the
currently selected database. The command only queries the local data set, 
so contacting a node that is not serving the specified hash slot will always 
result in a count of zero being returned.


```
> CLUSTER COUNTKEYSINSLOT 7000
(integer) 50341
```

## Reply

Integer: The number of keys in the specified hash slot, or an error if the hash slot is invalid.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-countkeysinslot.md">valkey-doc/commands/cluster-countkeysinslot.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-countkeysinslot.json">valkey/src/commands/cluster-countkeysinslot.json</a>.</p>
