---
title: SCRIPT EXISTS
slug: commands/script-exists
description: Determines whether server-side Lua scripts exist in the script cache.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/script-exists.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Scripting and Functions</li><li>Complexity: O(N) with N being the number of scripts to check (so checking a single script is an O(1) operation).</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>SCRIPT EXISTS</b> sha1 [sha1 ...]</div>


Returns information about the existence of the scripts in the script cache.

This command accepts one or more SHA1 digests and returns a list of ones or
zeros to signal if the scripts are already defined or not inside the script
cache.
This can be useful before a pipelining operation to ensure that scripts are
loaded (and if not, to load them using [`SCRIPT LOAD`](/commands/script-load/)) so that the pipelining
operation can be performed solely using [`EVALSHA`](/commands/evalsha/) instead of [`EVAL`](/commands/eval/) to save
bandwidth.

For more information about `EVAL` scripts please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

Array of integers that correspond to the specified SHA1 digest arguments.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/script-exists.md">valkey-doc/commands/script-exists.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/script-exists.json">valkey/src/commands/script-exists.json</a>.</p>
