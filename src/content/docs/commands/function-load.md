---
title: FUNCTION LOAD
slug: commands/function-load
description: Creates a library.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/function-load.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Scripting and Functions</li><li>Complexity: O(1) (considering compilation time is redundant)</li><li>ACL: @scripting @slow @write</li></ul>

<div class="syntax"><b>FUNCTION LOAD</b> [REPLACE] function-code</div>


Load a library to Valkey.

The command receives a single mandatory parameter which is the source code that implements the library.
The library payload must start with Shebang statement that provides a metadata about the library (like the engine to use and the library name).
Shebang format: `#!<engine name> name=<library name>`. Currently engine name must be `lua`.

For the Lua engine, the implementation should declare one or more entry points to the library with the [`server.register_function()` API](/topics/lua-api/#server.register_function).
Once loaded, you can call the functions in the library with the [`FCALL`](/commands/fcall/) (or [`FCALL_RO`](/commands/fcall_ro/) when applicable) command.

When attempting to load a library with a name that already exists, the Valkey server returns an error.
The `REPLACE` modifier changes this behavior and overwrites the existing library with the new contents.

The command will return an error in the following circumstances:

* An invalid _engine-name_ was provided.
* The library's name already exists without the `REPLACE` modifier.
* A function in the library is created with a name that already exists in another library (even when `REPLACE` is specified).
* The engine failed in creating the library's functions (due to a compilation error, for example).
* No functions were declared by the library.

For more information please refer to [Introduction to Valkey Functions](/topics/functions-intro/).

## Reply

String: the library name that was loaded.

## Examples

The following example will create a library named `mylib` with a single function, `myfunc`, that returns the first argument it gets.

```
127.0.0.1:6379> FUNCTION LOAD "#!lua name=mylib \n server.register_function('myfunc', function(keys, args) return args[1] end)"
mylib
127.0.0.1:6379> FCALL myfunc 0 hello
"hello"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/function-load.md">valkey-doc/commands/function-load.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/function-load.json">valkey/src/commands/function-load.json</a>.</p>
