---
title: CLIENT UNPAUSE
slug: commands/client-unpause
description: Resumes processing commands from paused clients.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-unpause.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Connection</li><li>Complexity: O(N) Where N is the number of paused clients</li><li>ACL: @admin @connection @dangerous @slow</li></ul>

<div class="syntax"><b>CLIENT UNPAUSE</b></div>


`CLIENT UNPAUSE` is used to resume command processing for all clients that were paused by [`CLIENT PAUSE`](/commands/client-pause/).

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-unpause.md">valkey-doc/commands/client-unpause.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-unpause.json">valkey/src/commands/client-unpause.json</a>.</p>
