---
title: CLUSTER BUMPEPOCH
slug: commands/cluster-bumpepoch
description: Advances the cluster config epoch.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-bumpepoch.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER BUMPEPOCH</b></div>


Advances the cluster config epoch.

The `CLUSTER BUMPEPOCH` command triggers an increment to the cluster's config epoch from the connected node. The epoch will be incremented if the node's config epoch is zero, or if it is less than the cluster's greatest epoch.

**Note:** config epoch management is performed internally by the cluster, and relies on obtaining a consensus of nodes. The `CLUSTER BUMPEPOCH` attempts to increment the config epoch **WITHOUT** getting the consensus, so using it may violate the "last failover wins" rule. Use it with caution.

## Reply

One of the following:

* `BUMPED <epoch>` if the epoch was incremented.
* `STILL <epoch>` if the node already has the greatest configured epoch in the cluster.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-bumpepoch.md">valkey-doc/commands/cluster-bumpepoch.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-bumpepoch.json">valkey/src/commands/cluster-bumpepoch.json</a>.</p>
