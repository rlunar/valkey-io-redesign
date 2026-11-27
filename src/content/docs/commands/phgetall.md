---
title: PHGETALL
slug: commands/phgetall
description: Returns all field-value pairs at an exact path in a path hash.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHGETALL">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L + O).</li><li>ACL: @pathhash @read @slow</li></ul>

<div class="syntax"><b>PHGETALL</b> key path</div>


Returns all field-value pairs at an exact path in a path hash.

## Arguments

| Argument | Type |
|---|---|
| `key` | key |
| `path` | string |

## Reply

- object: Field/value pairs stored at the path: a map in RESP3 or a flat array in RESP2. A missing key or path returns an empty map in RESP3 or an empty array in RESP2. Field order is unspecified.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phgetall.json">valkey/src/commands/phgetall.json</a>.</p>
