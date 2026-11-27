---
title: CLIENT NO-EVICT
slug: commands/client-no-evict
description: Sets the client eviction mode of the connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/client-no-evict.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @admin @connection @dangerous @slow</li></ul>

<div class="syntax"><b>CLIENT NO-EVICT</b> &lt;ON | OFF&gt;</div>


The `CLIENT NO-EVICT` command sets the [client eviction](/topics/clients/#client-eviction) mode for the current connection.

When turned on and client eviction is configured, the current connection will be excluded from the client eviction process even if we're above the configured client eviction threshold.

When turned off, the current client will be re-included in the pool of potential clients to be evicted (and evicted if needed).

See [client eviction](/topics/clients/#client-eviction) for more details.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-no-evict.md">valkey-doc/commands/client-no-evict.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/client-no-evict.json">valkey/src/commands/client-no-evict.json</a>.</p>
