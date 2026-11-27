---
title: SENTINEL FAILOVER
slug: commands/sentinel-failover
description: Forces a Sentinel failover.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=FAILOVER">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL FAILOVER</b> primary-name [COORDINATED]</div>


Forces a Sentinel failover.

## Arguments

| Argument | Type | Since |
|---|---|---|
| `primary-name` | string |  |
| `COORDINATED` | pure-token, optional | 9.0.0 |

## Reply

- `OK`: Force a fail over of the primary. Without options, the fail over is executed immediately as if the primary was not reachable. Using `COORDINATED`, fail over seeking agreement from other Sentinels and using coordinated fail over.

## History

| Version | Change |
|---|---|
| 9.0.0 | `COORDINATED` option. |


---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-failover.json">valkey/src/commands/sentinel-failover.json</a>.</p>
