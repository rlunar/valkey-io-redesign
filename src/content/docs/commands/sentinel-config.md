---
title: SENTINEL CONFIG
slug: commands/sentinel-config
description: Configures Sentinel.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=CONFIG">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Sentinel</li><li>Complexity: O(N) when N is the number of configuration parameters provided</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL CONFIG</b> &lt;SET parameter value [parameter value ...] | GET parameter [parameter ...]&gt;</div>


Configures Sentinel.

## Arguments

| Argument | Type |
|---|---|
| `action` | oneof |
| &nbsp;&nbsp;`SET` | block, multiple |
| &nbsp;&nbsp;&nbsp;&nbsp;`parameter` | string |
| &nbsp;&nbsp;&nbsp;&nbsp;`value` | string |
| &nbsp;&nbsp;`GET` | string, multiple |

## Reply

One of the following:

- object: When 'SENTINEL-CONFIG GET' is called, returns a map.
- `OK`: When 'SENTINEL-CONFIG SET' is called, returns OK on success.

## History

| Version | Change |
|---|---|
| 7.2.0 | Added the ability to set and get multiple parameters in one call. |


---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-config.json">valkey/src/commands/sentinel-config.json</a>.</p>
