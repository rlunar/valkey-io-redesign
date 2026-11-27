---
title: PHPATHDEL
slug: commands/phpathdel
description: Deletes a path in a path hash, optionally including all paths with that byte prefix. Deletes the key if the last path was removed.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHPATHDEL">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L + S) when deleting an exact path, where L is the path length and S is the number of fields in its payload. O(L + sum(P_i + F_i)) with WITHSUBPATHS, where P_i is the length of each matched path and F_i is the number of fields in its payload.</li><li>ACL: @pathhash @write @slow</li></ul>

<div class="syntax"><b>PHPATHDEL</b> key path [WITHSUBPATHS]</div>


Deletes a path in a path hash, optionally including all paths with that byte prefix. Deletes the key if the last path was removed.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `path` | string |
| `WITHSUBPATHS` | pure-token, optional |

## Reply

- integer

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phpathdel.json">valkey/src/commands/phpathdel.json</a>.</p>
