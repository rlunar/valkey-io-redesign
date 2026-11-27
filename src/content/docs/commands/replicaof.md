---
title: REPLICAOF
slug: commands/replicaof
description: Configures a server as replica of another, or promotes it to a primary.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/replicaof.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>REPLICAOF</b> &lt;host port | NO ONE&gt;</div>


The `REPLICAOF` command can change the replication settings of a replica on the fly.
It's not allowed in cluster mode. In Valkey Cluster, use [`CLUSTER REPLICATE`](/commands/cluster-replicate/) instead.

If a Valkey server is already acting as replica, the command `REPLICAOF` NO ONE will turn off the replication, turning the Valkey server into a PRIMARY.  In the proper form `REPLICAOF` hostname port will make the server a replica of another server listening at the specified hostname and port.

If a server is already a replica of some primary, `REPLICAOF` hostname port will stop the replication against the old server and start the synchronization against the new one, discarding the old dataset.

The form `REPLICAOF` NO ONE will stop replication, turning the server into a MASTER, but will not discard the replication. So, if the old primary stops working, it is possible to turn the replica into a primary and set the application to use this new primary in read/write. Later when the other Valkey server is fixed, it can be reconfigured to work as a replica.

## Reply

`OK`.

## Examples

```
> REPLICAOF NO ONE
"OK"

> REPLICAOF 127.0.0.1 6799
"OK"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/replicaof.md">valkey-doc/commands/replicaof.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/replicaof.json">valkey/src/commands/replicaof.json</a>.</p>
