---
title: CLUSTER SAVECONFIG
slug: commands/cluster-saveconfig
description: Forces a node to save the cluster configuration to disk.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-saveconfig.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER SAVECONFIG</b></div>


Forces a node to save the `nodes.conf` configuration on disk. Before returning,
the command calls `fsync(2)` in order to make sure the configuration is
flushed on the computer disk.

This command is mainly used in the event a `nodes.conf` node state file
gets lost / deleted for some reason, and we want to generate it again from
scratch. It can also be useful in case of mundane alterations of a node cluster
configuration via the `CLUSTER` command in order to ensure the new configuration
is persisted on disk, however all the commands should normally be able to
auto schedule to persist the configuration on disk when it is important
to do so for the correctness of the system in the event of a restart.

## Reply

`OK` if the command was successful. Otherwise an error is returned.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-saveconfig.md">valkey-doc/commands/cluster-saveconfig.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-saveconfig.json">valkey/src/commands/cluster-saveconfig.json</a>.</p>
