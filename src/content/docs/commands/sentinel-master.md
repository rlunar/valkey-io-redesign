---
title: SENTINEL MASTER
slug: commands/sentinel-master
description: Returns the state of a primary instance.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=MASTER">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li><li>Deprecated since 8.0.0</li></ul>

<div class="syntax"><b>SENTINEL MASTER</b> primary-name</div>

:::caution[Deprecated]
Instead of `SENTINEL MASTER`, use `SENTINEL PRIMARY`.
:::

Returns the state of a primary instance.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |

## Reply

- object: The state and info of the specified primary.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-master.json">valkey/src/commands/sentinel-master.json</a>.</p>
