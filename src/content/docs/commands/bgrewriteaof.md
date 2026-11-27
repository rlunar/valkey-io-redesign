---
title: BGREWRITEAOF
slug: commands/bgrewriteaof
description: Asynchronously rewrites the append-only file to disk.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/bgrewriteaof.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>BGREWRITEAOF</b></div>


Instruct Valkey to start an [Append Only File][tpaof] rewrite process.
The rewrite will create a small optimized version of the current Append Only
File.

[tpaof]: /topics/persistence/#append-only-file

If `BGREWRITEAOF` fails, no data gets lost as the old AOF will be untouched.

The rewrite will be only triggered by Valkey if there is not already a background
process doing persistence.

Specifically:

* If a Valkey child is creating a snapshot on disk, the AOF rewrite is _scheduled_ but not started until the saving child producing the RDB file terminates. In this case the `BGREWRITEAOF` will still return a positive status reply, but with an appropriate message.  You can check if an AOF rewrite is scheduled looking at the [`INFO`](/commands/info/) command.
* If an AOF rewrite is already in progress the command returns an error and no
  AOF rewrite will be scheduled for a later time.
* If the AOF rewrite could start, but the attempt at starting it fails (for instance because of an error in creating the child process), an error is returned to the caller.

The AOF rewrite is automatically triggered by Valkey, however the
`BGREWRITEAOF` command can be used to trigger a rewrite at any time.

Please refer to the [persistence documentation][tp] for detailed information.

[tp]: /topics/persistence/

## Reply

Simple string indicating that the rewriting started or is about to start ASAP when the call is executed with success.

The command may reply with an error in certain cases, as documented above.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/bgrewriteaof.md">valkey-doc/commands/bgrewriteaof.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/bgrewriteaof.json">valkey/src/commands/bgrewriteaof.json</a>.</p>
