---
title: SENTINEL IS-MASTER-DOWN-BY-ADDR
slug: commands/sentinel-is-master-down-by-addr
description: Determines whether a primary instance is down.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=IS-MASTER-DOWN-BY-ADDR">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li><li>Deprecated since 8.0.0</li></ul>

<div class="syntax"><b>SENTINEL IS-MASTER-DOWN-BY-ADDR</b> ip port current-epoch runid</div>

:::caution[Deprecated]
Instead of `SENTINEL IS-MASTER-DOWN-BY-ADDR`, use `SENTINEL IS-PRIMARY-DOWN-BY-ADDR`.
:::

Determines whether a primary instance is down.

## Arguments

| Argument | Type |
|---|---|
| `ip` | string |
| `port` | integer |
| `current-epoch` | integer |
| `runid` | string |

## Reply

- array

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-is-master-down-by-addr.json">valkey/src/commands/sentinel-is-master-down-by-addr.json</a>.</p>
