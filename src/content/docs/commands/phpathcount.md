---
title: PHPATHCOUNT
slug: commands/phpathcount
description: Returns the number of paths in a path hash, optionally limited to a prefix.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHPATHCOUNT">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(1) without PREFIX or with an empty prefix; otherwise O(L + N), where L is the prefix length and N is the total size of matching paths.</li><li>ACL: @pathhash @read @slow</li></ul>

<div class="syntax"><b>PHPATHCOUNT</b> key [PREFIX prefix]</div>


Returns the number of paths in a path hash, optionally limited to a prefix.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `PREFIX` | string, optional |

## Reply

- integer

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phpathcount.json">valkey/src/commands/phpathcount.json</a>.</p>
