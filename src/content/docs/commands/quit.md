---
title: QUIT
slug: commands/quit
description: Closes the connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/quit.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>QUIT</b></div>


Ask the server to close the connection.
The connection is closed as soon as all pending replies have been written to the
client.

**Note:** Clients should not use this command.
Instead, clients should simply close the connection when they're not used anymore.
Terminating a connection on the client side is preferable, as it eliminates `TIME_WAIT` lingering sockets on the server side.

## Alternative

Just closing the connection.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/quit.md">valkey-doc/commands/quit.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/quit.json">valkey/src/commands/quit.json</a>.</p>
