---
title: CLUSTER MIGRATESLOTS
slug: commands/cluster-migrateslots
description: Migrate the given slots from this node to the specified nodes.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/cluster-migrateslots.md
---
<ul class="meta-strip"><li>Since 9.0.0</li><li>Cluster</li><li>Complexity: O(N) where N is the total number of the slots between all start slot and end slot arguments.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CLUSTER MIGRATESLOTS</b> SLOTSRANGE start-slot end-slot [start-slot end-slot ...] NODE node-id [AUTH username password] [SLOTSRANGE start-slot end-slot [start-slot end-slot ...] NODE node-id [AUTH username password] ...]</div>


`CLUSTER MIGRATESLOTS` initiates an asynchronous migration of the designated
slot range(s) to the specified target node using
[atomic slot migration](/topics/atomic-slot-migration/).

This command allows for many slot ranges in a single migration through repeated
start and end slot pairs within the `SLOTSRANGE` block. It also supports
multiple migrations in one command, through repeated `SLOTSRANGE` and `NODE`
blocks. For example:

```
CLUSTER MIGRATESLOTS SLOTSRANGE 0 9 20 29 NODE <target A> SLOTSRANGE 10 19 NODE <target B>
```

Initiates two slot migration jobs, one to `<target A>` with 20 slots (0-9
inclusive, 20-29 inclusive) and another to `<target B>` with 10 slots (10-19
inclusive).

`OK` is returned if all slot migrations are successfully initiated, otherwise an
error message is returned and no slot migrations are initiated.

To check on the progress of the slot migration, use the
[`CLUSTER GETSLOTMIGRATIONS`](/commands/cluster-getslotmigrations/) command.

To cancel the slot migration jobs, use the [`CLUSTER CANCELSLOTMIGRATIONS`](/commands/cluster-cancelslotmigrations/) command.

Because slot migrations may move keys belonging to any database, the caller
must have ACL access to all databases (the `alldbs` rule). See
[database permissions](/topics/acl/#database-permissions).

## Options

* `AUTH <username> <password>` -- Authenticate to the preceding `NODE` with the
  given username and password pair. Each `NODE` takes its own `AUTH`.
  The `username` can be set to `default` when the target uses `requirepass`.
  If `AUTH` is omitted, the source node's configured `primaryuser` and
  `primaryauth` credentials are used.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/cluster-migrateslots.md">valkey-doc/commands/cluster-migrateslots.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/cluster-migrateslots.json">valkey/src/commands/cluster-migrateslots.json</a>.</p>
