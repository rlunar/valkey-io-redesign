---
title: REPLCONF
slug: commands/replconf
description: An internal command for configuring the replication stream.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/replconf.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>REPLCONF</b></div>


The `REPLCONF` command is an internal command.
It is used by a Valkey primary to configure a connected replica.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/replconf.md">valkey-doc/commands/replconf.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/replconf.json">valkey/src/commands/replconf.json</a>.</p>
