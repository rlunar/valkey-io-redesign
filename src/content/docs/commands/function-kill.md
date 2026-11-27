---
title: FUNCTION KILL
slug: commands/function-kill
description: Terminates a function during execution.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: O(1)</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>FUNCTION KILL</b></div>


Kill a function that is currently executing.


The `FUNCTION KILL` command can be used only on functions that did not modify the dataset during their execution (since stopping a read-only function does not violate the scripting engine's guaranteed atomicity).

For more information please refer to [Introduction to Valkey Functions](/topics/functions-intro/).

## Reply

`OK`.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/function-kill.md">valkey-doc/commands/function-kill.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
