---
title: SENTINEL PRIMARIES
slug: commands/sentinel-primaries
description: Returns a list of monitored primaries.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PRIMARIES">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 8.0.0</li><li>Sentinel</li><li>Complexity: O(N) where N is the number of primaries</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL PRIMARIES</b></div>


Returns a list of monitored primaries.

## Reply

- array: List of monitored primaries, and their states.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-primaries.json">valkey/src/commands/sentinel-primaries.json</a>.</p>
