---
title: SENTINEL SET
slug: commands/sentinel-set
description: Changes the configuration of a monitored primary.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=SET">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL SET</b> primary-name option value [option value ...]</div>


Changes the configuration of a monitored primary.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |
| `data` | block, multiple |
| &nbsp;&nbsp;`option` | string |
| &nbsp;&nbsp;`value` | string |

## Reply

- `OK`

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-set.json">valkey/src/commands/sentinel-set.json</a>.</p>
