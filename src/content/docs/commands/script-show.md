---
title: SCRIPT SHOW
slug: commands/script-show
description: Show server-side Lua script in the script cache.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 8.0.0</li><li>Scripting and Functions</li><li>Complexity: O(1).</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>SCRIPT SHOW</b> sha1</div>


Returns the original source code of a script in the script cache.

This command accepts a SHA1 digest and returns the original script's source code if the script is present in the script cache.
It is intended primary for debugging, allowing users to introspect the contents of a script when they do not have direct access to it.
For example, an admin may only have access to a script's SHA1 from the monitor or slowlog and needs to determine the script's contents for debugging.

For more information about `EVAL` scripts please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

String: Lua script if `sha1` hash exists in script cache.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/script-show.md">valkey-doc/commands/script-show.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
