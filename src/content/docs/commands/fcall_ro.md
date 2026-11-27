---
title: FCALL_RO
slug: commands/fcall_ro
description: Invokes a read-only function.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/fcall_ro.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: Depends on the function that is executed.</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>FCALL_RO</b> function numkeys [key [key ...]] [arg [arg ...]]</div>


This is a read-only variant of the [`FCALL`](/commands/fcall/) command that cannot execute commands that modify data.

For more information about when to use this command vs `FCALL`, please refer to [Read-only scripts](/topics/programmability/#read-only-scripts).

For more information please refer to [Introduction to Valkey Functions](/topics/functions-intro/).

## Reply

The return value depends on the function that was executed.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/fcall_ro.md">valkey-doc/commands/fcall_ro.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/fcall_ro.json">valkey/src/commands/fcall_ro.json</a>.</p>
