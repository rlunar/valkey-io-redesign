---
title: CLUSTER MYID
slug: commands/cluster-myid
description: Returns the ID of a node.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>CLUSTER MYID</b></div>


Returns the node's id.

The `CLUSTER MYID` command returns the unique, auto-generated identifier that is associated with the connected cluster node.

## Reply

String: the node ID.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-myid.md">valkey-doc/commands/cluster-myid.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
