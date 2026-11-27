---
title: MODULE LOADEX
slug: commands/module-loadex
description: Loads a module using extended parameters.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/module-loadex.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>MODULE LOADEX</b> path [CONFIG name value [CONFIG name value ...]] [ARGS args [args ...]]</div>


Loads a module from a dynamic library at runtime with configuration directives.

This is an extended version of the `MODULE LOAD` command.

It loads and initializes the Valkey module from the dynamic library specified by the `path` argument. The `path` should be the absolute path of the library, including the full filename.

You can use the optional `CONFIG` argument to provide the module with configuration directives.
Any additional arguments that follow the `ARGS` keyword are passed unmodified to the module.

**Note**: modules can also be loaded at server startup with `loadmodule`
configuration directive in `valkey.conf`.

## Reply

`OK` if the module was loaded.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/module-loadex.md">valkey-doc/commands/module-loadex.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/module-loadex.json">valkey/src/commands/module-loadex.json</a>.</p>
