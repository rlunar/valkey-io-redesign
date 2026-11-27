---
title: SCRIPT DEBUG
slug: commands/script-debug
description: Sets the debug mode of server-side Lua scripts.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/script-debug.md
---
<ul class="meta-strip"><li>Since 3.2.0</li><li>Scripting and Functions</li><li>Complexity: O(1)</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>SCRIPT DEBUG</b> &lt;YES | SYNC | NO&gt; [engine]</div>


Set the debug mode for subsequent scripts executed with [`EVAL`](/commands/eval/). Valkey includes a
complete Lua debugger, codename LDB, that can be used to make the task of
writing complex scripts much simpler. In debug mode Valkey acts as a remote
debugging server and a client, such as [`valkey-cli`](/topics/cli/), can execute scripts step by
step, set breakpoints, inspect variables and more - for additional information
about LDB refer to the [Valkey Lua debugger](/topics/ldb/) page.

**Important note:** avoid debugging Lua scripts using your Valkey production
server. Use a development server instead.

LDB can be enabled in one of two modes: asynchronous or synchronous. In
asynchronous mode the server creates a forked debugging session that does not
block and all changes to the data are **rolled back** after the session
finishes, so debugging can be restarted using the same initial state. The
alternative synchronous debug mode blocks the server while the debugging session
is active and retains all changes to the data set once it ends.

* `YES`. Enable non-blocking asynchronous debugging of Lua scripts (changes are discarded).
* `SYNC`. Enable blocking synchronous debugging of Lua scripts (saves changes to data).
* `NO`. Disables scripts debug mode.

For more information about `EVAL` scripts please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/script-debug.md">valkey-doc/commands/script-debug.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/script-debug.json">valkey/src/commands/script-debug.json</a>.</p>
