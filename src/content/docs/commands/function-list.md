---
title: FUNCTION LIST
slug: commands/function-list
description: Returns information about all libraries.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/function-list.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: O(N) where N is the number of functions</li><li>ACL: @scripting @slow</li></ul>

<div class="syntax"><b>FUNCTION LIST</b> [LIBRARYNAME library-name-pattern] [WITHCODE]</div>


Return information about the functions and libraries.

You can use the optional `LIBRARYNAME` argument to specify a pattern for matching library names.
The optional `WITHCODE` modifier will cause the server to include the libraries source implementation in the reply.

The following information is provided for each of the libraries in the response:

* **library_name:** the name of the library.
* **engine:** the engine of the library.
* **functions:** the list of functions in the library.
  Each function has the following fields:
  * **name:** the name of the function.
  * **description:** the function's description.
  * **flags:** an array of [function flags](/topics/functions-intro/#function-flags).
* **library_code:** the library's source code (when given the `WITHCODE` modifier).

For more information please refer to [Introduction to Valkey Functions](/topics/functions-intro/).

## Reply

Array: information about functions and libraries.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/function-list.md">valkey-doc/commands/function-list.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/function-list.json">valkey/src/commands/function-list.json</a>.</p>
