---
title: SENTINEL RESET
slug: commands/sentinel-reset
description: Resets primaries by name matching a pattern.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=RESET">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of monitored primaries</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL RESET</b> pattern</div>


Resets primaries by name matching a pattern.

## Arguments

| Argument | Type |
|---|---|
| `pattern` | pattern |

## Reply

- integer: The number of primaries that were reset.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-reset.json">valkey/src/commands/sentinel-reset.json</a>.</p>
