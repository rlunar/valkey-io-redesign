---
title: CLUSTER DELSLOTS
slug: commands/cluster-delslots
description: Sets hash slots as unbound for a node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-delslots.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the total number of hash slot arguments</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER DELSLOTS</b> slot [slot ...]</div>


In Valkey Cluster, each node keeps track of which primary is serving
a particular hash slot.

The `CLUSTER DELSLOTS` command asks a particular Valkey Cluster node to
forget which primary is serving the hash slots specified as arguments.

In the context of a node that has received a `CLUSTER DELSLOTS` command and
has consequently removed the associations for the passed hash slots,
we say those hash slots are *unbound*. Note that the existence of
unbound hash slots occurs naturally when a node has not been
configured to handle them (something that can be done with the
[`CLUSTER ADDSLOTS`](/commands/cluster-addslots/) command) and if it has not received any information about
who owns those hash slots (something that it can learn from heartbeat
or update messages).

If a node with unbound hash slots receives a heartbeat packet from
another node that claims to be the owner of some of those hash
slots, the association is established instantly. Moreover, if a
heartbeat or update message is received with a configuration epoch
greater than the node's own, the association is re-established.

However, note that:

1. The command only works if all the specified slots are already
associated with some node.
2. The command fails if the same slot is specified multiple times.
3. As a side effect of the command execution, the node may go into
*down* state because not all hash slots are covered.

## Reply

`OK` if the command was successful. Otherwise an error is returned.

## Example

The following command removes the association for slots 5000 and
5001 from the node receiving the command:

    > CLUSTER DELSLOTS 5000 5001
    OK

## Usage in Valkey Cluster

This command only works in cluster mode and may be useful for
debugging and in order to manually orchestrate a cluster configuration
when a new cluster is created. It is currently not used by `valkey-cli`,
and mainly exists for API completeness.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-delslots.md">valkey-doc/commands/cluster-delslots.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-delslots.json">valkey/src/commands/cluster-delslots.json</a>.</p>
