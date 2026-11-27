---
title: SLOWLOG LEN
slug: commands/slowlog-len
description: Returns the number of entries in the slow log.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/slowlog-len.md
---
<ul class="meta-strip"><li>Since 2.2.12</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SLOWLOG LEN</b></div>


This command returns the current number of entries in the slow log.

A new entry is added to the slow log whenever a command exceeds the execution time threshold defined by the `slowlog-log-slower-than` configuration directive.
The maximum number of entries in the slow log is governed by the `slowlog-max-len` configuration directive.
Once the slog log reaches its maximal size, the oldest entry is removed whenever a new entry is created.
The slow log can be cleared with the `SLOWLOG RESET` command.

## Alternative

`COMMANDLOG LEN SLOW`

## Reply

Integer: the number of entries in the slow log.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/slowlog-len.md">valkey-doc/commands/slowlog-len.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/slowlog-len.json">valkey/src/commands/slowlog-len.json</a>.</p>
