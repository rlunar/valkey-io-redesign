---
title: PHPATHEXISTS
slug: commands/phpathexists
description: Tests whether an exact logical path exists in a path hash.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHPATHEXISTS">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L), where L is the path length.</li><li>ACL: @pathhash @read @fast</li></ul>

<div class="syntax"><b>PHPATHEXISTS</b> key path</div>


Tests whether an exact logical path exists in a path hash.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `path` | string |

## Reply

- integer

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phpathexists.json">valkey/src/commands/phpathexists.json</a>.</p>
