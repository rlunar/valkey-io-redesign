---
title: CLUSTER RESET
slug: commands/cluster-reset
description: Resets a node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-reset.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the number of known nodes. The command may execute a FLUSHALL as a side effect.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER RESET</b> [HARD | SOFT]</div>


Reset a Valkey Cluster node, in a more or less drastic way depending on the
reset type, that can be **hard** or **soft**. Note that this command
**does not work for primaries if they hold one or more keys**, in that case
to completely reset a primary node keys must be removed first, e.g. by using [`FLUSHALL`](/commands/flushall/) first,
and then `CLUSTER RESET`.

Effects on the node:

1. All the other nodes in the cluster are forgotten.
2. All the assigned / open slots are reset, so the slots-to-nodes mapping is totally cleared.
3. If the node is a replica it is turned into an (empty) primary. Its dataset is flushed, so at the end the node will be an empty primary.
4. **Hard reset only**: a new Node ID is generated.
5. **Hard reset only**: `currentEpoch` and `configEpoch` vars are set to 0.
6. The new configuration is persisted on disk in the node cluster configuration file.

This command is mainly useful to re-provision a Valkey Cluster node
in order to be used in the context of a new, different cluster. The command
is also extensively used by the Valkey Cluster testing framework in order to
reset the state of the cluster every time a new test unit is executed.

If no reset type is specified, the default is **soft**.

## Reply

`OK` if the command was successful. Otherwise an error is returned.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-reset.md">valkey-doc/commands/cluster-reset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-reset.json">valkey/src/commands/cluster-reset.json</a>.</p>
