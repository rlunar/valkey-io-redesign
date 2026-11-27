---
title: PHPATHSCAN
slug: commands/phpathscan
description: Incrementally traverses paths in a path hash in lexicographic order.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHPATHSCAN">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L + C + O) per call.</li><li>ACL: @pathhash @read @slow</li></ul>

<div class="syntax"><b>PHPATHSCAN</b> key cursor [PREFIX prefix] [COUNT count]</div>


Incrementally traverses paths in a path hash in lexicographic order.

## Arguments

| Argument | Type | Description |
|---|---|---|
| `key` | key |  |
| `cursor` | string |  |
| `PREFIX` | string, optional |  |
| `COUNT` | integer, optional | Maximum number of paths to return; defaults to 10. |

## Reply

- array: Opaque cursor and stored path names in byte lexicographic order.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phpathscan.json">valkey/src/commands/phpathscan.json</a>.</p>
