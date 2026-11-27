---
title: EVALSHA
slug: commands/evalsha
description: Executes a server-side Lua script by SHA1 digest.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/evalsha.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Scripting and Functions</li><li>Complexity: Depends on the script that is executed.</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>EVALSHA</b> sha1 numkeys [key [key ...]] [arg [arg ...]]</div>


Evaluate a script from the server's cache by its SHA1 digest.

The server caches scripts by using the [`SCRIPT LOAD`](/commands/script-load/) command.
The command is otherwise identical to [`EVAL`](/commands/eval/).

Please refer to the [Valkey Programmability](/topics/programmability/) and [Introduction to Eval Scripts](/topics/eval-intro/) for more information about Lua scripts.

## Reply

The return value depends on the script that was executed.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/evalsha.md">valkey-doc/commands/evalsha.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/evalsha.json">valkey/src/commands/evalsha.json</a>.</p>
