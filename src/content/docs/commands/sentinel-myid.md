---
title: SENTINEL MYID
slug: commands/sentinel-myid
description: Returns the Sentinel instance ID.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=MYID">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Sentinel</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SENTINEL MYID</b></div>


Returns the Sentinel instance ID.

## Reply

- string: Node ID of the sentinel instance.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sentinel-myid.json">valkey/src/commands/sentinel-myid.json</a>.</p>
