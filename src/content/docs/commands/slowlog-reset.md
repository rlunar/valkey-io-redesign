---
title: SLOWLOG RESET
slug: commands/slowlog-reset
description: Clears all entries from the slow log.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/slowlog-reset.md
---
<ul class="meta-strip"><li>Since 2.2.12</li><li>Server</li><li>Complexity: O(N) where N is the number of entries in the slowlog</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SLOWLOG RESET</b></div>


This command resets the slow log, clearing all entries in it.

Once deleted the information is lost forever.

## Alternative

`COMMANDLOG RESET SLOW`

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/slowlog-reset.md">valkey-doc/commands/slowlog-reset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/slowlog-reset.json">valkey/src/commands/slowlog-reset.json</a>.</p>
