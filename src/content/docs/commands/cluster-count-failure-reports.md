---
title: CLUSTER COUNT-FAILURE-REPORTS
slug: commands/cluster-count-failure-reports
description: Returns the number of active failure reports for a node. No new reports are created once the node is marked as failed.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-count-failure-reports.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the number of failure reports</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER COUNT-FAILURE-REPORTS</b> node-id</div>


The command returns the number of *failure reports* for the specified node.
Failure reports are the way Valkey Cluster uses in order to promote a
`PFAIL` state, that means a node is not reachable, to a `FAIL` state,
that means that the majority of primaries in the cluster agreed within
a window of time that the node is not reachable.

A few more details:

* A node flags another node with `PFAIL` when the node is not reachable for a time greater than the configured *node timeout*, which is a fundamental configuration parameter of a Valkey Cluster.
* Nodes in `PFAIL` state are provided in gossip sections of heartbeat packets.
* Every time a node processes gossip packets from other nodes, it creates (and refreshes the TTL if needed) **failure reports**, remembering that a given node said another given node is in `PFAIL` condition. However, once a node has been marked `FAIL`, additional failure reports are ignored.
* Each failure report has a time to live of two times the *node timeout* time.
* If at a given time a node has another node flagged with `PFAIL`, and at the same time collected the majority of other primary nodes *failure reports* about this node (including itself if it is a primary), then it elevates the failure state of the node from `PFAIL` to `FAIL`, and broadcasts a message forcing all the nodes that can be reached to flag the node as `FAIL`.

This command returns the number of failure reports for the current node which are currently not expired (so received within two times the *node timeout* time). The count does not include what the node we are asking this count believes about the node ID we pass as argument, the count *only* includes the failure reports the node received from other nodes.

This command is mainly useful for debugging, when the failure detector of
Valkey Cluster is not operating as we believe it should.

## Reply

Integer: the number of active failure reports for the node.

## History

| Version | Change |
|---|---|
| 9.0.0 | Ignore additional failure reports for a node which has been marked as failed. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-count-failure-reports.md">valkey-doc/commands/cluster-count-failure-reports.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-count-failure-reports.json">valkey/src/commands/cluster-count-failure-reports.json</a>.</p>
