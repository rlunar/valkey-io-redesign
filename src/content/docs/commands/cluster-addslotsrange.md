---
title: CLUSTER ADDSLOTSRANGE
slug: commands/cluster-addslotsrange
description: Assigns new hash slot ranges to a node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-addslotsrange.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the total number of the slots between the start slot and end slot arguments.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER ADDSLOTSRANGE</b> start-slot end-slot [start-slot end-slot ...]</div>


The `CLUSTER ADDSLOTSRANGE` is similar to the [`CLUSTER ADDSLOTS`](/commands/cluster-addslots/) command in that they both assign hash slots to nodes.

The difference between the two commands is that `CLUSTER ADDSLOTS` takes a list of slots to assign to the node, while `CLUSTER ADDSLOTSRANGE` takes a list of slot ranges (specified by start and end slots) to assign to the node.

## Reply

`OK` if the command was successful. Otherwise an error is returned.

## Example

To assign slots 1 2 3 4 5 to the node, the `CLUSTER ADDSLOTS` command is:

    > CLUSTER ADDSLOTS 1 2 3 4 5
    OK

The same operation can be completed with the following `CLUSTER ADDSLOTSRANGE` command:

    > CLUSTER ADDSLOTSRANGE 1 5
    OK


## Usage in Valkey Cluster

This command only works in cluster mode and is useful in the following Valkey Cluster operations:

1. To create a new cluster, `CLUSTER ADDSLOTSRANGE` is used to initially set up primary nodes splitting the available hash slots among them.
2. In order to fix a broken cluster where certain slots are unassigned.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-addslotsrange.md">valkey-doc/commands/cluster-addslotsrange.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-addslotsrange.json">valkey/src/commands/cluster-addslotsrange.json</a>.</p>
