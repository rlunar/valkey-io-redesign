---
title: PHMSET
slug: commands/phmset
description: Atomically sets fields across multiple paths in a path hash.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHMSET">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(sum(L) + M*U), where M is the total number of fields across all path groups.</li><li>ACL: @pathhash @write @fast</li></ul>

<div class="syntax"><b>PHMSET</b> key path FIELDS numfields field value [field value ...] [path FIELDS numfields field value [field value ...] ...]</div>


Atomically sets fields across multiple paths in a path hash.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `data` | block, multiple |
| &nbsp;&nbsp;`path` | string |
| &nbsp;&nbsp;`FIELDS` | block |
| &nbsp;&nbsp;&nbsp;&nbsp;`numfields` | integer |
| &nbsp;&nbsp;&nbsp;&nbsp;`data` | block, multiple |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`field` | string |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`value` | string |

## Reply

- `OK`

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phmset.json">valkey/src/commands/phmset.json</a>.</p>
