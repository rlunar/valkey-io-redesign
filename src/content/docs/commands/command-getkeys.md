---
title: COMMAND GETKEYS
slug: commands/command-getkeys
description: Extracts the key names from an arbitrary command.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/command-getkeys.md
---
<ul class="meta-strip"><li>Since 2.8.13</li><li>Server</li><li>Complexity: O(N) where N is the number of arguments to the command</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>COMMAND GETKEYS</b> command [arg [arg ...]]</div>


Returns @array-reply of keys from a full Valkey command.

`COMMAND GETKEYS` is a helper command to let you find the keys
from a full Valkey command.

`COMMAND` provides information on how to find the key names of each command (see `firstkey`, [key specifications](/topics/key-specs/#logical-operation-flags), and `movablekeys`),
but in some cases it's not possible to find keys of certain commands and then the entire command must be parsed to discover some / all key names.
You can use `COMMAND GETKEYS` or [`COMMAND GETKEYSANDFLAGS`](/commands/command-getkeysandflags/) to discover key names directly from how Valkey parses the commands.

## Reply

Array of keys from the given command.

## Examples

```
127.0.0.1:6379> COMMAND GETKEYS MSET a b c d e f
1) "a"
2) "c"
3) "e"
127.0.0.1:6379> COMMAND GETKEYS EVAL "not consulted" 3 key1 key2 key3 arg1 arg2 arg3 argN
1) "key1"
2) "key2"
3) "key3"
127.0.0.1:6379> COMMAND GETKEYS SORT mylist ALPHA STORE outlist
1) "mylist"
2) "outlist"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/command-getkeys.md">valkey-doc/commands/command-getkeys.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/command-getkeys.json">valkey/src/commands/command-getkeys.json</a>.</p>
