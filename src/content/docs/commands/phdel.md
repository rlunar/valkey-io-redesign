---
title: PHDEL
slug: commands/phdel
description: Deletes fields or the complete payload at a path in a path hash. Deletes the key if the last path was removed.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHDEL">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L + F*U) when deleting specified fields, where L is the path length, F is the number of requested fields, and U is the payload field lookup cost. O(L + S) when deleting the complete payload, where S is the number of stored fields in the payload.</li><li>ACL: @pathhash @write @slow</li></ul>

<div class="syntax"><b>PHDEL</b> key path [field [field ...]]</div>


Deletes fields or the complete payload at a path in a path hash. Deletes the key if the last path was removed.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `path` | string |
| `field` | string, optional, multiple |

## Reply

- integer

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phdel.json">valkey/src/commands/phdel.json</a>.</p>
