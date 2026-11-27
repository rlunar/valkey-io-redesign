---
title: MODULE LIST
slug: commands/module-list
description: Returns all loaded modules.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Server</li><li>Complexity: O(N) where N is the number of loaded modules.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>MODULE LIST</b></div>


Returns information about the modules loaded to the server.

## Reply

Array of loaded modules. Each element in the list represents a represents a module, and is a map of property names and their values. The following properties is reported for each loaded module:

* name: the name of the module.
* ver: the version of the module.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/module-list.md">valkey-doc/commands/module-list.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
