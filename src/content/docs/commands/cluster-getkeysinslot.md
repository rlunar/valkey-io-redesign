---
title: CLUSTER GETKEYSINSLOT
slug: commands/cluster-getkeysinslot
description: Returns the key names in a hash slot.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-getkeysinslot.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the number of requested keys</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>CLUSTER GETKEYSINSLOT</b> slot count</div>


The command returns an array of key names stored in the contacted node and
hashing to the specified hash slot in the currently selected database. 
The maximum number of keys to return is specified via the `count` argument, 
so that it is possible for the user of this API to batch-process keys.
Note that this works only when deleting keys, as the same `count` keys are
returned on each call unless removed.

The main usage of this command is during rehashing of cluster slots from one
node to another. The way the rehashing is performed is exposed in the [Valkey
Cluster specification](/topics/cluster-spec/), or in a more simple to digest form, as an appendix
of the [`CLUSTER SETSLOT`](/commands/cluster-setslot/) command documentation.

```
> CLUSTER GETKEYSINSLOT 7000 3
1) "key_39015"
2) "key_89793"
3) "key_92937"
```

## Reply

Array with up to count elements.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-getkeysinslot.md">valkey-doc/commands/cluster-getkeysinslot.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-getkeysinslot.json">valkey/src/commands/cluster-getkeysinslot.json</a>.</p>
