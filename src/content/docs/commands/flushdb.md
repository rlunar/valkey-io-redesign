---
title: FLUSHDB
slug: commands/flushdb
description: Removes all keys from the current database.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/flushdb.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Server</li><li>Complexity: O(N) where N is the number of keys in the selected database</li><li>ACL: @dangerous @keyspace @slow @write</li></ul>

<div class="syntax"><b>FLUSHDB</b> [ASYNC | SYNC]</div>


Delete all the keys of the currently selected DB.
This command never fails.

By default, `FLUSHDB` will synchronously flush all keys from the database.
Setting the **lazyfree-lazy-user-flush** configuration directive to "yes" changes the default flush mode to asynchronous.

It is possible to use one of the following modifiers to dictate the flushing mode explicitly:

* `ASYNC`: flushes the database asynchronously
* `!SYNC`: flushes the database synchronously

Note: an asynchronous `FLUSHDB` command only deletes keys that were present at the time the command was invoked. Keys created during an asynchronous flush will be unaffected.

## Reply

`OK`.

## History

| Version | Change |
|---|---|
| 4.0.0 | Added the `ASYNC` flushing mode modifier. |
| 6.2.0 | Added the `SYNC` flushing mode modifier. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/flushdb.md">valkey-doc/commands/flushdb.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/flushdb.json">valkey/src/commands/flushdb.json</a>.</p>
