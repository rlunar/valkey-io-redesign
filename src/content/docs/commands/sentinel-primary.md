---
title: SENTINEL PRIMARY
slug: commands/sentinel-primary
description: Returns the state of a primary instance.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PRIMARY">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 8.0.0</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL PRIMARY</b> primary-name</div>


Returns the state of a primary instance.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |

## Reply

- object: The state and info of the specified primary.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-primary.json">valkey/src/commands/sentinel-primary.json</a>.</p>
