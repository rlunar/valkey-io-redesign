---
title: CLIENT ID
slug: commands/client-id
description: Returns the unique client ID of the connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-id.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>CLIENT ID</b></div>


The command just returns the ID of the current connection. Every connection
ID has certain guarantees:

1. It is never repeated, so if `CLIENT ID` returns the same number, the caller can be sure that the underlying client did not disconnect and reconnect the connection, but it is still the same connection.
2. The ID is monotonically incremental. If the ID of a connection is greater than the ID of another connection, it is guaranteed that the second connection was established with the server at a later time.

This command is especially useful together with [`CLIENT UNBLOCK`](/commands/client-unblock/).
Check the `CLIENT UNBLOCK` command page for a pattern involving the two commands.

## Reply

Integer: the ID of the client.

## Examples

```
127.0.0.1:6379> CLIENT ID
(integer) 2873
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-id.md">valkey-doc/commands/client-id.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-id.json">valkey/src/commands/client-id.json</a>.</p>
