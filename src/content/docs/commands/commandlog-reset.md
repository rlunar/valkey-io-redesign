---
title: COMMANDLOG RESET
slug: commands/commandlog-reset
description: Clears all entries from the specified type of command log.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/commandlog-reset.md
---
<ul class="meta-strip"><li>Since 8.1.0</li><li>Server</li><li>Complexity: O(N) where N is the number of entries in the commandlog</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>COMMANDLOG RESET</b> &lt;slow | large-request | large-reply&gt;</div>


This command resets the specified type of command log, clearing all entries in it.

Once deleted the information is lost forever.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/commandlog-reset.md">valkey-doc/commands/commandlog-reset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/commandlog-reset.json">valkey/src/commands/commandlog-reset.json</a>.</p>
