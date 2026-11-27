---
title: CLUSTER FLUSHSLOTS
slug: commands/cluster-flushslots
description: Deletes all slots information from a node.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER FLUSHSLOTS</b></div>


Deletes all slots from a node.

The `CLUSTER FLUSHSLOTS` deletes all information about slots from the connected node. It can only be called when the database is empty.

## Reply

`OK`.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-flushslots.md">valkey-doc/commands/cluster-flushslots.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
