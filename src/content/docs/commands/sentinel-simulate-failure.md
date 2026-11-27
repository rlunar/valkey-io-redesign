---
title: SENTINEL SIMULATE-FAILURE
slug: commands/sentinel-simulate-failure
description: Simulates failover scenarios.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=SIMULATE-FAILURE">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 3.2.0</li><li>Sentinel</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL SIMULATE-FAILURE</b> &lt;CRASH-AFTER-ELECTION | CRASH-AFTER-PROMOTION | HELP&gt; [&lt;CRASH-AFTER-ELECTION | CRASH-AFTER-PROMOTION | HELP&gt; ...]</div>


Simulates failover scenarios.

## Arguments

| Argument | Type |
|---|---|
| `mode` | oneof, multiple |
| &nbsp;&nbsp;`CRASH-AFTER-ELECTION` | pure-token |
| &nbsp;&nbsp;`CRASH-AFTER-PROMOTION` | pure-token |
| &nbsp;&nbsp;`HELP` | pure-token |

## Reply

One of the following:

- `OK`: The simulated flag was set.
- array: Supported simulates flags. Returned in case `HELP` was used.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-simulate-failure.json">valkey/src/commands/sentinel-simulate-failure.json</a>.</p>
