---
title: BGSAVE
slug: commands/bgsave
description: Asynchronously saves the database(s) to disk.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bgsave.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>BGSAVE</b> [SCHEDULE | CANCEL]</div>


Save the DB in background.

Normally the OK code is immediately returned.
Valkey forks, the parent continues to serve the clients, the child saves the DB
on disk then exits.

An error is returned if there is already a background save running or if there
is another non-background-save process running, specifically an in-progress AOF
rewrite.

If `BGSAVE SCHEDULE` is used, the command will immediately return `OK` when an
AOF rewrite is in progress and schedule the background save to run at the next
opportunity.

If `BGSAVE CANCEL` is used, it will immediately terminate any in-progress RDB save or replication full sync process.
In case a background save is scheduled to run (e.g. using `BGSAVE SCHEDULE` command) the scheduled execution will be 
cancelled as well.

A client may be able to check if the operation succeeded using the [`LASTSAVE`](/commands/lastsave/)
command.

Please refer to the [persistence documentation][tp] for detailed information.

[tp]: /topics/persistence/

## Reply

One of the following:

* `Background saving started`.
* `Background saving scheduled`.

## History

| Version | Change |
|---|---|
| 3.2.2 | Added the `SCHEDULE` option. |
| 8.1.0 | Added the `CANCEL` option. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bgsave.md">valkey-doc/commands/bgsave.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/bgsave.json">valkey/src/commands/bgsave.json</a>.</p>
