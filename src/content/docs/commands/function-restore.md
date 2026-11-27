---
title: FUNCTION RESTORE
slug: commands/function-restore
description: Restores all libraries from a payload.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/function-restore.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: O(N) where N is the number of functions on the payload</li><li>ACL: @scripting @slow @write</li></ul>

<div class="syntax"><b>FUNCTION RESTORE</b> serialized-value [FLUSH | APPEND | REPLACE]</div>


Restore libraries from the serialized payload.

You can use the optional _policy_ argument to provide a policy for handling existing libraries.
The following policies are allowed:

* **APPEND:** appends the restored libraries to the existing libraries and aborts on collision. 
  This is the default policy.
* **FLUSH:** deletes all existing libraries before restoring the payload.
* **REPLACE:** appends the restored libraries to the existing libraries, replacing any existing ones in case of name collisions. Note that this policy doesn't prevent function name collisions, only libraries.

For more information please refer to [Introduction to Valkey Functions](/topics/functions-intro/).

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/function-restore.md">valkey-doc/commands/function-restore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/function-restore.json">valkey/src/commands/function-restore.json</a>.</p>
