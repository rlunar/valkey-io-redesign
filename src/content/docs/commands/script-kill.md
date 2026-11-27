---
title: SCRIPT KILL
slug: commands/script-kill
description: Terminates a server-side Lua script during execution.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/script-kill.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Scripting and Functions</li><li>Complexity: O(1)</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>SCRIPT KILL</b></div>


Kills the currently executing [`EVAL`](/commands/eval/) script, assuming no write operation was yet
performed by the script.

This command is mainly useful to kill a script that is running for too much
time(for instance, because it entered an infinite loop because of a bug).
The script will be killed, and the client currently blocked into EVAL will see
the command returning with an error.

If the script has already performed write operations, it can not be killed in this
way because it would violate Lua's script atomicity contract.
In such a case, only [`SHUTDOWN NOSAVE`](/commands/shutdown/) can kill the script, killing
the Valkey process in a hard way and preventing it from persisting with half-written
information.

For more information about `EVAL` scripts please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/script-kill.md">valkey-doc/commands/script-kill.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/script-kill.json">valkey/src/commands/script-kill.json</a>.</p>
