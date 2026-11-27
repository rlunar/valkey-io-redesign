---
title: SENTINEL CKQUORUM
slug: commands/sentinel-ckquorum
description: Checks for a Sentinel quorum.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=CKQUORUM">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL CKQUORUM</b> primary-name</div>


Checks for a Sentinel quorum.

## Arguments

| Argument | Type |
|---|---|
| `primary-name` | string |

## Reply

- string: Returns OK if the current Sentinel configuration is able to reach the quorum needed to failover a primary, and the majority needed to authorize the failover.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-ckquorum.json">valkey/src/commands/sentinel-ckquorum.json</a>.</p>
