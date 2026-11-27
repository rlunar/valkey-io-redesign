---
title: SENTINEL SENTINELS
slug: commands/sentinel-sentinels
description: Returns a list of Sentinel instances.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=SENTINELS">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of Sentinels</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL SENTINELS</b> primary-name</div>


Returns a list of Sentinel instances.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |

## Reply

- array: List of sentinel instances, and their state.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-sentinels.json">valkey/src/commands/sentinel-sentinels.json</a>.</p>
