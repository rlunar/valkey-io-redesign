---
title: SENTINEL MONITOR
slug: commands/sentinel-monitor
description: Starts monitoring.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=MONITOR">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL MONITOR</b> name ip port quorum</div>


Starts monitoring.

## Arguments

| Argument | Type |
|---|---|
| `name` | string |
| `ip` | string |
| `port` | integer |
| `quorum` | integer |

## Reply

- `OK`

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-monitor.json">valkey/src/commands/sentinel-monitor.json</a>.</p>
