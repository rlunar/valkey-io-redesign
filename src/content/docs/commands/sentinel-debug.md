---
title: SENTINEL DEBUG
slug: commands/sentinel-debug
description: Lists or updates the current configurable parameters of Sentinel.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=DEBUG">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of configurable parameters</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL DEBUG</b> [parameter value [parameter value ...]]</div>


Lists or updates the current configurable parameters of Sentinel.

## Arguments

| Argument | Type |
|---|---|
| `data` | block, optional, multiple |
| &nbsp;&nbsp;`parameter` | string |
| &nbsp;&nbsp;`value` | string |

## Reply

One of the following:

- `OK`: The configuration update was successful.
- object: List of configurable time parameters and their values (milliseconds).

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-debug.json">valkey/src/commands/sentinel-debug.json</a>.</p>
