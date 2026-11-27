---
title: SENTINEL REPLICAS
slug: commands/sentinel-replicas
description: Returns a list of the monitored replicas.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=REPLICAS">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of replicas</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL REPLICAS</b> primary-name</div>


Returns a list of the monitored replicas.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |

## Reply

- array: List of replicas for this primary, and their state.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-replicas.json">valkey/src/commands/sentinel-replicas.json</a>.</p>
