---
title: PHMGET
slug: commands/phmget
description: Returns fields from multiple exact paths in a path hash.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHMGET">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(sum(L) + M*U), where M is the total number of fields across all path groups.</li><li>ACL: @pathhash @read @fast</li></ul>

<div class="syntax"><b>PHMGET</b> key path FIELDS numfields field [field ...] [path FIELDS numfields field [field ...] ...]</div>


Returns fields from multiple exact paths in a path hash.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `data` | block, multiple |
| &nbsp;&nbsp;`path` | string |
| &nbsp;&nbsp;`FIELDS` | block |
| &nbsp;&nbsp;&nbsp;&nbsp;`numfields` | integer |
| &nbsp;&nbsp;&nbsp;&nbsp;`field` | string, multiple |

## Reply

- array: Flat array of values in requested path-group and field order, with null for missing fields.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phmget.json">valkey/src/commands/phmget.json</a>.</p>
