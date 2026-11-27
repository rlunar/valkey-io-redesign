---
title: FUNCTION STATS
slug: commands/function-stats
description: Returns information about a function during execution.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/function-stats.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: O(1)</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>FUNCTION STATS</b></div>


Return information about the function that's currently running and information about the available execution engines.

The reply is map with two keys:

1. `running_script`: information about the running script.
  If there's no in-flight function, the server replies with a _nil_.
  Otherwise, this is a map with the following keys:
  * **name:** the name of the function.
  * **command:** the command and arguments used for invoking the function.
  * **duration_ms:** the function's runtime duration in milliseconds.
2. `engines`: this is a map of maps. Each entry in the map represent a single engine.
   Engine map contains statistics about the engine like number of functions and number of libraries.


You can use this command to inspect the invocation of a long-running function and decide whether kill it with the [`FUNCTION KILL`](/commands/function-kill/) command.

For more information please refer to [Introduction to Valkey Functions](/topics/functions-intro/).

## Reply

Map: information about the function that's currently running and information about the available execution engines.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/function-stats.md">valkey-doc/commands/function-stats.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/function-stats.json">valkey/src/commands/function-stats.json</a>.</p>
