---
title: CLUSTER SLAVES
slug: commands/cluster-slaves
description: Lists the replica nodes of a primary node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-slaves.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the number of replicas.</li><li>ACL: @admin @dangerous @slow</li><li>Deprecated since 5.0.0</li></ul>

<div class="syntax"><b>CLUSTER SLAVES</b> node-id</div>

:::caution[Deprecated]
Instead of `CLUSTER SLAVES`, use `CLUSTER REPLICAS`.
:::

**A note about the word slave used in this man page and command name**: the Valkey project no longer uses the words "master" and "slave". Please use the new command `CLUSTER REPLICAS`. The command `CLUSTER SLAVES` will continue to work for backward compatibility.

The command provides a list of replica nodes replicating from the specified
primary node. The list is provided in the same format used by `CLUSTER NODES` (please refer to its documentation for the specification of the format).

The command will fail if the specified node is not known or if it is not
a primary according to the node table of the node receiving the command.

Note that if a replica is added, moved, or removed from a given primary node,
and we ask `CLUSTER SLAVES` to a node that has not yet received the
configuration update, it may show stale information. However eventually
(in a matter of seconds if there are no network partitions) all the nodes
will agree about the set of nodes associated with a given primary.

## Reply

Array of replica nodes replicating from the specified primary node provided in the same format used by `CLUSTER NODES`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-slaves.md">valkey-doc/commands/cluster-slaves.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-slaves.json">valkey/src/commands/cluster-slaves.json</a>.</p>
