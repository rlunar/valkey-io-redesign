---
title: CONFIG RESETSTAT
slug: commands/config-resetstat
description: Resets the server's statistics.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/config-resetstat.md
---
<ul class="meta-strip"><li>Since 2.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CONFIG RESETSTAT</b></div>


Resets the statistics reported by Valkey using the [`INFO`](/commands/info/) and [`LATENCY HISTOGRAM`](/commands/latency-histogram/) commands.

The following is a non-exhaustive list of values that are reset:

* Keyspace hits and misses
* Number of expired keys
* Command and error statistics
* Connections received, rejected and evicted
* Persistence statistics
* Active defragmentation statistics

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/config-resetstat.md">valkey-doc/commands/config-resetstat.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/config-resetstat.json">valkey/src/commands/config-resetstat.json</a>.</p>
