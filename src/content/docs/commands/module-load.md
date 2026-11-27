---
title: MODULE LOAD
slug: commands/module-load
description: Loads a module.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/module-load.md
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>MODULE LOAD</b> path [arg [arg ...]]</div>


Loads a module from a dynamic library at runtime.

This command loads and initializes the Valkey module from the dynamic library
specified by the `path` argument. The `path` should be the absolute path of the
library, including the full filename. Any additional arguments are passed
unmodified to the module.

**Note**: modules can also be loaded at server startup with `loadmodule`
configuration directive in `valkey.conf`.

## Reply

`OK` if the module was loaded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/module-load.md">valkey-doc/commands/module-load.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/module-load.json">valkey/src/commands/module-load.json</a>.</p>
