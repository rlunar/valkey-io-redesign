---
title: CLIENT UNPAUSE
slug: commands/client-unpause
description: Resumes processing commands from paused clients.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Connection</li><li>Complexity: O(N) Where N is the number of paused clients</li><li>ACL: @admin @connection @dangerous @slow</li></ul>

<div class="syntax"><b>CLIENT UNPAUSE</b></div>


`CLIENT UNPAUSE` is used to resume command processing for all clients that were paused by [`CLIENT PAUSE`](/commands/client-pause/).

## Reply

`OK`.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-unpause.md">valkey-doc/commands/client-unpause.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
