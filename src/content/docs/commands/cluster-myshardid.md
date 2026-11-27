---
title: CLUSTER MYSHARDID
slug: commands/cluster-myshardid
description: Returns the shard ID of a node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-myshardid.md
---
<ul class="meta-strip"><li>Since 7.2.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>CLUSTER MYSHARDID</b></div>


Returns the node's shard id.

The `CLUSTER MYSHARDID` command returns the unique, auto-generated identifier that is associated with the shard to which the connected cluster node belongs.

## Reply

String: the node's shard ID.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-myshardid.md">valkey-doc/commands/cluster-myshardid.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-myshardid.json">valkey/src/commands/cluster-myshardid.json</a>.</p>
