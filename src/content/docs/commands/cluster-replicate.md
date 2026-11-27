---
title: CLUSTER REPLICATE
slug: commands/cluster-replicate
description: Configures a node as replica of a primary node or detaches a replica from its primary.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-replicate.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER REPLICATE</b> &lt;node-id | NO ONE&gt;</div>


The command reconfigures a node as a replica of the specified primary.
It's the cluster mode counterpart of [`REPLICAOF`](/commands/replicaof/).
If the node receiving the command is an *empty primary*, as a side effect
of the command, the node role is changed from primary to replica.

Once a node is turned into the replica of another primary node, there is no need
to inform the other cluster nodes about the change: heartbeat packets exchanged
between nodes will propagate the new configuration automatically.

A replica will always accept the command, assuming that:

1. The specified node ID exists in its nodes table.
2. The specified node ID does not identify the instance we are sending the command to.
3. The specified node ID is a primary.

If the node receiving the command is not already a replica, but is a primary,
the command will only succeed, and the node will be converted into a replica,
only if the following additional conditions are met:

1. The node is not serving any hash slots.
2. The node is empty, no keys are stored at all in the key space.

If the command succeeds the new replica will immediately try to contact its primary in order to replicate from it.

## Reply

`OK` if the command was successful. Otherwise an error is returned.

## History

| Version | Change |
|---|---|
| 9.0.0 | Added support of 'NO ONE' arg instead of <node-id> resulting into detaching replica from primary node. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-replicate.md">valkey-doc/commands/cluster-replicate.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-replicate.json">valkey/src/commands/cluster-replicate.json</a>.</p>
