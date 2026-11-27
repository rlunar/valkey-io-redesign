---
title: XGROUP DESTROY
slug: commands/xgroup-destroy
description: Destroys a consumer group.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/xgroup-destroy.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Stream</li><li>Complexity: O(N) where N is the number of entries in the group's pending entries list (PEL).</li><li>ACL: @slow @stream @write</li></ul>

<div class="syntax"><b>XGROUP DESTROY</b> key group</div>


The `XGROUP DESTROY` command completely destroys a consumer group.

The consumer group will be destroyed even if there are active consumers, and pending messages, so make sure to call this command only when really needed.

## Reply

Integer: the number of destroyed consumer groups, either 0 or 1.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/xgroup-destroy.md">valkey-doc/commands/xgroup-destroy.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/xgroup-destroy.json">valkey/src/commands/xgroup-destroy.json</a>.</p>
