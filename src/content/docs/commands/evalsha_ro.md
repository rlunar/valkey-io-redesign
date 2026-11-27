---
title: EVALSHA_RO
slug: commands/evalsha_ro
description: Executes a read-only server-side Lua script by SHA1 digest.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/evalsha_ro.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: Depends on the script that is executed.</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>EVALSHA_RO</b> sha1 numkeys [key [key ...]] [arg [arg ...]]</div>


This is a read-only variant of the [`EVALSHA`](/commands/evalsha/) command that cannot execute commands that modify data.

For more information about when to use this command vs `EVALSHA`, please refer to [Read-only scripts](/topics/programmability/#read-only-scripts).

For more information about `EVALSHA` scripts, please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

The return value depends on the script that was executed.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/evalsha_ro.md">valkey-doc/commands/evalsha_ro.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/evalsha_ro.json">valkey/src/commands/evalsha_ro.json</a>.</p>
