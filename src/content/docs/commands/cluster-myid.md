---
title: CLUSTER MYID
slug: commands/cluster-myid
description: Returns the ID of a node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-myid.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>CLUSTER MYID</b></div>


Returns the node's id.

The `CLUSTER MYID` command returns the unique, auto-generated identifier that is associated with the connected cluster node.

## Reply

String: the node ID.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-myid.md">valkey-doc/commands/cluster-myid.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-myid.json">valkey/src/commands/cluster-myid.json</a>.</p>
