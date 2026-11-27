---
title: FLUSHALL
slug: commands/flushall
description: Removes all keys from all databases.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/flushall.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Server</li><li>Complexity: O(N) where N is the total number of keys in all databases</li><li>ACL: @dangerous @keyspace @slow @write</li></ul>

<div class="syntax"><b>FLUSHALL</b> [ASYNC | SYNC]</div>


Delete all the keys of all the existing databases, not just the currently selected one.
This command never fails.

By default, `FLUSHALL` will synchronously flush all the databases.
Setting the **lazyfree-lazy-user-flush** configuration directive to "yes" changes the default flush mode to asynchronous.

It is possible to use one of the following modifiers to dictate the flushing mode explicitly:

* `ASYNC`: flushes the databases asynchronously
* `SYNC`: flushes the databases synchronously

Note: an asynchronous `FLUSHALL` command only deletes keys that were present at the time the command was invoked. Keys created during an asynchronous flush will be unaffected.

Because `FLUSHALL` operates on every database, the caller must have ACL access
to all databases (the `alldbs` rule). See
[database permissions](/topics/acl/#database-permissions).

## Reply

`OK`.

## History

| Version | Change |
|---|---|
| 4.0.0 | Added the `ASYNC` flushing mode modifier. |
| 6.2.0 | Added the `SYNC` flushing mode modifier. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/flushall.md">valkey-doc/commands/flushall.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/flushall.json">valkey/src/commands/flushall.json</a>.</p>
