---
title: PHGET
slug: commands/phget
description: Returns one or more fields from an exact path in a path hash.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHGET">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L + F*U).</li><li>ACL: @pathhash @read @fast</li></ul>

<div class="syntax"><b>PHGET</b> key path field [field ...]</div>


Returns one or more fields from an exact path in a path hash.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `path` | string |
| `field` | string, multiple |

## Reply

- array: Values in the requested field order, with null for each missing field. Always an array, including for a single field.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phget.json">valkey/src/commands/phget.json</a>.</p>
