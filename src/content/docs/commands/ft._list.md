---
title: FT._LIST
slug: commands/ft._list
description: Lists the currently defined indexes
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Valkey Search 1.0.0</li><li>Search</li><li>Complexity: O(1)</li><li>ACL: @admin @slow @read @search</li></ul>

<div class="syntax"><b>FT._LIST</b></div>


Lists the currently defined indexes for the current data base.

```
FT._LIST
```

Response

An array of strings. Each string is the name of an index in the current database. The index names are in no particular order.

Example

```
ft._list
1) index
2) products
3) users
4) transactions
```

## Reply

Array of strings which are the currently defined index names

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/ft._list.md">valkey-doc/commands/ft._list.md</a> and <code>valkey-search</code> command metadata. CC BY-SA 4.0.</p>
