---
title: CLUSTER DELSLOTSRANGE
slug: commands/cluster-delslotsrange
description: Sets hash slot ranges as unbound for a node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-delslotsrange.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the total number of the slots between the start slot and end slot arguments.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER DELSLOTSRANGE</b> start-slot end-slot [start-slot end-slot ...]</div>


The `CLUSTER DELSLOTSRANGE` command is similar to the [`CLUSTER DELSLOTS`](/commands/cluster-delslots/) command in that they both remove hash slots from the node.
The difference is that `CLUSTER DELSLOTS` takes a list of hash slots to remove from the node, while `CLUSTER DELSLOTSRANGE` takes a list of slot ranges (specified by start and end slots) to remove from the node.

## Reply

`OK` if the command was successful. Otherwise an error is returned.

## Example

To remove slots 1 2 3 4 5 from the node, the `CLUSTER DELSLOTS` command is:

    > CLUSTER DELSLOTS 1 2 3 4 5
    OK

The same operation can be completed with the following `CLUSTER DELSLOTSRANGE` command:

    > CLUSTER DELSLOTSRANGE 1 5
    OK

However, note that:

1. The command only works if all the specified slots are already associated with the node.
2. The command fails if the same slot is specified multiple times.
3. As a side effect of the command execution, the node may go into *down* state because not all hash slots are covered.

## Usage in Valkey Cluster

This command only works in cluster mode and may be useful for
debugging and in order to manually orchestrate a cluster configuration
when a new cluster is created. It is currently not used by `valkey-cli`,
and mainly exists for API completeness.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-delslotsrange.md">valkey-doc/commands/cluster-delslotsrange.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-delslotsrange.json">valkey/src/commands/cluster-delslotsrange.json</a>.</p>
