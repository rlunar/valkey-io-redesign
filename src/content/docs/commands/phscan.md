---
title: PHSCAN
slug: commands/phscan
description: Iterates over fields and values at an exact path in a path hash.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHSCAN">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L) for the path lookup plus the cost of HSCAN on its field map; COUNT is a work hint, not a hard result limit.</li><li>ACL: @pathhash @read @slow</li></ul>

<div class="syntax"><b>PHSCAN</b> key path cursor [MATCH pattern] [COUNT count]</div>


Iterates over fields and values at an exact path in a path hash.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `path` | string |
| `cursor` | integer |
| `MATCH` | pattern, optional |
| `COUNT` | integer, optional |

## Reply

- array: Cursor and field/value pairs, in both RESP2 and RESP3.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phscan.json">valkey/src/commands/phscan.json</a>.</p>
