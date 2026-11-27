---
title: HOTKEYS RESET
slug: commands/hotkeys-reset
description: Reset all hot key statistics and history
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/hotkeys-reset.md
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Server</li><li>Complexity: O(N) where N is the number of keys to remove from history and statistics</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>HOTKEYS RESET</b></div>


The `HOTKEYS RESET` command clears all accumulated hot key statistics on this
node, discarding both the in-progress window and the last completed one. It takes
no arguments. It always replies `OK`, including when hot key tracking is
disabled, in which case there is nothing to clear.

Use it to start monitoring from a clean baseline, without changing the
configuration.

Hot key state is also cleared automatically by several server events. See
[Hot key tracking](/topics/hotkeys/) for the list.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> HOTKEYS RESET
OK
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/hotkeys-reset.md">valkey-doc/commands/hotkeys-reset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/hotkeys-reset.json">valkey/src/commands/hotkeys-reset.json</a>.</p>
