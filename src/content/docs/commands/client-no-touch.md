---
title: CLIENT NO-TOUCH
slug: commands/client-no-touch
description: Controls whether commands sent by the client affect the LRU/LFU of accessed keys.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 7.2.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @slow</li></ul>

<div class="syntax"><b>CLIENT NO-TOUCH</b> &lt;ON | OFF&gt;</div>


The `CLIENT NO-TOUCH` command controls whether commands sent by the client will alter the LRU/LFU of the keys they access.

When turned on, the current client will not change LFU/LRU stats, unless it sends the [`TOUCH`](/commands/touch/) command.

When turned off, the client touches LFU/LRU stats just as a normal client.

## Reply

`OK`.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/client-no-touch.md">valkey-doc/commands/client-no-touch.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
