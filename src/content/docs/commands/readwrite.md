---
title: READWRITE
slug: commands/readwrite
description: Enables read-write queries for a connection to a Valkey replica node.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/readwrite.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>READWRITE</b></div>


Disables read queries for a connection to a Valkey replica node.

Read queries against a Valkey Cluster replica node are disabled by default.

For standalone replica nodes, since Valkey 8.0, read queries are also disabled
for clients that have executed the [`CLIENT CAPA redirect`](/commands/client-capa/) command.
Since Valkey 9.2, the same applies in cluster mode to read commands with no key arguments.

But you can use the [`READONLY`](/commands/readonly/) command to change this behavior on a per-
connection basis. The `READWRITE` command resets the readonly mode flag
of a connection back to readwrite.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/readwrite.md">valkey-doc/commands/readwrite.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/readwrite.json">valkey/src/commands/readwrite.json</a>.</p>
