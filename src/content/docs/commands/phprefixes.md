---
title: PHPREFIXES
slug: commands/phprefixes
description: Returns stored ancestor prefixes of a query in a path hash, from longest to shortest.
sidebar:
  hidden: true
editUrl: false
banner:
  content: No valkey-doc page yet. This reference is generated from the command metadata in <code>valkey</code>; <a href="https://github.com/valkey-io/valkey-doc/pulls?q=PHPREFIXES">look for an open docs PR</a>.
---
<ul class="meta-strip"><li>Since 9.2.0</li><li>Path hash</li><li>Complexity: O(L + O).</li><li>ACL: @pathhash @read @slow</li></ul>

<div class="syntax"><b>PHPREFIXES</b> key query [LENGTHS] [WITHVALUES | FIELDS numfields field [field ...]] [COUNT count] [MAXPATHLEN max-path-bytes] [EXCLUDESELF]</div>


Returns stored ancestor prefixes of a query in a path hash, from longest to shortest.

## Arguments

| Argument | Type | Description |
|---|---|---|
| `key` | key |  |
| `query` | string |  |
| `LENGTHS` | pure-token, optional |  |
| `values` | oneof, optional |  |
| &nbsp;&nbsp;`WITHVALUES` | pure-token |  |
| &nbsp;&nbsp;`FIELDS` | block |  |
| &nbsp;&nbsp;&nbsp;&nbsp;`numfields` | integer |  |
| &nbsp;&nbsp;&nbsp;&nbsp;`field` | string, multiple |  |
| `COUNT` | integer, optional | Hard limit on the number of deepest matches, from 1 to LONG_MAX of the server build. Out-of-range values return an error. |
| `MAXPATHLEN` | integer, optional | Maximum path length in bytes, from 0 to LONG_MAX of the server build, applied before COUNT. Out-of-range values return an error. |
| `EXCLUDESELF` | pure-token, optional | Exclude a path equal to the query, allowing pagination through strict ancestors. |

## Reply

- array: Matching ancestor paths in longest-to-shortest order, optionally with values.

---

<p class="doc-source">Generated from <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/phprefixes.json">valkey/src/commands/phprefixes.json</a>.</p>
