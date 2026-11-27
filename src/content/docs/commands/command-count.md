---
title: COMMAND COUNT
slug: commands/command-count
description: Returns a count of commands.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/command-count.md
---
<ul class="meta-strip"><li>Since 2.8.13</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>COMMAND COUNT</b></div>


Returns the total number of commands in this Valkey server.

## Reply

Integer: the number of commands returned by `COMMAND`.

## Examples

```
127.0.0.1:6379> COMMAND COUNT
(integer) 241
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/command-count.md">valkey-doc/commands/command-count.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/command-count.json">valkey/src/commands/command-count.json</a>.</p>
