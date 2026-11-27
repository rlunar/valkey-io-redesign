---
title: EVAL_RO
slug: commands/eval_ro
description: Executes a read-only server-side Lua script.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/eval_ro.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: Depends on the script that is executed.</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>EVAL_RO</b> script numkeys [key [key ...]] [arg [arg ...]]</div>


This is a read-only variant of the [`EVAL`](/commands/eval/) command that cannot execute commands that modify data.

For more information about when to use this command vs `EVAL`, please refer to [Read-only scripts](/topics/programmability/#read-only-scripts).

For more information about `EVAL` scripts please refer to [Introduction to Eval Scripts](/topics/eval-intro/).

## Reply

The return value depends on the script that was executed.

## Examples

```
> SET mykey "Hello"
OK

> EVAL_RO "return server.call('GET', KEYS[1])" 1 mykey
"Hello"

> EVAL_RO "return server.call('DEL', KEYS[1])" 1 mykey
(error) ERR Error running script (call to b0d697da25b13e49157b2c214a4033546aba2104): @user_script:1: @user_script: 1: Write commands are not allowed from read-only scripts.
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/eval_ro.md">valkey-doc/commands/eval_ro.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/eval_ro.json">valkey/src/commands/eval_ro.json</a>.</p>
