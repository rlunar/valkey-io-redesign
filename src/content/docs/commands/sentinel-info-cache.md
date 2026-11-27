---
title: SENTINEL INFO-CACHE
slug: commands/sentinel-info-cache
description: Returns the cached `INFO` replies from the deployment's instances.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=INFO-CACHE">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 3.2.0</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of instances</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL INFO-CACHE</b> nodename [nodename ...]</div>


Returns the cached `INFO` replies from the deployment's instances.

## Arguments

| Argument | Type |
|---|---|
| `nodename` | string, multiple |

## Reply

- array: This is actually a map, the odd entries are a primary name, and the even entries are the last cached INFO output from that primary and all its replicas.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-info-cache.json">valkey/src/commands/sentinel-info-cache.json</a>.</p>
