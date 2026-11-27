---
title: SENTINEL FLUSHCONFIG
slug: commands/sentinel-flushconfig
description: Rewrites the Sentinel configuration file.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=FLUSHCONFIG">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 2.8.4</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL FLUSHCONFIG</b></div>


Rewrites the Sentinel configuration file.

## Reply

- `OK`: Force Sentinel to rewrite its configuration on disk, including the current Sentinel state.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-flushconfig.json">valkey/src/commands/sentinel-flushconfig.json</a>.</p>
