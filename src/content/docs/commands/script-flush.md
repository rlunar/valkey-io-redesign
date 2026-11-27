---
title: SCRIPT FLUSH
slug: commands/script-flush
description: Removes all server-side Lua scripts from the script cache.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/script-flush.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Scripting and Functions</li><li>Complexity: O(N) with N being the number of scripts in cache</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>SCRIPT FLUSH</b> [ASYNC | SYNC]</div>


Flush the Lua scripts cache.

By default, `SCRIPT FLUSH` will synchronously flush the cache.
Setting the **lazyfree-lazy-user-flush** configuration directive to "yes" changes the default flush mode to asynchronous.

It is possible to use one of the following modifiers to dictate the flushing mode explicitly:

* `ASYNC`: flushes the cache asynchronously
* `SYNC`: flushes the cache synchronously

For more information about `EVAL` scripts please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

`OK`.

## History

| Version | Change |
|---|---|
| 6.2.0 | Added the `ASYNC` and `SYNC` flushing mode modifiers. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/script-flush.md">valkey-doc/commands/script-flush.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/script-flush.json">valkey/src/commands/script-flush.json</a>.</p>
