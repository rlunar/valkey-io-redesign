---
title: ASKING
slug: commands/asking
description: Signals that a cluster client is following an -ASK redirect.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/asking.md
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Cluster</li><li>Complexity: O(1)</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>ASKING</b></div>


When a cluster client receives an `-ASK` redirect, the `ASKING` command is sent to the target node followed by the command which was redirected.
This is normally done automatically by cluster clients.

If an `-ASK` redirect is received during a transaction, only one ASKING command needs to be sent to the target node before sending the complete transaction to the target node.

See [ASK redirection in the Valkey Cluster Specification](/topics/cluster-spec/#ask-redirection) for details.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/asking.md">valkey-doc/commands/asking.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/asking.json">valkey/src/commands/asking.json</a>.</p>
