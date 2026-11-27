---
title: SENTINEL MASTERS
slug: commands/sentinel-masters
description: Returns a list of monitored primaries.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=MASTERS">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of primaries</li><li>ACL: @admin @dangerous @slow</li><li>Deprecated since 8.0.0</li></ul>

<div class="syntax"><b>SENTINEL MASTERS</b></div>

:::caution[Deprecated]
Instead of `SENTINEL MASTERS`, use `SENTINEL PRIMARIES`.
:::

Returns a list of monitored primaries.

## Reply

- array: List of monitored primaries, and their states.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-masters.json">valkey/src/commands/sentinel-masters.json</a>.</p>
