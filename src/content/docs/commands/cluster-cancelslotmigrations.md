---
title: CLUSTER CANCELSLOTMIGRATIONS
slug: commands/cluster-cancelslotmigrations
description: Cancel all current ongoing slot migration operations.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-cancelslotmigrations.md
---
<ul class="meta-strip"><li>Since 9.0.0</li><li>Cluster</li><li>Complexity: O(N), where N is the number of slot migration operations being cancelled.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER CANCELSLOTMIGRATIONS</b></div>


`CLUSTER CANCELSLOTMIGRATIONS` cancels all in progress
[atomic slot migrations](/topics/atomic-slot-migration/) initiated through
[`CLUSTER MIGRATESLOTS`](/commands/cluster-migrateslots/).

Only slot migrations initiated on this node are cancelled. If this node is the
target of a slot migration, the cancellation must be performed on the source
node.

Because the migrations being cancelled may touch keys in any database, the
caller must have ACL access to all databases (the `alldbs` rule). See
[database permissions](/topics/acl/#database-permissions).

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-cancelslotmigrations.md">valkey-doc/commands/cluster-cancelslotmigrations.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-cancelslotmigrations.json">valkey/src/commands/cluster-cancelslotmigrations.json</a>.</p>
