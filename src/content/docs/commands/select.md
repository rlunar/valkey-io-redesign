---
title: SELECT
slug: commands/select
description: Changes the selected database.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/select.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>SELECT</b> index</div>


Select the Valkey logical database having the specified zero-based numeric index.
New connections always use the database 0.

By default, Valkey provides 16 logical databases, indexed from `0` to `15`.
You can increase this number by setting the `databases` parameter in the configuration file.
This change must be made at startup and cannot be modified at runtime.

Selectable Valkey databases are a form of namespacing: all databases are still persisted in the same RDB / AOF file. However different databases can have keys with the same name, and commands like [`FLUSHDB`](/commands/flushdb/), [`SWAPDB`](/commands/swapdb/) or [`RANDOMKEY`](/commands/randomkey/) work on specific databases.

In practical terms, Valkey databases should be used to separate different keys belonging to the same application (if needed), and not to use a single Valkey instance for multiple unrelated applications.

Valkey 9.0 and later supports multiple databases in cluster mode. You can use `SELECT <dbid>`  to switch between them.

Since the currently selected database is a property of the connection, clients should track the currently selected database and re-select it on reconnection.

While there is no dedicated command to query the currently selected database for a connection, you can infer it from the output of [`CLIENT LIST`](/commands/client-list/) or [`CLIENT INFO`](/commands/client-info/), where each client entry includes the `db=N` field indicating the selected database.

Access to a database can be restricted with ACL [database permissions](/topics/acl/#database-permissions). New connections always start in database 0 even when the authenticated user is not allowed to access database 0; in that case the client must issue `SELECT` to switch to an allowed database before running any command that accesses the keyspace. If the user does not have access to the target database, `SELECT` fails with a `NOPERM` error and the event is recorded in [`ACL LOG`](/commands/acl-log/).

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/select.md">valkey-doc/commands/select.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/select.json">valkey/src/commands/select.json</a>.</p>
