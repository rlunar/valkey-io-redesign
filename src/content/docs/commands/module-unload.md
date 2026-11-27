---
title: MODULE UNLOAD
slug: commands/module-unload
description: Unloads a module.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/module-unload.md
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>MODULE UNLOAD</b> name</div>


Unloads a module.

This command unloads the module specified by `name`. Note that the module's name
is reported by the [`MODULE LIST`](/commands/module-list/) command, and may differ from the dynamic
library's filename.

Known limitations:

*   Modules that register custom data types can not be unloaded.

## Reply

`OK` if the module was unloaded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/module-unload.md">valkey-doc/commands/module-unload.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/module-unload.json">valkey/src/commands/module-unload.json</a>.</p>
