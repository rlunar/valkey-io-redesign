---
title: PHSET
slug: commands/phset
description: Atomically sets one or more fields at a path in a path hash.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHSET">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L + F*U), where L is the path length, F is the number of fields, and U is the payload field lookup cost.</li><li>ACL: @pathhash @write @fast</li></ul>

<div class="syntax"><b>PHSET</b> key path [FNX | FXX] FIELDS numfields field value [field value ...]</div>


Atomically sets one or more fields at a path in a path hash.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `path` | string |
| `condition` | oneof, optional |
| &nbsp;&nbsp;`FNX` | pure-token |
| &nbsp;&nbsp;`FXX` | pure-token |
| `FIELDS` | block |
| &nbsp;&nbsp;`numfields` | integer |
| &nbsp;&nbsp;`data` | block, multiple |
| &nbsp;&nbsp;&nbsp;&nbsp;`field` | string |
| &nbsp;&nbsp;&nbsp;&nbsp;`value` | string |

## Reply

One of the following:

- string
- null

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phset.json">valkey/src/commands/phset.json</a>.</p>
