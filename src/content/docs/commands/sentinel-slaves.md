---
title: SENTINEL SLAVES
slug: commands/sentinel-slaves
description: Returns a list of the monitored replicas.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=SLAVES">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of replicas.</li><li>ACL: @admin @dangerous @slow</li><li>Deprecated since 5.0.0</li></ul>

<div class="syntax"><b>SENTINEL SLAVES</b> primary-name</div>

:::caution[Deprecated]
Instead of `SENTINEL SLAVES`, use `SENTINEL REPLICAS`.
:::

Returns a list of the monitored replicas.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |

## Reply

- array: List of monitored replicas, and their state.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-slaves.json">valkey/src/commands/sentinel-slaves.json</a>.</p>
