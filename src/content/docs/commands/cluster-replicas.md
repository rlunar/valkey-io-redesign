---
title: CLUSTER REPLICAS
slug: commands/cluster-replicas
description: Lists the replica nodes of a primary node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-replicas.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the number of replicas.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER REPLICAS</b> node-id</div>


The command provides a list of replica nodes replicating from the specified
primary node. The list is provided in the same format used by [`CLUSTER NODES`](/commands/cluster-nodes/) (please refer to its documentation for the specification of the format).

The command will fail if the specified node is not known or if it is not
a primary according to the node table of the node receiving the command.

Note that if a replica is added, moved, or removed from a given primary node,
and we ask `CLUSTER REPLICAS` to a node that has not yet received the
configuration update, it may show stale information. However eventually
(in a matter of seconds if there are no network partitions) all the nodes
will agree about the set of nodes associated with a given primary.

## Reply

Array of replica nodes replicating from the specified primary node provided in the same format used by `CLUSTER NODES`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-replicas.md">valkey-doc/commands/cluster-replicas.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-replicas.json">valkey/src/commands/cluster-replicas.json</a>.</p>
