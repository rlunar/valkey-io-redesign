---
title: SCRIPT LOAD
slug: commands/script-load
description: Loads a server-side Lua script to the script cache.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/script-load.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Scripting and Functions</li><li>Complexity: O(N) with N being the length in bytes of the script body.</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>SCRIPT LOAD</b> script</div>


Load a script into the scripts cache, without executing it.
After the specified command is loaded into the script cache it will be callable
using [`EVALSHA`](/commands/evalsha/) with the correct SHA1 digest of the script, exactly like after
the first successful invocation of [`EVAL`](/commands/eval/).

The script is guaranteed to stay in the script cache forever (unless [`SCRIPT
FLUSH`](/commands/script-flush/) is called).

The command works in the same way even if the script was already present in the
script cache.

Scripts loaded with this command are not evicted when the number of cached `EVAL` scripts
or the `maxmemory-scripts` limit is reached.
Starting from Valkey 9.2, `SCRIPT LOAD` is flagged as [`DENYOOM`](/commands/command/#flags): when the server is over
the `maxmemory` limit and can't free memory by eviction, the command is rejected with an out of memory error.

For more information about `EVAL` scripts please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

String: the SHA1 digest of the script added into the script cache.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/script-load.md">valkey-doc/commands/script-load.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/script-load.json">valkey/src/commands/script-load.json</a>.</p>
