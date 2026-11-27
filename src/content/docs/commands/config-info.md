---
title: CONFIG INFO
slug: commands/config-info
description: Returns information about configuration parameters matching the given patterns.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=INFO">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Server</li><li>Complexity: O(N) when N is the number of configuration parameters provided</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>CONFIG INFO</b> pattern [pattern ...]</div>


Returns information about configuration parameters matching the given patterns.

## Arguments

| Argument | Type |
|---|---|
| `pattern` | string, multiple |

## Reply

- array: Configuration parameter information.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/config-info.json">valkey/src/commands/config-info.json</a>.</p>
