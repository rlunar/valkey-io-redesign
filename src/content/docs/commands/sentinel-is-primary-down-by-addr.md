---
title: SENTINEL IS-PRIMARY-DOWN-BY-ADDR
slug: commands/sentinel-is-primary-down-by-addr
description: Determines whether a primary instance is down.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=IS-PRIMARY-DOWN-BY-ADDR">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 8.0.0</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL IS-PRIMARY-DOWN-BY-ADDR</b> ip port current-epoch runid</div>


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

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-is-primary-down-by-addr.json">valkey/src/commands/sentinel-is-primary-down-by-addr.json</a>.</p>
